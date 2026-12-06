import {templates} from './checklists';
import {Equipment,Project,projectIdFor} from './projects';
export function parseEquipmentCSV(text:string,target:Project|undefined,equipment:Equipment[],inspections:{panelId:string}[],makeId:()=>string):Equipment[]{
 if(!target)throw Error('Select a project before choosing a CSV file.');
 const rows:string[][]=[];let row:string[]=[],cell='',quoted=false;
 for(let i=0;i<text.length;i++){const c=text[i];if(c==='"'){if(quoted&&text[i+1]==='"'){cell+='"';i++;}else quoted=!quoted;}else if(c===','&&!quoted){row.push(cell);cell='';}else if((c==='\n'||c==='\r')&&!quoted){if(c==='\r'&&text[i+1]==='\n')i++;row.push(cell);if(row.some(v=>v.trim()))rows.push(row);row=[];cell='';}else cell+=c;}
 if(quoted)throw Error('Unclosed quoted field.');row.push(cell);if(row.some(v=>v.trim()))rows.push(row);
 const headers=rows.shift()?.map(x=>x.replace(/^\uFEFF/,'').trim().toLowerCase())||[];
 if(!['name','type','location'].every(x=>headers.includes(x)))throw Error('Required columns: name, type, location. The project column is optional.');
 if(!rows.length||rows.length>500)throw Error('Include 1 to 500 equipment rows.');
 const seen=new Set<string>();
 return rows.map((r,i)=>{const get=(h:string)=>r[headers.indexOf(h)]?.trim()||'';
  const aliases:Record<string,string>={panel:'Normal',panelboard:'Normal','normal panel':'Normal','normal power panel':'Normal','emergency panel':'Emergency','emergency power panel':'Emergency','isolation panel':'Isolation','isolation power panel':'Isolation',switchboards:'Switchboard',transformers:'Transformer',ats:'Automatic transfer switch'};
  const raw=get('type').toLowerCase();const type=aliases[raw]||Object.keys(templates).find(t=>t.toLowerCase()===raw);
  if(type?.startsWith('Feeder: ')||type?.startsWith('Branch circuit: '))throw Error('Use the Excel template for feeder and branch circuit imports.');
  if(!get('name')||!get('location')||!type)throw Error(`Row ${i+2}: name, location and a supported equipment type are required.`);
  if(get('project')&&![target.name.toLowerCase(),target.number.toLowerCase()].includes(get('project').toLowerCase()))throw Error(`Row ${i+2}: project does not match ${target.name}. Select the correct project or remove the project column.`);
  const key=get('name').toLowerCase();if(seen.has(key))throw Error(`Row ${i+2}: duplicate equipment designation within project.`);seen.add(key);
  const previous=equipment.find(p=>projectIdFor(p)===target.id&&!p.type.startsWith('Feeder: ')&&!p.type.startsWith('Branch circuit: ')&&p.name.trim().toLowerCase()===key);
  if(previous&&previous.type!==type&&inspections.some(x=>x.panelId===previous.id))throw Error(`Row ${i+2}: cannot change type after an inspection exists. Create a new designation.`);
  return {...previous,id:previous?.id||makeId(),project:target.name,projectId:target.id,name:get('name'),type,location:get('location'),voltage:get('voltage'),source:get('source')};
 });
}
