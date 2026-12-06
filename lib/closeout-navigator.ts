export function groupCloseoutFindings(findings:any[],data:any,projectId:string){
 const assets=(data.panels||[]).filter((a:any)=>a.projectId===projectId),groups=new Map<string,any>();
 for(const f of findings){const record=(f.recordKind==='inspection'?data.inspections:f.recordKind==='report'?data.reports:[]).find((r:any)=>r.id===f.recordId&&r.projectId===projectId);const id=f.panelId||(f.recordKind==='inspection'?record?.panelId:record?.fields?.equipmentId);const asset=assets.find((a:any)=>a.id===id),key=asset?.id||'project';if(!groups.has(key))groups.set(key,{id:key,name:asset?.name||'Project-wide checks',asset,findings:[]});groups.get(key).findings.push({...f,record});}
 return [...groups.values()].sort((a,b)=>a.id==='project'?1:b.id==='project'?-1:a.findings.length-b.findings.length||a.name.localeCompare(b.name,undefined,{numeric:true}));
}
