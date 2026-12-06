export function retryDelay(attempt:number){return Math.min(300000,5000*2**Math.min(Math.max(attempt-1,0),6));}
export const transientStatus=(status:number)=>status===408||status===429||status>=500;
export function retryReady(entry:any,now=Date.now()){return (!entry.error||entry.retryable)&&(!entry.nextAttemptAt||entry.nextAttemptAt<=now);}
