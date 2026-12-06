'use client';
import {useEffect,useState} from 'react';
import {TemplateSheet} from '../../components/template-sheet';
import {templates} from '../../lib/checklists';
export default function PrintableTemplate(){const [type,setType]=useState('Normal');useEffect(()=>{const t=new URLSearchParams(location.search).get('type');if(t&&templates[t])setType(t);},[]);return <div className="template-route"><div className="template-route-toolbar"><a href="/">← Back to BEI</a><select aria-label="Printable equipment template" value={type} onChange={e=>setType(e.target.value)}>{Object.keys(templates).map(t=><option key={t}>{t}</option>)}</select><button className="primary" onClick={()=>window.print()}>Print checklist / save PDF</button></div><TemplateSheet type={type}/></div>}
