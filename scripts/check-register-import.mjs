import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import ts from 'typescript';
import read from 'read-excel-file/node';
const cache=new Map();
function moduleURL(file){file=path.resolve(file);if(cache.has(file))return cache.get(file);let code=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;code=code.replace(/(from\s+|import\s*)(['"])(\.[^'"]+)\2/g,(_,prefix,q,ref)=>prefix+JSON.stringify(moduleURL(path.resolve(path.dirname(file),ref+'.ts'))));const url='data:text/javascript;base64,'+Buffer.from(code).toString('base64');cache.set(file,url);return url;}
const {parseRegisterSheets,assetClass}=await import(moduleURL('lib/register-import.ts'));
const {categories,categoryURL,fieldEquipment}=await import(moduleURL('lib/projects.ts'));
const {templates,feederTypes,branchTypes,checklistDefinitions}=await import(moduleURL('lib/checklists.ts'));
const project={id:'test',name:'UMMS',number:'26-1001',location:''};let next=0;
const sheets=await read(process.argv[2]||'/workspace/scratch/82e3dafa1637/upload/UMMS_26-1001_Feeder_QAQC_Updated.xlsx');
const result=parseRegisterSheets(sheets,project,[],[],()=>`id-${++next}`);
assert.equal(result.items.length,804);assert.equal(result.items.filter(p=>assetClass(p.type)==='feeder').length,585);assert.equal(result.items.filter(p=>assetClass(p.type)==='equipment').length,219);
assert.equal(result.items.filter(p=>p.details['Power system']==='Normal'&&assetClass(p.type)==='feeder').length,96);
assert.equal(result.items.filter(p=>p.details['Power system']==='Emergency'&&assetClass(p.type)==='feeder').length,489);
assert.ok(result.items.some(p=>p.type==='Primary switchgear'));
assert.ok(result.items.some(p=>p.type==='Emergency'));assert.ok(result.items.some(p=>p.type==='Isolation'));
for(const p of result.items){assert.ok(templates[p.type]?.length);assert.equal(p.projectId,project.id);const cat=categories.find(c=>c.types.includes(p.type));assert.ok(cat);assert.ok(fieldEquipment(result.items,project.id,cat.id).some(x=>x.id===p.id));assert.ok(new URL(categoryURL('https://example.com',project.id,cat.id)).searchParams.get('category'));}
const again=parseRegisterSheets(sheets,project,result.items,[],()=>{throw Error('Re-import should preserve all QR identities');});assert.deepEqual(again.items.map(p=>p.id),result.items.map(p=>p.id));
const branch={sheet:'Branch Circuits',data:[['Circuit ID','Circuit type','From equipment','Source circuit','To equipment','Location / room'],['F001','Lighting','LP-1','01','Lights 101','Room 101']]};
const branchItem=parseRegisterSheets([branch],project,result.items,[],()=> 'branch-id').items[0];assert.equal(branchItem.type,'Branch circuit: Lighting');assert.equal(branchItem.id,'branch-id');assert.equal(branchItem.details['Source circuit'],'01');
assert.throws(()=>parseRegisterSheets([branch,branch],project,[],[],()=> 'id'),/Duplicate/);
assert.throws(()=>parseRegisterSheets([{...branch,data:[branch.data[0],['X','Unknown','LP','1','Load','Room']]}],project,[],[],()=> 'id'),/Unsupported/);
assert.throws(()=>parseRegisterSheets([{...branch,data:[branch.data[0],['X','Lighting','LP','','Load','Room']]}],project,[],[],()=> 'id'),/Source, destination/);
assert.throws(()=>parseRegisterSheets([branch],project,[{...branchItem,type:'Branch circuit: Motor'}],[{panelId:'branch-id'}],()=> 'id'),/cannot change/);
assert.throws(()=>parseRegisterSheets([{sheet:'Start Here',data:[['Job number','wrong']]},branch],project,[],[],()=> 'id'),/job number/);
const blank=await read('public/templates/BEI-Project-Register-Template.xlsx');assert.equal(blank.length,7);assert.throws(()=>parseRegisterSheets(blank,project,[],[],()=> 'id'),/No register rows/);
for(const type of [...feederTypes.map(t=>'Feeder: '+t),...branchTypes.map(t=>'Branch circuit: '+t)])assert.equal(checklistDefinitions[type].length,9);
const mv=checklistDefinitions['Feeder: Utility primary'].find(i=>i.id==='C06');assert.match(mv.criteria,/medium-voltage/);
assert.ok(result.warnings.some(w=>w.includes('Drawing Review')));
console.log('Passed: original UMMS 804 records (219 equipment / 585 feeders), system/type routing, independent branch IDs, stable re-import QR IDs, validation, blank template and 24 circuit procedures.');
// Server batch/CAS/permission coverage lives in check-quality-workflow.mjs.
const old=result.items.find(i=>i.voltage);const original=structuredClone(sheets);const changed=structuredClone(sheets);const targetSheet=changed.find(s=>s.sheet==='Panels and Switchboards');targetSheet.data[6][5]='';const priorEquipment=result.items.find(i=>i.name===targetSheet.data[6][0]&&assetClass(i.type)==='equipment');priorEquipment.voltage='KEEP-TEST';const preserving=parseRegisterSheets(changed,project,result.items,[],()=> 'new');assert.equal(preserving.items.find(i=>i.id===priorEquipment.id).voltage,'KEEP-TEST');const clearing=parseRegisterSheets(changed,project,result.items,[],()=> 'new',{clearBlanks:true});assert.equal(clearing.items.find(i=>i.id===priorEquipment.id).voltage,'');
console.log('Passed: blank Excel updates preserve existing values by default and explicit clear mode clears them.');
