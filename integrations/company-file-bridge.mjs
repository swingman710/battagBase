// Reference receiver for a company-controlled server with a mounted local/network folder.
// Run behind IT's HTTPS reverse proxy. Only binds loopback. No secrets belong in source.
import http from 'node:http';
import path from 'node:path';
import fs from 'node:fs/promises';
import {timingSafeEqual,createHash,randomUUID} from 'node:crypto';
const root=path.resolve(process.env.QAQC_FILE_ROOT||'');const token=process.env.QAQC_BRIDGE_TOKEN;
if(!process.env.QAQC_FILE_ROOT||!token||token.length<32)throw Error('Configure QAQC_FILE_ROOT and a QAQC_BRIDGE_TOKEN of at least 32 characters.');
const hash=value=>createHash('sha256').update(value).digest('hex');
const safePart=value=>typeof value==='string'&&/^[a-zA-Z0-9_-][a-zA-Z0-9_.-]{0,249}$/.test(value)&&!value.includes('..');
const pending=new Map();
async function store(payload,key){
 if(payload.exportSchema!=='bei.report-export.v1'||payload.idempotencyKey!==key||!['Complete','Deficiencies'].includes(payload.status)||!Array.isArray(payload.files)||payload.files.length!==2)throw Error('Invalid report payload.');
 const segments=payload.relativeFolder?.split('/');if(!segments?.length||!segments.every(safePart)||segments[0]!=='QAQC')throw Error('Invalid target folder.');
 const folder=path.resolve(root,...segments);if(!folder.startsWith(root+path.sep))throw Error('Folder outside configured root.');
 const receiptDir=path.join(root,'.bei-receipts');await fs.mkdir(receiptDir,{recursive:true});const receiptPath=path.join(receiptDir,key+'.json');
 try{return JSON.parse(await fs.readFile(receiptPath,'utf8'));}catch(e){if(e.code!=='ENOENT')throw e;}
 // Root must be controlled by the service account; do not permit untrusted symlinks/reparse points.
 await fs.mkdir(folder,{recursive:true});
 const files=payload.files.map(file=>{if(!safePart(file.name)||!file.name.startsWith(payload.filename+'.')||!['application/pdf','application/json'].includes(file.contentType)||typeof file.content!=='string')throw Error('Invalid export file.');const bytes=Buffer.from(file.content,file.encoding==='base64'?'base64':'utf8');if(!bytes.length||bytes.length>5*1024*1024)throw Error('Invalid file size.');if(file.contentType==='application/pdf'&&bytes.subarray(0,5).toString()!=='%PDF-')throw Error('Invalid PDF.');if(file.contentType==='application/json')JSON.parse(bytes.toString('utf8'));return {name:file.name,bytes};});
 if(new Set(files.map(f=>path.extname(f.name))).size!==2||!files.some(f=>f.name.endsWith('.pdf'))||!files.some(f=>f.name.endsWith('.json')))throw Error('Expected one PDF and one JSON file.');
 for(const file of files){const dest=path.join(folder,file.name);try{const old=await fs.readFile(dest);if(hash(old)!==hash(file.bytes))throw Error('Existing file differs; refusing overwrite.');}catch(e){if(e.code!=='ENOENT')throw e;const temp=dest+'.'+randomUUID()+'.tmp';await fs.writeFile(temp,file.bytes,{flag:'wx',mode:0o600});await fs.rename(temp,dest);}}
 const receipt={accepted:true,deliveryId:key};await fs.writeFile(receiptPath,JSON.stringify(receipt),{mode:0o600});return receipt;
}
http.createServer(async(req,res)=>{res.setHeader('Content-Type','application/json');res.setHeader('Cache-Control','no-store');const reply=(status,body)=>{res.statusCode=status;res.end(JSON.stringify(body));};
 if(req.method!=='POST'||req.url!=='/archive')return reply(404,{error:'Not found'});
 const received=Buffer.from(req.headers.authorization||''),expected=Buffer.from('Bearer '+token);if(received.length!==expected.length||!timingSafeEqual(received,expected))return reply(401,{error:'Unauthorized'});
 const key=req.headers['idempotency-key'];if(typeof key!=='string'||!/^[a-f0-9]{64}$/.test(key))return reply(400,{error:'Invalid idempotency key'});
 try{let size=0;const chunks=[];for await(const chunk of req){size+=chunk.length;if(size>8*1024*1024)return reply(413,{error:'Payload too large'});chunks.push(chunk);}const payload=JSON.parse(Buffer.concat(chunks).toString('utf8'));if(!pending.has(key)){const job=store(payload,key);pending.set(key,job);job.finally(()=>pending.delete(key)).catch(()=>{});}return reply(200,await pending.get(key));}catch{return reply(500,{error:'Storage was not confirmed. Check server logs and destination permissions.'});}
}).listen(Number(process.env.PORT||8788),'127.0.0.1',()=>console.log('BEI file receiver listening on loopback; publish through an authenticated HTTPS reverse proxy.'));
