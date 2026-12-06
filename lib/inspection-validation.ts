import {templates,templateVersion,checklistDefinitions} from './checklists';
export type InspectionIssue={target:string;message:string};
export function inspectionIssues(item:any):InspectionIssue[]{
 const issues:InspectionIssue[]=[];
 if(!item.inspector?.trim())issues.push({target:'inspection-inspector',message:'Enter the inspector’s name.'});
 if(!templates[item.panelType])return [...issues,{target:'inspection-heading',message:'Select a valid equipment type.'}];
 if(item.templateVersion!==templateVersion)return [...issues,{target:'inspection-heading',message:'This draft uses a retired checklist. Start a new inspection with the current template.'}];
 if(JSON.stringify(item.checklist)!==JSON.stringify(templates[item.panelType]))return [...issues,{target:'inspection-heading',message:'The checklist has changed. Reopen the current equipment checklist.'}];
 const defs=checklistDefinitions[item.panelType];
 for(let i=0;i<defs.length;i++){
  const result=item.answers?.[i];const label=`Item ${i+1} (${defs[i].id}): ${defs[i].title}`;
  if(!['Pass','Fail','N/A'].includes(result)){issues.push({target:'answer-'+i,message:label+' — select Pass, Fail or N/A.'});continue;}
  if(typeof item.notes?.[i]!=='string'||!item.notes[i].trim()){
   if(result==='Fail')issues.push({target:'notes-'+i,message:label+' — describe the deficiency and required correction.'});
   else if(result==='N/A')issues.push({target:'notes-'+i,message:label+' — explain why this item is not applicable.'});
   else if(defs[i].evidenceRequired)issues.push({target:'notes-'+i,message:label+' — enter the required report or evidence reference.'});
  }
 }
 return issues;
}
export function inspectionValidation(item:any,previous?:any){
 if(!['Draft','Complete','Deficiencies'].includes(item.status))return 'Invalid inspection status.';
 if(!item.inspector?.trim()||!templates[item.panelType])return 'Inspector and valid equipment type are required.';
 if(previous&&previous.status!=='Draft')return 'Submitted records cannot be overwritten. Start a new inspection.';
 if(item.templateVersion!==templateVersion){if(!previous||previous.templateVersion!==item.templateVersion||JSON.stringify(item.checklist)!==JSON.stringify(previous.checklist))return 'Unknown or retired template. Start a current inspection.';if(item.status!=='Draft')return 'Retired drafts cannot be submitted. Start a current inspection.';return null;}
 if(JSON.stringify(item.checklist)!==JSON.stringify(templates[item.panelType]))return 'Checklist does not match the current template.';
 if(item.status==='Draft')return null;
 return inspectionIssues(item)[0]?.message||null;
}
