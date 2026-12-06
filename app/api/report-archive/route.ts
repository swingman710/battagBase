import {env} from 'cloudflare:workers';
import {savedReport} from '../../../lib/saved-report';
import {reportEnvelope,reportPdf} from '../../../lib/report-export';
import {getChatGPTUser} from '../../chatgpt-auth';
import {getDb} from '../../../db';
import {records} from '../../../db/schema';
import {eq} from 'drizzle-orm';
type ArchiveConfig={QAQC_ARCHIVE_URL?:string;QAQC_ARCHIVE_TOKEN?:string};
const config=()=>env as unknown as ArchiveConfig;
export async function GET(){const c=config();return Response.json({configured:!!(c.QAQC_ARCHIVE_URL&&c.QAQC_ARCHIVE_TOKEN)},{headers:{'Cache-Control':'no-store'}});}
export async function POST(req:Request){
 const user=await getChatGPTUser();if(!user)return Response.json({error:'Sign in before sending a company copy.'},{status:401});
 if(req.headers.get('origin')!==new URL(req.url).origin)return Response.json({error:'Open this action from the application.'},{status:403});
 const c=config();if(!c.QAQC_ARCHIVE_URL||!c.QAQC_ARCHIVE_TOKEN)return Response.json({error:'Company file integration is not configured. Ask IT to configure the approved archive connector.'},{status:503});
 try{const endpoint=new URL(c.QAQC_ARCHIVE_URL);if(endpoint.protocol!=='https:')throw Error('Company archive connector requires HTTPS.');const body=await req.json() as {reportId?:string};const report=await savedReport(body.reportId||''),envelope=reportEnvelope(report);const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(report.id+'|'+report.updatedAt));const key=Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('');const db=getDb();const prior=await db.select().from(records).where(eq(records.id,'delivery:'+key));if(prior.length)return Response.json({sent:true,alreadySent:true});
 const pdf=await reportPdf(report);let binary='';for(const b of pdf)binary+=String.fromCharCode(b);
 const res=await fetch(endpoint,{method:'POST',redirect:'error',headers:{'Content-Type':'application/json','Authorization':'Bearer '+c.QAQC_ARCHIVE_TOKEN,'Idempotency-Key':key},body:JSON.stringify({...envelope,idempotencyKey:key,requestedBy:{userId:user.userId,email:user.email},files:[{name:envelope.filename+'.pdf',contentType:'application/pdf',encoding:'base64',content:btoa(binary)},{name:envelope.filename+'.json',contentType:'application/json',encoding:'utf-8',content:JSON.stringify(envelope)}]}),signal:AbortSignal.timeout(20000)});
 if(!res.ok)throw Error('Company archive did not confirm delivery. The report remains saved. Retry or contact IT.');const result=await res.json() as {accepted?:boolean;deliveryId?:string};if(result.accepted!==true||typeof result.deliveryId!=='string'||!result.deliveryId||result.deliveryId.length>500)throw Error('Company archive did not confirm file storage. Contact IT before retrying.');const log={reportId:report.id,projectId:report.projectId,recordUpdatedAt:report.updatedAt,deliveryId:result.deliveryId,sentAt:new Date().toISOString(),sentBy:user.userId};await db.insert(records).values({id:'delivery:'+key,kind:'delivery',data:JSON.stringify(log)}).onConflictDoNothing();return Response.json({sent:true,alreadySent:false});
 }catch(e){return Response.json({error:e instanceof Error&&/Company archive/.test(e.message)?e.message:'Company file delivery failed. Your saved report is unchanged; retry or contact IT.'},{status:502});}
}
