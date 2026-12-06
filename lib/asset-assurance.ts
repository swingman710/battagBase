import {Actor,Role,canManage,canReview} from './quality';
import {reportDefinitions} from './project-reports';
export const setupSteps=['registerReviewed','metadataReviewed','requirementsReviewed','assignmentsReviewed','labelTestConfirmed'] as const;
export const setupStamp=(assets:any[],requirements:any[])=>JSON.stringify([assets.map(a=>[a.id,a.revision||0]).sort((a,b)=>String(a[0]).localeCompare(String(b[0]))),requirements.map(a=>[a.id,a.revision||0]).sort((a,b)=>String(a[0]).localeCompare(String(b[0])))]);
export const latestSubmitted=(records:any[])=>records.filter(r=>r.status!=='Draft').sort((a,b)=>String(b.updatedAt).localeCompare(String(a.updatedAt)))[0];
export function impactIsOpen(impact:any,data:any){return !['Existing records accepted','Reinspection accepted'].includes(impact.status)||(impact.requirementRevision||0)!==((data.requirements||[]).find((r:any)=>r.panelId===impact.panelId&&r.projectId===impact.projectId)?.revision||0);}
export function assetRequirementGaps(asset:any,data:any,since=''){
 const spec=(data.requirements||[]).find((r:any)=>r.panelId===asset.id&&r.projectId===asset.projectId),gaps:any[]=[];
 const add=(message:string,part:any={})=>gaps.push({kind:'Asset test requirement',panelId:asset.id,message:asset.name+': '+message,...part});
 if(!spec){add('test requirements have not been confirmed by a manager.');return gaps;}
 const accepted=(r:any,kind:string)=>r?.status==='Complete'&&(data.reviews||[]).some((v:any)=>v.recordId===r.id&&v.recordKind===kind&&v.decision==='Accepted');
 const attachment=(r:any,kind:string)=>Object.values(r.evidence||{}).flat().some(id=>(data.evidence||[]).some((e:any)=>e.id===id&&e.projectId===asset.projectId&&e.recordId===r.id&&e.recordKind===kind));
 const inspection=latestSubmitted(data.inspections.filter((r:any)=>r.panelId===asset.id&&r.projectId===asset.projectId&&(!since||r.updatedAt>=since)));
 if(!inspection||!accepted(inspection,'inspection'))add(since?'a new complete and accepted inspection is required after the drawing change.':'a complete and independently accepted inspection is required.',{recordId:inspection?.id,recordKind:'inspection'});
 else if(spec.inspectionAttachment&&!attachment(inspection,'inspection'))add('the accepted inspection needs its required stored attachment.',{recordId:inspection.id,recordKind:'inspection'});
 for(const type of spec.reportTypes){const r=latestSubmitted(data.reports.filter((r:any)=>r.fields?.equipmentId===asset.id&&r.projectId===asset.projectId&&r.reportType===type&&(!since||r.updatedAt>=since)));const title=(reportDefinitions as any)[type]?.title||type;if(!r||!accepted(r,'report'))add(title+': link a complete, independently accepted report to this asset'+(since?' after the drawing change.':'.'),{recordId:r?.id,recordKind:'report'});else if(spec.reportAttachments&&!attachment(r,'report'))add(title+': required stored attachment is missing.',{recordId:r.id,recordKind:'report'});}
 return gaps;
}
export function assuranceMutation(kind:string,input:any,previous:any,actor:Actor,role:Role,project:any,data:any){
 if(!project||project.deletedAt)throw Error('Select an active project.');const item={...input};const assets=data.panels.filter((a:any)=>a.projectId===project.id);
 if(kind==='requirement'){
  if(!canManage(role))throw Error('ACCESS: A project manager must confirm asset test requirements.');
  const asset=assets.find((a:any)=>a.id===item.panelId);if(!asset||item.id!==asset.id)throw Error('Requirement identity must match an asset in this project.');
  if(!Array.isArray(item.reportTypes)||item.reportTypes.length>3||item.reportTypes.some((t:any)=>!Object.prototype.hasOwnProperty.call(reportDefinitions,t))||typeof item.inspectionAttachment!=='boolean'||typeof item.reportAttachments!=='boolean')throw Error('Select valid report and attachment requirements.');
  return {id:asset.id,projectId:project.id,panelId:asset.id,reportTypes:[...new Set(item.reportTypes)],inspectionAttachment:item.inspectionAttachment,reportAttachments:item.reportAttachments,note:String(item.note||'').trim().slice(0,2000),confirmedBy:actor.email,revision:item.revision||0};
 }
 if(kind==='setup'){
  if(!canManage(role))throw Error('ACCESS: A project manager must review project setup.');if(item.id!==project.id)throw Error('Setup identity must match this project.');
  const requirements=(data.requirements||[]).filter((r:any)=>r.projectId===project.id);if(setupSteps.some(k=>typeof item[k]!=='boolean'))throw Error('Review each setup step.');
  if(item.registerReviewed&&!assets.length)throw Error('Import or add assets before confirming the register.');if(item.requirementsReviewed&&assets.some((a:any)=>!requirements.some((r:any)=>r.panelId===a.id)))throw Error('Confirm test requirements for every asset before completing this step.');
  return {id:project.id,projectId:project.id,...Object.fromEntries(setupSteps.map(k=>[k,item[k]])),registerStamp:setupStamp(assets,requirements),reviewedBy:actor.email,revision:item.revision||0};
 }
 if(kind==='impact'){
  if(!canReview(role))throw Error('ACCESS: An authorized project reviewer must decide drawing impacts.');if(!previous)throw Error('Drawing impacts are created by document revision changes.');
  if(!['Pending review','Existing records accepted','Reinspection required','Reinspection accepted'].includes(item.status)||!String(item.reason||'').trim())throw Error('Choose a decision and record its basis.');
  const asset=assets.find((a:any)=>a.id===previous.panelId);if(!asset)throw Error('The affected asset is unavailable.');
  if(item.status==='Existing records accepted'){
   const baseline=data.inspections.find((r:any)=>r.id===previous.baselineRecordId&&r.panelId===asset.id&&r.status==='Complete');if(!baseline)throw Error('There is no complete baseline inspection to accept. Choose reinspection.');if(baseline.createdBy===actor.id||baseline.updatedBy===actor.id)throw Error('An independent reviewer must accept the existing record.');
  }
  if(item.status==='Reinspection accepted'){
   const gaps=assetRequirementGaps(asset,data,previous.changedAt);if(gaps.length)throw Error(gaps[0].message);
   const records=[latestSubmitted(data.inspections.filter((r:any)=>r.panelId===asset.id&&r.updatedAt>=previous.changedAt)),...(data.requirements.find((r:any)=>r.panelId===asset.id)?.reportTypes||[]).map((t:string)=>latestSubmitted(data.reports.filter((r:any)=>r.projectId===project.id&&r.fields?.equipmentId===asset.id&&r.reportType===t&&r.updatedAt>=previous.changedAt)))];if(records.some(r=>r?.createdBy===actor.id||r?.updatedBy===actor.id))throw Error('An independent reviewer must accept the new test records.');
  }
  return {...previous,requirementRevision:(data.requirements||[]).find((r:any)=>r.panelId===asset.id)?.revision||0,status:item.status,reason:String(item.reason).trim().slice(0,5000),decidedBy:actor.email,decidedAt:new Date().toISOString(),revision:item.revision||0};
 }
 throw Error('Unknown assurance record.');
}
export function revisionWrites(item:any,previous:any,references:any[],inspections:any[]){
 const replacement=item.supersedesId?references.find(r=>r.id===item.supersedesId&&r.projectId===item.projectId&&r.panelId===item.panelId&&r.status==='Current'):null;
 if(item.supersedesId&&!replacement)throw Error('The current reference being replaced is unavailable. Refresh first.');
 if(!previous&&!replacement&&references.some(r=>r.projectId===item.projectId&&r.panelId===item.panelId&&r.status==='Current'&&r.title.toLowerCase()===item.title.toLowerCase()))throw Error('Select the current reference being replaced.');
 const changed=previous&&(previous.url!==item.url||previous.drawingRevision!==item.drawingRevision||previous.title!==item.title||previous.status==='Current'&&item.status==='Superseded');const source=replacement||(changed?previous:null);if(!source)return [];
 const group=replacement?references.filter(r=>r.projectId===source.projectId&&r.status==='Current'&&r.title===source.title&&r.url===source.url&&r.drawingRevision===source.drawingRevision):[source];const writes:any[]=[];const changedAt=new Date().toISOString();
 for(const old of group){let current=item;if(replacement){writes.push({kind:'reference',item:{...old,status:'Superseded'},previous:old});if(old.id!==source.id){current={...item,id:crypto.randomUUID(),panelId:old.panelId,revision:0};writes.push({kind:'reference',item:current});}}
  const baseline=latestSubmitted(inspections.filter(r=>r.panelId===old.panelId&&r.projectId===old.projectId));
  writes.push({kind:'impact',item:{id:current.id+'-r'+((previous?.revision||0)+1),projectId:item.projectId,panelId:old.panelId,referenceId:current.id,title:item.title,fromRevision:old.drawingRevision,toRevision:item.drawingRevision,changedAt,baselineRecordId:baseline?.id||'',status:'Pending review',reason:''}});
 }
 return writes;
}
