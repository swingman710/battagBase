import {Actor,Role,canManage} from './quality';
export function localDay(date=new Date()){return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;}
export function documentURL(value:unknown){const text=String(value||'').trim();if(text.length>2500)throw Error('Document link is too long.');let url:URL;try{url=new URL(text);}catch{throw Error('Use a complete HTTPS document link.');}if(url.protocol!=='https:'||url.username||url.password)throw Error('Use an HTTPS document link without embedded credentials.');return url.href;}
const email=(v:unknown)=>String(v||'').trim().toLowerCase();
export function productivityMutation(kind:string,input:any,previous:any,actor:Actor,role:Role,project:any,assets:any[],inspections:any[]){
 const item={...input};if(!project||project.deletedAt)throw Error('Select an active project.');
 if(kind==='task'){
  if(!canManage(role)&&(!previous||email(previous.owner)!==actor.email))throw Error('ACCESS: Only a project manager can assign inspections; assigned people can update their own work.');
  if(previous&&previous.panelId!==item.panelId)throw Error('An assignment cannot move to another asset. Create a new assignment.');
  const asset=assets.find(a=>a.id===item.panelId&&a.projectId===project.id);if(!asset)throw Error('Select equipment in this project.');
  const owner=email(item.owner);if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(owner))throw Error('Enter an assigned person’s email.');
  if(Array.isArray(project.members)&&owner!==actor.email&&!project.members.some((m:any)=>email(m.email)===owner))throw Error('Assign a listed project member. Project assignment does not grant Site access.');
  if(item.dueDate&&(!/^\d{4}-\d{2}-\d{2}$/.test(item.dueDate)||!Number.isFinite(Date.parse(item.dueDate+'T12:00:00Z'))||new Date(item.dueDate+'T12:00:00Z').toISOString().slice(0,10)!==item.dueDate))throw Error('Use a valid due date.');
  if(!['Planned','In progress','Complete','Cancelled'].includes(item.status))throw Error('Choose a valid assignment status.');
  if(!canManage(role)&&(owner!==previous.owner||item.dueDate!==previous.dueDate||item.note!==previous.note||item.status==='Cancelled'))throw Error('ACCESS: Ask a manager to change the assignment.');
  const createdAt=previous?.createdAt||new Date().toISOString();
  if(item.status==='Complete'&&!inspections.some(r=>r.id===item.recordId&&r.panelId===asset.id&&r.projectId===project.id&&r.status!=='Draft'&&r.updatedAt>=createdAt))throw Error('Link a submitted inspection made after this assignment. A deficient result remains subject to correction and review.');
  return {id:item.id,projectId:project.id,panelId:asset.id,panelName:asset.name,owner,dueDate:item.dueDate||'',note:String(item.note||'').slice(0,2000),status:item.status,recordId:item.status==='Complete'?item.recordId:'',createdAt,revision:item.revision||0};
 }
 if(kind==='reference'){
  if(!canManage(role))throw Error('ACCESS: A project manager must maintain asset documents.');
  if(!assets.some(a=>a.id===item.panelId&&a.projectId===project.id))throw Error('Select an asset in this project.');
  if(previous&&previous.panelId!==item.panelId)throw Error('A document reference cannot move between assets.');
  if(!['Drawing','Detail','Approved submittal'].includes(item.documentType)||!['Current','Superseded'].includes(item.status)||!String(item.title||'').trim())throw Error('Enter a document title, type and status.');
  return {id:item.id,projectId:project.id,panelId:item.panelId,title:String(item.title).trim().slice(0,200),documentType:item.documentType,drawingRevision:String(item.drawingRevision||'').slice(0,200),url:documentURL(item.url),status:item.status,revision:item.revision||0};
 }
 if(kind==='feedback'){
  if(previous){if(!canManage(role))throw Error('ACCESS: A project manager must triage feedback.');if(!['New','Reviewing','Resolved'].includes(item.status))throw Error('Choose a feedback status.');if(item.status==='Resolved'&&!String(item.resolution||'').trim())throw Error('Describe the feedback resolution.');return {...previous,status:item.status,resolution:String(item.resolution||'').slice(0,4000),revision:item.revision||0};}
  if(!['Problem','Suggestion','Question'].includes(item.feedbackType)||!String(item.message||'').trim())throw Error('Choose a feedback type and describe it.');
  return {id:item.id,projectId:project.id,feedbackType:item.feedbackType,message:String(item.message).trim().slice(0,6000),screen:String(item.screen||'Workspace').slice(0,150),submittedBy:actor.email,createdAt:new Date().toISOString(),status:'New',resolution:'',revision:0};
 }
 throw Error('Unknown workflow record.');
}
