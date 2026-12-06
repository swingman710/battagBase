import {assertRequestActor} from '../../../lib/request-identity';
import {assuranceMutation,revisionWrites} from '../../../lib/asset-assurance';
import {productivityMutation} from '../../../lib/productivity';
import {contentFingerprint} from '../../../lib/workspace';
import {sha,jsonBytes} from '../../../lib/packages';
import {normalizeProjectBasis,resolveInspectionBasis} from '../../../lib/project-basis';
import {actorFromHeaders,authorizedWorkspace,accessError} from '../../../lib/access';
import {commitMutations,Mutation} from '../../../lib/record-store';
import {roleFor,canManage,canReview,normalizeMembers,issuesForRecord,validateCorrection} from '../../../lib/quality';
import {templates,templateVersion,checklistDefinitions,templateMeta,sourceCatalog,releaseNotice} from '../../../lib/checklists';
import {inspectionValidation} from '../../../lib/inspection-validation';
import {reportDefinitions,reportVersion,reportIssues,reportHasFailures} from '../../../lib/project-reports';
import {projectView,projectIdFor,Project} from '../../../lib/projects';
export async function GET(req:Request){try{const actor=await actorFromHeaders(req.headers),{rows,view,allowed}=await authorizedWorkspace(actor);const filter=(a:any[])=>a.filter(i=>allowed.has(i.projectId));const extra=(kind:string)=>filter(rows.filter(r=>r.kind===kind).map(r=>JSON.parse(r.data)));const signature=rows.flatMap(r=>{const v=JSON.parse(r.data),projectId=r.kind==='project'?v.id:v.projectId;if(!allowed.has(projectId)||(r.kind==='feedback'&&v.createdBy!==actor.id&&!canManage(roleFor(actor,view.projects.find(p=>p.id===projectId)))))return [];return [[r.id,v.revision||0,v.updatedAt||v.at||v.sentAt||v.generatedAt||'legacy']];}).sort((a,b)=>String(a[0]).localeCompare(String(b[0])));const etag='\"'+await sha(jsonBytes(['workspace-v25',actor,signature]))+'\"';if(req.headers.get('If-None-Match')===etag)return new Response(null,{status:304,headers:{ETag:etag,'Cache-Control':'private, no-store'}});const stored=extra('issue');const derived=[...view.inspections.flatMap(i=>issuesForRecord('inspection',i)),...view.reports.flatMap(i=>issuesForRecord('report',i))].filter(i=>allowed.has(i.projectId)&&!stored.some(s=>s.id===i.id));return Response.json({...view,projects:view.projects.filter(p=>allowed.has(p.id)),deletedProjects:view.deletedProjects.filter(p=>allowed.has(p.id)),panels:filter(view.panels),inspections:filter(view.inspections),reports:filter(view.reports),issues:[...stored,...derived],reviews:extra('review'),links:extra('link'),requirements:extra('requirement'),impacts:extra('impact'),setups:extra('setup'),labelBatches:extra('label-batch'),tasks:extra('task'),references:extra('reference'),feedback:extra('feedback').filter(f=>f.createdBy===actor.id||canManage(roleFor(actor,view.projects.find(p=>p.id===f.projectId)))),evidence:extra('evidence'),audit:extra('audit').filter(a=>a.recordKind!=='feedback'||a.after?.createdBy===actor.id||canManage(roleFor(actor,view.projects.find(p=>p.id===a.projectId)))).slice(-1000).map(({before,after,...rest}:any)=>rest),session:actor,roles:Object.fromEntries(view.projects.map(p=>[p.id,roleFor(actor,p)]))},{headers:{'Cache-Control':'private, no-store',ETag:etag}});}catch(e){return accessError(e);}}
export async function POST(req:Request){try{
 const actor=await actorFromHeaders(req.headers);assertRequestActor(req,actor);
 if(req.headers.get('origin')&&req.headers.get('origin')!==new URL(req.url).origin)throw Error('ACCESS: Open this action from the application.');
 const {kind,items,action}=await req.json() as {kind:string;items:any[];action?:string};
 if(!['project','panel','inspection','report','issue','review','link','task','reference','feedback','requirement','impact','setup'].includes(kind)||!Array.isArray(items)||!items.length||items.length>(kind==='panel'?1000:500))return Response.json({error:'Invalid request.'},{status:400});
 if(action&&!['delete','restore'].includes(action))throw Error('Invalid project action.');
 if(action&&kind!=='project')throw Error('Project action requires a project.');
 const {rows,view}=await authorizedWorkspace(actor);
 const extra=(kind:string)=>rows.filter(r=>r.kind===kind).map(r=>JSON.parse(r.data));const assuranceData={...view,requirements:extra('requirement'),reviews:extra('review'),evidence:extra('evidence')};const batchIds=new Set<string>();
 const allProjects=[...view.projects,...view.deletedProjects];const writes:Mutation[]=[];const replayed:any[]=[];const batchNames=new Set<string>();
 for(const input of items){
  let item={...input};if(batchIds.has(kind+':'+item.id))throw Error('Duplicate record in batch.');batchIds.add(kind+':'+item.id);if(!item.id||typeof item.id!=='string'||item.id.length>500)throw Error('Missing or invalid record ID.');
  const previousRow=rows.find(r=>r.id===kind+':'+item.id);const oldRecord=previousRow?JSON.parse(previousRow.data):undefined;
  const projectId=kind==='project'?item.id:kind==='inspection'?(view.panels.find(p=>p.id===item.panelId)?.projectId):item.projectId;
  const scope=allProjects.find(p=>p.id===projectId);const role=roleFor(actor,scope);
  if(kind==='project'||kind==='panel'){if(!canManage(role))throw Error('ACCESS: A project manager must make register or project changes.');}
  else if(role==='none')throw Error('ACCESS: This project is unavailable to your account.');
  if(oldRecord&&kind!=='project'&&oldRecord.projectId!==projectId)throw Error('ACCESS: Records cannot move between projects.');
  if(['inspection','report'].includes(kind)&&(oldRecord?.createdBy||oldRecord?.updatedBy)&&(oldRecord.createdBy||oldRecord.updatedBy)!==actor.id&&!canManage(role))throw Error('ACCESS: Resume your own draft, or ask a project manager to edit this one.');
  if(['inspection','report'].includes(kind)&&item.status==='Draft'&&item.clientMutationId){
   const digest=await sha(jsonBytes(contentFingerprint(item)));
   if(oldRecord?.clientMutationId===item.clientMutationId&&oldRecord.updatedBy===actor.id){if(oldRecord.mutationPayloadHash!==digest)throw Error('CONFLICT: A save identifier was reused with different answers.');replayed.push({kind,...oldRecord});continue;}
   item.mutationPayloadHash=digest;
  }
  if(kind==='project'){
   if(item.requiredReportTypes===undefined&&scope?.requiredReportTypes!==undefined)item.requiredReportTypes=scope.requiredReportTypes;if(item.turnoverConfigured===undefined&&scope?.turnoverConfigured!==undefined)item.turnoverConfigured=scope.turnoverConfigured;
   if(item.members===undefined){if(scope?.members!==undefined)item.members=scope.members;else if(!scope)item.members=[];}
   if(item.members!==undefined&&JSON.stringify(item.members)!==JSON.stringify(scope?.members)){if(!actor.admin)throw Error('ACCESS: Only an administrator can change project access.');item.members=normalizeMembers(item.members);}

   const previous=allProjects.find(p=>p.id===item.id);
   if(action){if(!previous)throw Error('Project not found.');Object.assign(item,previous,{deletedAt:action==='delete'?new Date().toISOString():null});}
   else {if(previous?.deletedAt)throw Error('Restore this project before editing it.');item.name=String(item.name||'').trim();item.number=String(item.number||'').trim();item.location=String(item.location||'').trim();if(!item.name||item.name.length>150)throw Error('Enter a project name of 1 to 150 characters.');item.basis=normalizeProjectBasis(item.basis===undefined?previous?.basis:item.basis);if(item.requiredReportTypes!==undefined&&(!Array.isArray(item.requiredReportTypes)||item.requiredReportTypes.length>3||item.requiredReportTypes.some((t:any)=>!Object.prototype.hasOwnProperty.call(reportDefinitions,t))))throw Error('Choose valid required report types.');if(item.turnoverConfigured!==undefined&&typeof item.turnoverConfigured!=='boolean')throw Error('Invalid turnover setup.');item.createdAt=previous?.createdAt||new Date().toISOString();item.deletedAt=null;}
   if(!item.deletedAt&&allProjects.some(p=>p.id!==item.id&&!p.deletedAt&&(p.name.trim().toLowerCase()===item.name.toLowerCase()||(item.number&&p.number.toLowerCase()===item.number.toLowerCase()))))throw Error('An active project already uses that name or job number.');
   allProjects.push(item as Project);
  }
  if(kind==='panel'){
   if(!item.name?.trim()||!item.location?.trim()||!templates[item.type])throw Error('Equipment requires a designation, location and valid type.');
   const project=view.projects.find(p=>p.id===item.projectId);if(!project)throw Error('Select an active project before adding or importing equipment.');
   item.project=project.name;item.name=item.name.trim();item.location=item.location.trim();
   const existing=rows.find(r=>r.id==='panel:'+item.id);if(existing&&projectIdFor(JSON.parse(existing.data))!==project.id)throw Error('Equipment cannot be moved between projects by import.');
   const cls=(t:string)=>t.startsWith('Feeder: ')?'feeder':t.startsWith('Branch circuit: ')?'branch':'equipment';
   if(cls(item.type)!=='equipment'&&(!item.details?.['From equipment']?.trim()||!item.details?.['To equipment']?.trim()||(cls(item.type)==='branch'&&!item.details?.['Source circuit']?.trim())))throw Error('Circuit records require source, destination and branch source circuit.');
   item.assetClass=cls(item.type);
   const key=project.id+'|'+cls(item.type)+'|'+item.name.toLowerCase();if(batchNames.has(key))throw Error('Duplicate equipment designation in the import.');batchNames.add(key);
   if(view.panels.some(p=>p.id!==item.id&&p.projectId===project.id&&cls(p.type)===cls(item.type)&&p.name.trim().toLowerCase()===item.name.toLowerCase()))throw Error(`Equipment ${item.name} already exists in this project. Refresh before importing.`);
   if(existing){const old=JSON.parse(existing.data);if(old.type!==item.type&&view.inspections.some(i=>i.panelId===item.id))throw Error('Cannot change equipment type after an inspection exists. Create a new designation.');}
  }
  if(kind==='report'){
   const project=view.projects.find(p=>p.id===item.projectId);if(!project)throw Error('Select an active project before saving a report.');
   if(!Object.prototype.hasOwnProperty.call(reportDefinitions,item.reportType))throw Error('Unknown report template.');
   if(item.schemaVersion!==reportVersion)throw Error('Report template revision is unsupported.');
   if(!['Draft','Complete','Deficiencies'].includes(item.status))throw Error('Invalid report status.');
   if(!item.fields||typeof item.fields!=='object'||!item.checks||!Array.isArray(item.rows)||item.rows.length>100)throw Error('Invalid report fields.');
   const previousRow=rows.find(r=>r.id==='report:'+item.id);const previous=previousRow?JSON.parse(previousRow.data):null;
   if(previous&&previous.projectId!==project.id)throw Error('A report cannot be moved between projects.');
   if(previous&&previous.status!=='Draft')throw Error('Submitted reports are read-only. Start a new report.');
   if(previous&&previous.reportType!==item.reportType)throw Error('The report type cannot change after creation.');
   if(item.fields.equipmentId&&!view.panels.some(p=>p.id===item.fields.equipmentId&&p.projectId===project.id))throw Error('Linked equipment does not belong to this project.');
   item.project=project.name;item.fields.projectName=project.name;item.fields.jobNumber=project.number||item.fields.jobNumber||'';
   if(item.status!=='Draft'){const errors=reportIssues(item);if(errors.length)throw Error(errors[0]);item.status=reportHasFailures(item)?'Deficiencies':'Complete';}
   item.updatedAt=new Date().toISOString();
  }
  if(kind==='inspection'){
   const equipment=view.panels.find(p=>p.id===item.panelId);if(!equipment)throw Error('Equipment or its project is deleted or unavailable.');
   if(equipment.type!==item.panelType)throw Error('Equipment type has changed. Reopen the checklist.');
   item.assetSnapshot=equipment;item.panelName=equipment.name;item.project=equipment.project;item.projectId=equipment.projectId;
   const prior=rows.find(r=>r.id==='inspection:'+item.id);const previous=prior?JSON.parse(prior.data):undefined;
   const inspectionProject=view.projects.find(p=>p.id===equipment.projectId);item.basis=resolveInspectionBasis(inspectionProject?.basis,{...previous?.basis,...item.basis});
   item.inspector=item.inspector||actor.name;
   const error=inspectionValidation(item,previous);if(error)throw Error(error);
   if(item.templateVersion===templateVersion){item.itemDefinitions=checklistDefinitions[item.panelType];item.templateMetadata=templateMeta[item.panelType];item.referenceSnapshot=Object.fromEntries([...new Set(['ATS',...templateMeta[item.panelType].sources])].map(id=>[id,sourceCatalog[id]]));item.releaseNotice=releaseNotice;}
   else{item.itemDefinitions=previous?.itemDefinitions;item.templateMetadata=previous?.templateMetadata;item.referenceSnapshot=previous?.referenceSnapshot;item.releaseNotice=previous?.releaseNotice;}
   if(item.status!=='Draft')item.status=item.checklist.some((_:string,i:number)=>item.answers[i]==='Fail')?'Deficiencies':'Complete';item.updatedAt=new Date().toISOString();
  }
  if(['inspection','report'].includes(kind)){
   const attachmentIds=Object.values(item.evidence||{}).flat() as string[];
   if(attachmentIds.length>100||attachmentIds.some(id=>typeof id!=='string'||!rows.some(r=>r.kind==='evidence'&&JSON.parse(r.data).id===id&&JSON.parse(r.data).projectId===item.projectId&&JSON.parse(r.data).recordId===item.id&&JSON.parse(r.data).recordKind===kind)))throw Error('Evidence must be uploaded to this project and record before submission.');
   if(item.status!=='Draft')for(const issue of issuesForRecord(kind as any,item)){const previous=rows.find(r=>r.id==='issue:'+issue.id);if(!previous)writes.push({kind:'issue',item:issue});}
  }
  if(kind==='issue'){
   const derived=[...view.inspections.flatMap(i=>issuesForRecord('inspection',i)),...view.reports.flatMap(i=>issuesForRecord('report',i))];
   const prior=oldRecord||derived.find(i=>i.id===item.id);if(!prior)throw Error('Correction not found. Submit a failed inspection or report first.');
   validateCorrection(prior,item,actor,role,view.inspections,view.reports);
   const allowedFields={owner:String(item.owner||'').trim().toLowerCase(),dueDate:item.dueDate||'',status:item.status,correctionNote:String(item.correctionNote||'').slice(0,15000),reinspectionId:item.reinspectionId||'',revision:item.revision||0};
   Object.assign(item,prior,allowedFields);if(item.status==='Closed'){item.closedAt=new Date().toISOString();item.closedBy=actor.email;}
  }
  if(kind==='review'){
   if(!canReview(role))throw Error('ACCESS: A project reviewer must record acceptance.');
   const record=item.recordKind==='inspection'?view.inspections.find(i=>i.id===item.recordId):item.recordKind==='report'?view.reports.find(r=>r.id===item.recordId):null;
   if(!record||record.projectId!==projectId||record.status==='Draft')throw Error('Select a submitted record in this project.');
   if(record.updatedBy===actor.id||record.createdBy===actor.id)throw Error('An independent reviewer must review this submitted record.');
   if(!['Accepted','Changes requested'].includes(item.decision)||!String(item.comment||'').trim())throw Error('Select a decision and enter a review comment.');
   if(item.decision==='Accepted'&&record.status!=='Complete')throw Error('A deficient record requires a completed reinspection or replacement report.');
   if(item.id!==item.recordKind+'-'+item.recordId)throw Error('Invalid review identity.');
   item.reviewedBy=actor.email;item.comment=String(item.comment).slice(0,15000);
  }
  if(kind==='link'){
   if(!canManage(role))throw Error('ACCESS: A project manager must verify asset relationships.');
   if(!['Supplies','Served by'].includes(item.relationship))throw Error('Choose a supported relationship.');
   const from=view.panels.find(p=>p.id===item.fromId&&p.projectId===projectId),to=view.panels.find(p=>p.id===item.toId&&p.projectId===projectId);
   if(!from||!to||from.id===to.id||!String(item.drawingReference||'').trim())throw Error('Select two different project records and enter the approved drawing reference.');
   item.verifiedBy=actor.email;item.verifiedAt=new Date().toISOString();item.drawingReference=String(item.drawingReference).slice(0,2000);
  }
  if(['task','reference','feedback'].includes(kind))item=productivityMutation(kind,item,oldRecord,actor,role,scope,view.panels,view.inspections);
  if(['requirement','impact','setup'].includes(kind))item=assuranceMutation(kind,item,oldRecord,actor,role,scope,assuranceData);
  if(kind==='reference'){if(oldRecord&&(oldRecord.url!==item.url||oldRecord.title!==item.title||oldRecord.drawingRevision!==item.drawingRevision))throw Error('Create a replacement reference to change a document title, URL or drawing revision.');if(oldRecord?.status==='Superseded'&&item.status==='Current')throw Error('Superseded references stay retained. Create a new current reference.');if(oldRecord&&input.supersedesId)throw Error('Create a new reference to replace a current document.');writes.push(...revisionWrites({...item,supersedesId:input.supersedesId},oldRecord,extra('reference'),view.inspections));}
  writes.push({kind,item,previous:oldRecord});
 }
 const saved=[...(writes.length?await commitMutations(writes,actor):[]),...replayed];return Response.json({ok:true,saved});
}catch(e){return accessError(e);}}
