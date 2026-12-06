import {env} from 'cloudflare:workers';
import {headers} from 'next/headers';
import {Actor,roleFor} from './quality';
import {projectView} from './projects';
import {readRows} from './record-store';
// Sites remains the authentication boundary. IT can override the admin allowlist with a server secret.
const initialAdmins=['qhgxy79jfv@privaterelay.appleid.com'];
export async function actorFromHeaders(h:Headers):Promise<Actor>{
 const id=h.get('oai-authenticated-user-id'),email=h.get('oai-authenticated-user-email');
 if(!id||!email){if(process.env.NODE_ENV==='development')return {id:'local-owner',email:initialAdmins[0],name:'Local QA tester',admin:true};throw Error('AUTH: Sign in to access company records.');}
 const list=String((env as any).QAQC_ADMIN_EMAILS||initialAdmins.join(',')).split(',').map((e:string)=>e.trim().toLowerCase());
 let name=h.get('oai-authenticated-user-full-name')||email;try{if(h.get('oai-authenticated-user-full-name-encoding')==='percent-encoded-utf-8')name=decodeURIComponent(name);}catch{}
 return {id,email:email.toLowerCase(),name,admin:list.includes(email.toLowerCase())};
}
export async function currentActor(){return actorFromHeaders(await headers() as Headers);}
export async function authorizedWorkspace(actor:Actor,includeAudit=false){const rows=await readRows(includeAudit),view=projectView(rows);const allowed=new Set([...view.projects,...view.deletedProjects].filter(p=>roleFor(actor,p)!=='none').map(p=>p.id));return {rows,view,allowed};}
export function accessError(e:unknown){const message=e instanceof Error?e.message:'Request failed.';return Response.json({error:message},{status:message.startsWith('AUTH:')?401:message.startsWith('ACCESS:')?403:message.startsWith('CONFLICT:')?409:400,headers:{'Cache-Control':'no-store'}});}
