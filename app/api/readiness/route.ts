import {env} from 'cloudflare:workers';
import {actorFromHeaders,accessError} from '../../../lib/access';
export async function GET(req:Request){try{await actorFromHeaders(req.headers);return Response.json({identity:'ChatGPT sign-in through the existing private Sites gateway',evidence:!!(env as any).BUCKET,archive:!!((env as any).QAQC_ARCHIVE_URL&&(env as any).QAQC_ARCHIVE_TOKEN)},{headers:{'Cache-Control':'no-store'}});}catch(e){return accessError(e);}}
