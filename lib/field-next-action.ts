export function fieldNextAction(data:any,actor:any,projectId:string,drafts:any[],pending:any[],today:string){
 if(!actor)return null;
 const inScope=(r:any)=>projectId==='All projects'||r.projectId===projectId;
 const owned=drafts.filter(r=>inScope(r)&&(r.createdBy===actor.id||pending.some(p=>p.kind===r.kind&&p.item.id===r.id))).sort((a,b)=>String(b.updatedAt||'').localeCompare(String(a.updatedAt||'')));
 if(owned.length){const record=owned[0];return {kind:'record',record,title:record.panelName||record.fields?.panelDesignation||'Project report',action:record.status==='Draft'?'Continue my saved work':'Review queued work',reason:'Your most recently saved work in this project scope.'};}
 const task=(data.tasks||[]).filter((t:any)=>inScope(t)&&t.owner?.toLowerCase()===actor.email?.toLowerCase()&&!['Complete','Cancelled'].includes(t.status)&&(!t.dueDate||t.dueDate<=today)).sort((a:any,b:any)=>String(a.dueDate||'9999').localeCompare(String(b.dueDate||'9999'))).find((t:any)=>(data.panels||[]).some((a:any)=>a.id===t.panelId&&a.projectId===t.projectId));
 if(task)return {kind:'asset',asset:data.panels.find((a:any)=>a.id===task.panelId&&a.projectId===task.projectId),title:task.panelName,action:'Open assigned inspection',reason:task.dueDate?'Assigned to you · Due '+task.dueDate:'Assigned to you · Date not set'};
 return null;
}
