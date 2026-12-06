import {assertRequestActor} from '../../../lib/request-identity';
import {PDFDocument} from 'pdf-lib';
import {actorFromHeaders,authorizedWorkspace,accessError} from '../../../lib/access';
import {canManage,roleFor} from '../../../lib/quality';
import {buildDesignerLabel} from '../../../lib/designer-label';
import {buildZplLabel,LabelSize} from '../../../lib/zpl-label';
import {commitMutations} from '../../../lib/record-store';
export async function POST(req:Request){try{
 const actor=await actorFromHeaders(req.headers);assertRequestActor(req,actor);if(req.headers.get('origin')&&req.headers.get('origin')!==new URL(req.url).origin)throw Error('ACCESS: Generate labels within the application.');const {projectId,ids,size='2x3',dpi=203,format='pdf'}=await req.json() as any;
 const {view}=await authorizedWorkspace(actor),project=view.projects.find(p=>p.id===projectId);if(!project||!canManage(roleFor(actor,project)))throw Error('ACCESS: A project manager must generate batch labels.');
 if(!Array.isArray(ids)||!ids.length||ids.length>100||new Set(ids).size!==ids.length||!['pdf','zpl'].includes(format))throw Error('Select 1 to 100 unique assets and a supported format.');
 const assets=ids.map((id:string)=>view.panels.find(a=>a.id===id&&a.projectId===projectId));if(assets.some((a:any)=>!a))throw Error('An asset is unavailable in this project. Refresh and select again.');
 const pdf=await PDFDocument.create();let zpl='';for(const asset of assets){const options={url:new URL('?panel='+encodeURIComponent(asset!.id),new URL(req.url).origin).href,title:asset!.name,project:project.name,size:size as LabelSize,dpi:Number(dpi),copies:1};if(format==='pdf'){const pagePDF=await PDFDocument.load(await buildDesignerLabel(options));for(const page of await pdf.copyPages(pagePDF,pagePDF.getPageIndices()))pdf.addPage(page);}else zpl+=buildZplLabel(options).zpl+'\n';}
 const bytes=format==='pdf'?new Uint8Array(await pdf.save()):new TextEncoder().encode(zpl);if(bytes.length>25*1024*1024)throw Error('This batch is too large. Select fewer labels.');
 const id=crypto.randomUUID();await commitMutations([{kind:'label-batch',item:{id,projectId,assets:assets.map(a=>({id:a!.id,name:a!.name,revision:a!.revision||0})),size,dpi:Number(dpi),format,generatedBy:actor.email,generatedAt:new Date().toISOString()}}],actor);
 return new Response(bytes as BodyInit,{headers:{'Content-Type':format==='pdf'?'application/pdf':'application/octet-stream','Content-Disposition':`attachment; filename="BEI-label-batch-${assets.length}.${format}"`,'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'}});
 }catch(e){return accessError(e);}}
