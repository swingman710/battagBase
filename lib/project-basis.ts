export const projectBasisFields=[
 ['codeEdition','Project-adopted code / edition'],
 ['specRef','Approved drawings / specification revision'],
 ['oemManual','Equipment model / OEM manual reference'],
 ['procedureRef','Test plan / acceptance limits reference'],
 ['inspectorQualification','Inspector role / qualification guidance'],
 ['instrumentRef','Instrument / calibration reference'],
 ['approvalRef','Checklist approval / technical reviewer reference']
] as const;
export function normalizeProjectBasis(value:unknown):Record<string,string>{
 if(value==null)return {};
 if(typeof value!=='object'||Array.isArray(value))throw Error('Project inspection references must be an object.');
 const result:Record<string,string>={};
 for(const [key,label] of projectBasisFields){const entry=(value as Record<string,unknown>)[key];if(entry==null)continue;if(typeof entry!=='string'||entry.length>2000)throw Error(label+' must be text of 2,000 characters or fewer.');if(entry.trim())result[key]=entry.trim();}
 return result;
}
// Store a snapshot on each saved inspection; existing inspection-specific entries take precedence.
export function resolveInspectionBasis(projectBasis:unknown,recordBasis:unknown){return {...normalizeProjectBasis(projectBasis),...normalizeProjectBasis(recordBasis)};}
