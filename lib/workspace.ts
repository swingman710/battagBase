export type InspectionSummary={id:string;panelId:string;panelName:string;project:string;projectId?:string;inspector:string;status:string;updatedAt:string};
export const equipmentStatuses=['All statuses','Not inspected','Draft','Deficiencies','Complete'] as const;
export const recordStatuses=['All records','Draft','Deficiencies','Complete'] as const;
export function latestByEquipment<T extends InspectionSummary>(records:T[]){
 const latest=new Map<string,T>();
 for(const record of records){const previous=latest.get(record.panelId);if(!previous||record.updatedAt>previous.updatedAt||(record.updatedAt===previous.updatedAt&&record.id>previous.id))latest.set(record.panelId,record);}
 return latest;
}
export function matchesSearch(query:string,...values:(string|undefined)[]){const words=query.trim().toLowerCase().split(/\s+/).filter(Boolean);const text=values.join(' ').toLowerCase();return words.every(word=>text.includes(word));}
export function contentFingerprint(record:unknown):string{
 function normalize(value:any):any{if(Array.isArray(value))return value.map(normalize);if(value&&typeof value==='object')return Object.fromEntries(Object.keys(value).filter(k=>!['updatedAt','updatedBy','createdBy','revision','kind','assetSnapshot','clientMutationId','mutationPayloadHash','templateMetadata','referenceSnapshot','releaseNotice'].includes(k)).sort().map(k=>[k,normalize(value[k])]));return value;}
 return JSON.stringify(normalize(record));
}
