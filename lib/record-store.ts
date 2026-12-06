import {env} from 'cloudflare:workers';
import {Actor} from './quality';
export type StoredRow={id:string;kind:string;data:string};
export const rawDb=()=>{const db=(env as any).DB;if(!db)throw Error('Company database is unavailable.');return db;};
export async function readRows(includeAudit=false):Promise<StoredRow[]>{return (await rawDb().prepare(includeAudit?'SELECT id,kind,data FROM records':"SELECT id,kind,data FROM records WHERE kind!='audit'").all()).results;}
export type Mutation={kind:string;item:any;previous?:any};
// A failed compare-and-swap triggers SQLite's JSON error inside the same atomic D1 batch.
// No earlier mutation or audit snapshot in that batch survives a conflicting revision.
export function mutationStatements(db:any,m:Mutation,actor:Actor){
 const {kind,item,previous}=m;const expected=previous?.revision||0;
 if((item.revision||0)!==expected)throw Error('CONFLICT: This record changed. Your device copy is kept; refresh and compare it before retrying.');
 const data={...item,revision:expected+1,createdBy:previous?previous.createdBy:actor.id,updatedBy:actor.id,updatedAt:new Date().toISOString()};delete data._local;
 const audit={id:crypto.randomUUID(),projectId:kind==='project'?item.id:item.projectId,recordId:item.id,recordKind:kind,revision:data.revision,at:data.updatedAt,actor:{id:actor.id,email:actor.email,name:actor.name},before:previous||null,after:data};
 const write=previous?db.prepare("UPDATE records SET data=? WHERE id=? AND COALESCE(json_extract(data,'$.revision'),0)=?").bind(JSON.stringify(data),kind+':'+item.id,expected):db.prepare('INSERT OR IGNORE INTO records(id,kind,data) VALUES(?,?,?)').bind(kind+':'+item.id,kind,JSON.stringify(data));
 return {data,statements:[write,db.prepare("SELECT CASE WHEN changes()=1 THEN 1 ELSE json('QAQC_CONFLICT') END"),db.prepare('INSERT INTO records(id,kind,data) VALUES(?,?,?)').bind('audit:'+audit.id,'audit',JSON.stringify(audit))]};
}
export async function commitMutations(mutations:Mutation[],actor:Actor){const db=rawDb(),statements:any[]=[],saved:any[]=[];for(const m of mutations){const built=mutationStatements(db,m,actor);statements.push(...built.statements);saved.push({kind:m.kind,...built.data});}try{await db.batch(statements);}catch(e){if(/JSON|CONFLICT|malformed/i.test(String(e)))throw Error('CONFLICT: A record changed while saving. Your device copy is kept; refresh and compare before retrying.');throw e;}return saved;}
