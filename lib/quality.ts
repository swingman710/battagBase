export type Role='admin'|'manager'|'reviewer'|'inspector'|'none';
export type Actor={id:string;email:string;name:string;admin:boolean};
export type Revisioned={revision?:number;updatedAt?:string;updatedBy?:string;createdBy?:string};
export type QualityIssue=Revisioned & {id:string;projectId:string;panelId?:string;panelName:string;recordId:string;recordKind:'inspection'|'report';checkIndex?:number;title:string;description:string;owner:string;dueDate:string;status:'Open'|'Correction submitted'|'Closed';createdAt:string;correctionNote?:string;reinspectionId?:string;closedAt?:string;closedBy?:string};
export function roleFor(actor:Actor,project:any):Role{if(actor.admin)return 'admin';if(!project)return 'none';if(!Array.isArray(project.members))return 'inspector';return project.members.find((m:any)=>String(m.email).toLowerCase()===actor.email.toLowerCase())?.role||'none';}
export const canManage=(r:Role)=>r==='admin'||r==='manager';
export const canReview=(r:Role)=>canManage(r)||r==='reviewer';
export const uuid=()=>typeof crypto.randomUUID==='function'?crypto.randomUUID():Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
export function issuesForRecord(kind:'inspection'|'report',item:any):QualityIssue[]{
 if(item.status==='Draft')return [];
 const common={projectId:item.projectId,panelId:item.panelId||item.fields?.equipmentId,panelName:item.panelName||item.fields?.panelDesignation||'Project report',recordId:item.id,recordKind:kind,owner:'',dueDate:'',status:'Open' as const,createdAt:item.updatedAt||new Date().toISOString()};
 if(kind==='inspection')return item.checklist.flatMap((title:string,i:number)=>item.answers[i]==='Fail'?[{...common,id:`inspection-${item.id}-${i}`,checkIndex:i,title,description:item.notes[i]||''}]:[]);
 const failures=[...Object.entries(item.checks||{}).filter(([,v]:any)=>v==='Fail'||v?.result==='Fail').map(([k,v]:any)=>({title:'Report check '+k,description:v?.notes||item.discrepancies||'See submitted report.'})),...(item.rows||[]).filter((r:any)=>r.result==='Fail').map((r:any,i:number)=>({title:'Measurement '+(r.designation||r.circuit||i+1),description:r.notes||item.discrepancies||'See submitted readings.'}))];
 if(!failures.length&&item.status==='Deficiencies')failures.push({title:'Report deficiencies',description:item.discrepancies||'Review the submitted report.'});
 return failures.map((f,i)=>({...common,...f,id:`report-${item.id}-${i}`}));
}
export function validateCorrection(previous:QualityIssue,next:any,actor:Actor,role:Role,inspections:any[],reports:any[]){
 if(previous.status==='Closed')throw Error('Closed corrections are retained. Create a new inspection for a new finding.');
 if(!['Open','Correction submitted','Closed'].includes(next.status))throw Error('Choose a valid correction status.');
 if(next.owner&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(next.owner))throw Error('Enter an owner email address.');
 if(next.dueDate&&!/^\d{4}-\d{2}-\d{2}$/.test(next.dueDate))throw Error('Enter a valid due date.');
 if(!canReview(role)&&previous.owner?.toLowerCase()!==actor.email.toLowerCase())throw Error('Only the assigned person or project reviewer can update this correction.');
 if(!canReview(role)&&(next.owner!==previous.owner||next.dueDate!==previous.dueDate))throw Error('Ask a project manager or reviewer to change assignments.');
 if(next.status!=='Open'&&!String(next.correctionNote||'').trim())throw Error('Describe the completed correction.');
 if(next.status==='Closed'){
  if(!canReview(role))throw Error('A project reviewer must verify closure.');
  if(previous.status!=='Correction submitted')throw Error('Submit the correction for review before closing it.');
  const list=previous.recordKind==='inspection'?inspections:reports;
  const source=previous.recordKind==='report'?reports.find(r=>r.id===previous.recordId):null;
  const retest=list.find(i=>i.id===next.reinspectionId&&i.id!==previous.recordId&&i.projectId===previous.projectId&&i.status==='Complete'&&(previous.recordKind==='inspection'?i.panelId===previous.panelId:(i.reportType===source?.reportType&&(previous.panelId?i.fields?.equipmentId===previous.panelId:i.fields?.panelDesignation===source?.fields?.panelDesignation)))&&i.updatedAt>=previous.createdAt);
  if(!retest)throw Error('Link a later completed reinspection or replacement report for the same asset/project before closing.');
  if(retest.updatedBy===actor.id||retest.createdBy===actor.id)throw Error('An independent reviewer must verify the reinspection.');
 }
}
export function normalizeMembers(value:unknown){if(!Array.isArray(value)||value.length>100)throw Error('Provide up to 100 project members.');const seen=new Set<string>();return value.map((m:any)=>{const email=String(m.email||'').trim().toLowerCase(),role=m.role;if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||!['manager','reviewer','inspector'].includes(role)||seen.has(email))throw Error('Use unique email addresses with manager, reviewer or inspector roles.');seen.add(email);return {email,role};});}
