import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {PDFDocument} from 'pdf-lib';
import {unzipSync} from 'fflate';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {loadModule} from './test-module-loader.mjs';
const {standardSheets,filterStandardSheets,createStandardReport}=await import(loadModule('lib/standard-sheets.ts'));
assert.equal(standardSheets.length,7);assert.equal(new Set(standardSheets.map(s=>s.id)).size,7);assert.equal(standardSheets.filter(s=>s.reportType).length,3);
const archive=unzipSync(fs.readFileSync('public/standard-sheets/BEI-Standard-Sheets.zip'));assert.equal(Object.keys(archive).length,7);
for(const sheet of standardSheets){const bytes=fs.readFileSync('public'+sheet.href);assert.ok(bytes.length>1000);assert.equal(createHash('sha256').update(bytes).digest('hex'),createHash('sha256').update(archive[sheet.filename]).digest('hex'),'Archive and individual originals must match');if(process.argv[2])assert.equal(Buffer.compare(bytes,fs.readFileSync(path.join(process.argv[2],sheet.filename))),0,'Original uploaded sheet must be byte-for-byte unchanged');if(sheet.format==='Fillable PDF'){const pdf=await PDFDocument.load(bytes);assert.equal(pdf.getPageCount(),1);assert.equal(pdf.getForm().getFields().length,sheet.circuits===36?112:127);assert.ok(fs.existsSync('public'+sheet.thumbnail));}}
assert.equal(filterStandardSheets('36','All sheets').length,2);assert.equal(filterStandardSheets('42','Emergency panel schedules').length,1);assert.equal(filterStandardSheets('megger','All sheets').length,1);assert.equal(filterStandardSheets('not present','All sheets').length,0);
for(const type of ['thhn-megger','voltage-verification','prefab-branch-panel']){const report=createStandardReport(type,{id:'test',name:'Test project',number:'QA-20',location:'Test room'});assert.equal(report.projectId,'test');assert.equal(report.fields.jobNumber,'QA-20');assert.equal(report.reportType,type);assert.equal(report.status,'Draft');assert.equal(report.rows.length,type==='prefab-branch-panel'?0:14);}
const StandardSheets=(await import(loadModule('components/standard-sheets.tsx'))).default;
const props={projects:[{id:'test',name:'Test project',number:'QA-20',location:'Test room'}],onSelectProject:()=>{},onStartReport:()=>{},onReports:()=>{}};
let html=renderToStaticMarkup(React.createElement(StandardSheets,props));assert.equal((html.match(/Select a project to fill in app/g)||[]).length,3);assert.equal((html.match(/Open fillable PDF/g)||[]).length,4);assert.match(html,/Download all seven originals/);html=renderToStaticMarkup(React.createElement(StandardSheets,{...props,project:props.projects[0]}));assert.equal((html.match(/Fill report for Test project/g)||[]).length,3);
console.log('Passed: all seven exact original files, ZIP downloads, four preserved fillable PDFs (112/127 fields), search/category filters, project selection, three standard draft factories, and library rendering.');
