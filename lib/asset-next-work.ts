import {latestSubmitted} from './asset-assurance';
export function reportNextWork(asset:any,type:string,data:any,actorId:string){
 const records=(data.reports||[]).filter((r:any)=>r.projectId===asset.projectId&&r.fields?.equipmentId===asset.id&&r.reportType===type);
 const draft=records.filter((r:any)=>r.status==='Draft'&&r.createdBy===actorId).sort((a:any,b:any)=>String(b.updatedAt).localeCompare(String(a.updatedAt)))[0];
 const submitted=latestSubmitted(records),spec=(data.requirements||[]).find((r:any)=>r.projectId===asset.projectId&&r.panelId===asset.id);
 if(draft)return {record:draft,action:'Resume my draft',message:'Continue your existing linked report.',create:false};
 if(!submitted)return {action:'Start linked report',message:records.some((r:any)=>r.status==='Draft')?'Another inspector has a draft for this test. Coordinate before starting another.':'No submitted report is linked to this asset.',create:true};
 const accepted=(data.reviews||[]).some((r:any)=>r.recordId===submitted.id&&r.recordKind==='report'&&r.decision==='Accepted');
 const stored=Object.values(submitted.evidence||{}).flat().some(id=>(data.evidence||[]).some((e:any)=>e.id===id&&e.projectId===asset.projectId&&e.recordId===submitted.id&&e.recordKind==='report'&&!e.local));
 if(spec?.reportAttachments&&!stored)return {record:submitted,action:'Start replacement report',message:'Required stored attachment is missing. Submitted records are retained; submit a replacement with the required evidence.',create:true};
 return {record:submitted,action:'Open submitted report',message:submitted.status!=='Complete'?'Latest submitted report has deficiencies. Resolve its corrections before acceptance.':accepted?'Latest submitted report is complete and independently accepted.':'Latest submitted report is awaiting independent QA acceptance.',create:false};
}
