import {actorFromHeaders,accessError} from '../../../lib/access';
export async function GET(req:Request){try{return Response.json(await actorFromHeaders(req.headers),{headers:{'Cache-Control':'no-store'}});}catch(e){return accessError(e);}}
