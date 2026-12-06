'use client';
import {useEffect,useState} from 'react';
import ReportActions from '../../components/report-actions';
import {ReportDocument} from '../../components/project-reports';
import {ProjectReport} from '../../lib/project-reports';
export default function SavedProjectReport(){const [report,setReport]=useState<ProjectReport|null>(null),[error,setError]=useState('');useEffect(()=>{const id=new URLSearchParams(location.search).get('id');if(!id){setError('No report selected.');return;}fetch('/api/data').then(async r=>{const d:any=await r.json();if(!r.ok)throw Error(d.error||'Unable to load report.');const match=d.reports?.find((x:ProjectReport)=>x.id===id);if(!match)throw Error('This report or its project is deleted or unavailable.');setReport(match);}).catch(e=>setError(e.message));},[]);return <div className="project-report-route"><div className="template-route-toolbar"><a href="/">← Back to BEI</a>{report&&<button className="primary" onClick={()=>window.print()}>Print report / save PDF</button>}</div>{error?<div className="notice">{error}</div>:report?<><ReportActions report={report}/><ReportDocument report={report} readOnly/></>:<p>Loading project report…</p>}</div>}
