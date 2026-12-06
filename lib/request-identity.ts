import {Actor} from './quality';
export function assertRequestActor(req:Request,actor:Actor){const expected=req.headers.get('X-BEI-Actor');if(expected&&expected!==actor.id)throw Error('ACCESS: The signed-in account changed. Return to the original account before sending this device’s work.');}
