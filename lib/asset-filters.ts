import {Equipment} from './projects';
import {matchesSearch} from './workspace';
export const missingFacet='__not_entered__';
export const facetNames=['floor','area','system','type','service','source','destination','room'] as const;
export type FacetName=typeof facetNames[number];
export type AssetFilters=Record<FacetName,string>;
export const emptyAssetFilters:AssetFilters={floor:'',area:'',system:'',type:'',service:'',source:'',destination:'',room:''};
const clean=(v:unknown)=>String(v??'').trim().replace(/\s+/g,' ');
export const facetValue=(v:unknown)=>clean(v).toLocaleLowerCase('en-US');
// Imported records use immutable detail objects. Cache normalized headers across filter renders.
const detailCache=new WeakMap<object,Map<string,string>>();
export function assetDetail(item:Equipment,...names:string[]){const details=item.details;if(!details)return '';let values=detailCache.get(details);if(!values){values=new Map();for(const [key,value] of Object.entries(details)){const k=facetValue(key),v=clean(value);if(v&&!values.has(k))values.set(k,v);}detailCache.set(details,values);}for(const name of names){const value=values.get(facetValue(name));if(value)return value;}return '';}
const systemsByType:Record<string,string>={Normal:'Normal',Emergency:'Emergency',Isolation:'Isolated'};
export function assetFacet(item:Equipment,facet:FacetName):string{
 switch(facet){
  case 'floor':return assetDetail(item,'Destination floor','Floor','Level');
  case 'area':return assetDetail(item,'Destination area','Area');
  case 'system':return assetDetail(item,'Power system','Source system')||(systemsByType[item.type]||'');
  case 'type':return item.type;
  case 'service':return assetDetail(item,'Branch / service','Branch/service','Service');
  case 'source':return assetDetail(item,'From equipment')||clean(item.source);
  case 'destination':return assetDetail(item,'To equipment');
  case 'room':return assetDetail(item,'Destination room / location','Location / room','Location')||clean(item.location);
 }
}
export function matchesAssetFilters(item:Equipment,filters:AssetFilters,exclude?:FacetName){return facetNames.every(name=>name===exclude||!filters[name]||(filters[name]===missingFacet?!assetFacet(item,name):facetValue(assetFacet(item,name))===filters[name]));}
export function matchesAssetQuery(item:Equipment,query:string){return matchesSearch(query,item.name,item.project,item.type,item.location,item.voltage,item.source,...facetNames.map(name=>assetFacet(item,name)),assetDetail(item,'Source circuit'),assetDetail(item,'Feeder tag'));}
export function filterAssets(items:Equipment[],filters:AssetFilters,query=''){return items.filter(item=>matchesAssetFilters(item,filters)&&matchesAssetQuery(item,query)).sort((a,b)=>compare(a.name,b.name)||compare(a.project,b.project));}
const compare=(a:string,b:string)=>a.localeCompare(b,undefined,{numeric:true,sensitivity:'base'});
export function facetOptions(items:Equipment[],filters:AssetFilters,name:FacetName){const choices=new Map<string,{value:string;label:string;count:number}>();for(const item of items){const label=assetFacet(item,name)||'Not entered',value=assetFacet(item,name)?facetValue(label):missingFacet;const option=choices.get(value)||{value,label,count:0};if(matchesAssetFilters(item,filters,name))option.count++;choices.set(value,option);}return [...choices.values()].sort((a,b)=>a.value===missingFacet?1:b.value===missingFacet?-1:compare(a.label,b.label));}
export function levelGroups(items:Equipment[]){const groups=new Map<string,{key:string;label:string;items:Equipment[]}>();for(const item of items){const floor=assetFacet(item,'floor'),key=facetValue(floor)||missingFacet;const group=groups.get(key)||{key,label:floor||'Level not entered',items:[]};group.items.push(item);groups.set(key,group);}return [...groups.values()].sort((a,b)=>a.key===missingFacet?1:b.key===missingFacet?-1:compare(a.label,b.label));}
export function parseAssetFilters(value:unknown):AssetFilters{if(!value||typeof value!=='object')return {...emptyAssetFilters};return Object.fromEntries(facetNames.map(name=>{const raw=(value as Record<string,unknown>)[name];return [name,typeof raw==='string'&&raw.length<=500?(raw===missingFacet?raw:facetValue(raw)):''];})) as AssetFilters;}
export function assetPlace(item:Equipment){return [assetFacet(item,'floor'),assetFacet(item,'area')].filter(Boolean).join(' · ');}

export function assetForRecord(record:any,assets:Equipment[]):Equipment{if(record.assetSnapshot)return record.assetSnapshot;const id=record.panelId||record.fields?.equipmentId,asset=assets.find(a=>a.id===id&&(!record.projectId||a.projectId===record.projectId));return asset||{id:record.id,name:record.panelName||record.fields?.panelDesignation||'Unlinked project report',type:record.panelType||'Unlinked project report',project:record.project||'',projectId:record.projectId,location:record.fields?.location||'',voltage:'',source:''};}
