import {templates,feederTypes,branchTypes} from './checklists';
import {Equipment,Project,projectIdFor} from './projects';
import {parseEquipmentCSV} from './equipment-import';
export type RegisterSheet={sheet:string;data:unknown[][]};
export const assetClass=(type:string):'equipment'|'feeder'|'branch'=>type.startsWith('Feeder: ')?'feeder':type.startsWith('Branch circuit: ')?'branch':'equipment';
const norm=(v:unknown)=>String(v instanceof Date?v.toISOString().slice(0,10):v??'').replace(/^\uFEFF/,'').trim();
const key=(v:unknown)=>norm(v).toLowerCase().replace(/\s+/g,' ');
export function parseRegisterSheets(sheets:RegisterSheet[],target:Project|undefined,equipment:Equipment[],inspections:{panelId:string}[],makeId:()=>string,options:{clearBlanks?:boolean}={}){
 if(!target)throw Error('Select a project before uploading a register.');
 const items:Equipment[]=[],warnings:string[]=[],seen=new Set<string>();let recognized=0;
 const setup=sheets.find(s=>key(s.sheet)==='start here');
 if(setup){const job=setup.data.find(r=>key(r[0])==='job number')?.[1];if(norm(job)&&key(job)!==key(target.number))throw Error('Workbook job number does not match the selected project.');}
 for(const sheet of sheets){
  if(['start here','drawing review','lists','examples','type guide'].includes(key(sheet.sheet)))continue;
  const headerIndex=sheet.data.slice(0,20).findIndex(r=>r.some(c=>['feeder id','circuit id','designation','name'].includes(key(c))));
  if(headerIndex<0){if(sheet.data.some(r=>r.some(c=>norm(c))))warnings.push(`${sheet.sheet}: reference tab skipped (no register headers).`);continue;}
  const headers=sheet.data[headerIndex].map(key);const has=(h:string)=>headers.includes(h);
  const cls=has('feeder id')?'feeder':has('circuit id')?'branch':'equipment';
  const required=cls==='feeder'?['feeder id','feed type','from equipment','to equipment']:cls==='branch'?['circuit id','circuit type','from equipment','source circuit','to equipment']:['designation','equipment type'];
  if(!required.every(has)&&!(cls==='equipment'&&['name','type','location'].every(has)))throw Error(`${sheet.sheet}: required columns are ${required.join(', ')}.`);
  recognized++;
  for(let index=headerIndex+1;index<sheet.data.length;index++){
   const row=sheet.data[index];if(!row.some(c=>norm(c)))continue;
   const get=(...names:string[])=>{for(const n of names){const value=norm(row[headers.indexOf(n)]);if(value)return value;}return '';};
   const fail=(message:string):never=>{throw Error(`${sheet.sheet}, row ${index+1}: ${message}`);};
   const name=get(cls==='feeder'?'feeder id':cls==='branch'?'circuit id':'designation','name');
   if(!name)fail('A stable designation / circuit ID is required.');
   let system=get('power system');if(!system&&cls==='feeder')system=/^normal feeders$/i.test(sheet.sheet)?'Normal':/^emergency feeders$/i.test(sheet.sheet)?'Emergency':'';
   let type='';
   if(cls!=='equipment'){
    const raw=get(cls==='feeder'?'feed type':'circuit type');const list=cls==='feeder'?feederTypes:branchTypes;
    const match=list.find(t=>key(t)===key(raw.replace(/^(Feeder|Branch circuit): /i,'')));
    if(!match)fail(`Unsupported ${cls} type “${raw}”. Use a type from the template dropdown.`);
    if(!get('from equipment')||!get('to equipment')||(cls==='branch'&&!get('source circuit')))fail('Source, destination and (for branch circuits) source circuit are required.');
    type=(cls==='feeder'?'Feeder: ':'Branch circuit: ')+match;
   }else{
    const raw=get('equipment type','type');const aliases:Record<string,string>={'panel / distribution board':key(system)==='emergency'?'Emergency':key(system)==='normal'?'Normal':'','isolated power panel':'Isolation',panel:'Normal',panelboard:'Normal',ats:'Automatic transfer switch'};
    type=aliases[key(raw)]||Object.keys(templates).find(t=>key(t)===key(raw))||'';
    if(key(raw)==='panel / distribution board'&&!['normal','emergency'].includes(key(system)))fail('Panel / distribution board requires Power system Normal or Emergency.');
    if(!type||assetClass(type)!=='equipment')fail(`Unsupported equipment type “${raw}”.`);
   }
   const project=get('project','job number');if(project&&![key(target.name),key(target.number)].includes(key(project)))fail('Project/job number does not match the selected project.');
   const identity=cls+'|'+key(name);if(seen.has(identity))fail('Duplicate designation within this register section.');seen.add(identity);
   const previous=equipment.find(p=>projectIdFor(p)===target.id&&assetClass(p.type)===cls&&key(p.name)===key(name));
   if(previous&&previous.type!==type&&inspections.some(x=>x.panelId===previous.id))fail('Type cannot change after an inspection exists. Create a new designation.');
   const location=get('destination room / location','location / room','location')||(!options.clearBlanks?previous?.location:'')||[get('destination floor','floor'),get('destination area','area')].filter(Boolean).join(' · ')||'To be verified';
   const details:Record<string,string>={...previous?.details};sheet.data[headerIndex].forEach((h,i)=>{if(norm(h)&&(norm(row[i])||options.clearBlanks))details[norm(h)]=norm(row[i]);});
   if(system)details['Power system']=system;
   items.push({...previous,id:previous?.id||makeId(),name,type,assetClass:cls,project:target.name,projectId:target.id,location,voltage:get('voltage (drawing)','voltage')||(!options.clearBlanks?previous?.voltage||'':''),source:get('from equipment','source')||(!options.clearBlanks?previous?.source||'':''),details});
  }
 }
 if(!recognized||!items.length)throw Error('No register rows found. Fill the input tabs below row 6; reference and example tabs are not imported.');
 if(items.length>1000)throw Error('Maximum 1,000 register rows per upload. Split larger registers into workbooks.');
 if(items.some(p=>p.location==='To be verified'))warnings.push('Some locations are missing and will be marked “To be verified”.');
 if(sheets.some(s=>key(s.sheet)==='drawing review'&&s.data.slice(6).some(r=>r.some(c=>norm(c)))))warnings.push('Drawing Review remains a workbook reference. Resolve its issues with the project team; row-level drawing notes are retained on each imported asset.');
 warnings.push('Register import does not import inspection answers or mark QA/QC complete. Keep the source workbook with the project documents.');
 return {items,warnings};
}
export async function readRegister(file:File,target:Project|undefined,equipment:Equipment[],inspections:{panelId:string}[],makeId:()=>string,options:{clearBlanks?:boolean}={}){
 if(file.size>10*1024*1024)throw Error('Choose a workbook smaller than 10 MB.');
 if(/\.xlsx$/i.test(file.name)){
  const {default:read}=await import('read-excel-file/browser');
  return parseRegisterSheets(await read(file,{trim:false}),target,equipment,inspections,makeId,options);
 }
 if(!/\.csv$/i.test(file.name))throw Error('Choose an .xlsx workbook or legacy equipment .csv file.');
 return {items:parseEquipmentCSV(await file.text(),target,equipment,inspections,makeId),warnings:['CSV imports equipment only. Use the Excel template for feeders and branch circuits.']};
}
