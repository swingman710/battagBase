import QRCode from 'qrcode';
export async function GET(req:Request){const value=new URL(req.url).searchParams.get('value')||'';if(!value.startsWith('http')||value.length>1000)return new Response('Invalid QR value',{status:400});return new Response(await QRCode.toString(value,{type:'svg',width:240,margin:3,errorCorrectionLevel:'M'}),{headers:{'Content-Type':'image/svg+xml'}});}
