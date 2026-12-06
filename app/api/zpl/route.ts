import {buildZplLabel,LabelSize} from '../../../lib/zpl-label';
import {buildDesignerLabel} from '../../../lib/designer-label';
export async function GET(req:Request){
 try{const params=new URL(req.url).searchParams;const size=(params.get('size')||'2x3') as LabelSize;const dpi=Number(params.get('dpi')||203),copies=Number(params.get('copies')||1);const options={url:params.get('url')||'',title:params.get('title')||'',project:params.get('project')||'',size,dpi,copies};const result=buildZplLabel(options);
 const headers={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};
 if(params.get('format')==='designer-pdf')return new Response(new Uint8Array(await buildDesignerLabel(options)),{headers:{...headers,'Content-Type':'application/pdf','Content-Disposition':`attachment; filename="BEI_ZebraDesigner3_${size}_${dpi}dpi.pdf"`}});
 if(params.get('preview')==='1')return new Response(result.svg,{headers:{...headers,'Content-Type':'image/svg+xml'}});
 return new Response(result.zpl,{headers:{...headers,'Content-Type':'application/octet-stream','Content-Disposition':`attachment; filename="BEI_QAQC_${size}_${dpi}dpi.zpl"`}});
 }catch(e){return Response.json({error:e instanceof Error?e.message:'Unable to generate label.'},{status:400,headers:{'Cache-Control':'no-store'}});}
}
