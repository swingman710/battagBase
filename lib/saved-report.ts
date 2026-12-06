import {currentActor} from './access';
import {roleFor} from './quality';
import {getDb} from '../db';
import {records} from '../db/schema';
import {projectView} from './projects';
import {ProjectReport} from './project-reports';
export async function savedReport(id:string){if(!id||id.length>500)throw Error('Report not found.');const actor=await currentActor();const rows=await getDb().select().from(records);const view=projectView(rows);const r=view.reports.find((r:ProjectReport)=>r.id===id) as ProjectReport|undefined;if(r&&roleFor(actor,view.projects.find(p=>p.id===r.projectId))==='none')throw Error('ACCESS: This project is unavailable.');if(!r)throw Error('Report or its project is unavailable.');if(!['Complete','Deficiencies'].includes(r.status))throw Error('Submit the report before downloading or sharing it.');return r;}
