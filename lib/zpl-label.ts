import QRCode from 'qrcode';
import {labelLogo} from './label-logo';
export const labelSizes={'1x2':[1,2],'2x1':[2,1],'2x3':[2,3],'3x2':[3,2]} as const;
export type LabelSize=keyof typeof labelSizes;
export type LabelOptions={url:string;title:string;project:string;size:LabelSize;dpi:number;copies:number};
const xml=(s:string)=>s.replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&apos;'}[c]!));
const printable=(s:string)=>s.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^\x20-\x7e]/g,' ').replace(/\s+/g,' ').trim();
const hexText=(s:string)=>Array.from(new TextEncoder().encode(s),b=>'_'+b.toString(16).padStart(2,'0').toUpperCase()).join('');
function wrap(text:string,max:number,limit:number){const remaining=printable(text);const chunks:string[]=[];let rest=remaining;while(rest&&chunks.length<limit){if(rest.length<=max){chunks.push(rest);rest='';break;}let end=rest.lastIndexOf(' ',max);if(end<max/2)end=max;chunks.push(rest.slice(0,end));rest=rest.slice(end).trim();}if(rest&&chunks.length)chunks[chunks.length-1]=chunks[chunks.length-1].slice(0,Math.max(1,max-3))+'...';return chunks;}
export function buildZplLabel(options:LabelOptions){
 const {url,title,project,size,dpi,copies}=options;
 if(!Object.hasOwn(labelSizes,size)||![203,300,600].includes(dpi)||!Number.isInteger(copies)||copies<1||copies>100)throw Error('Choose a supported label size, printer DPI and 1–100 copies.');
 let link:URL;try{link=new URL(url);}catch{throw Error('The label needs a valid equipment or project URL.');}
 if(!['https:','http:'].includes(link.protocol)||url.length>1000)throw Error('The QR link must be an HTTP(S) URL of 1,000 characters or fewer.');
 if(title.length>500||project.length>500)throw Error('Label title and project must be 500 characters or fewer.');
 const [inchesWide,inchesHigh]=labelSizes[size];const width=Math.round(inchesWide*dpi),height=Math.round(inchesHigh*dpi);
 const margin=Math.round(dpi*.05),gap=Math.round(dpi*.06),landscape=inchesWide>inchesHigh;
 const qr=QRCode.create([{data:new TextEncoder().encode(url),mode:'byte'}],{errorCorrectionLevel:'M'});const modules=qr.modules.size,quiet=4;
 const titleFont=Math.round(dpi*.09),bodyFont=Math.round(dpi*.06),footFont=Math.round(dpi*.055);
 const textWidth=landscape?Math.round(dpi*(size==='2x1'?.92:1)):width-2*margin;
 const titleLines=wrap(title||'Equipment QA/QC',Math.max(8,Math.floor(textWidth/(titleFont*.6))),2);
 const projectLines=wrap(project||'Project equipment',Math.max(8,Math.floor(textWidth/(bodyFont*.6))),2);
 const logoWidth=Math.round(dpi*(landscape?.30:(size==='1x2'?.42:.55))),logoHeight=Math.round(logoWidth*labelLogo.height/labelLogo.width);
 const topHeight=logoHeight+gap+titleLines.length*(titleFont+3)+gap+projectLines.length*(bodyFont+3)+gap;
 const maxQr=landscape?Math.min(height-2*margin,width-2*margin-gap-textWidth):Math.min(width-2*margin,height-2*margin-topHeight-footFont-gap);
 const scale=Math.floor(maxQr/(modules+quiet*2));
 if(scale<Math.max(2,Math.ceil(dpi/203*2)))throw Error('This link is too dense for the selected label. Choose a larger label or orientation.');
 const qrSide=(modules+quiet*2)*scale;const bytesPerRow=Math.ceil(qrSide/8);const raster=new Uint8Array(bytesPerRow*qrSide);
 for(let row=0;row<modules;row++)for(let col=0;col<modules;col++)if(qr.modules.get(row,col))for(let y=0;y<scale;y++)for(let x=0;x<scale;x++){const px=(col+quiet)*scale+x,py=(row+quiet)*scale+y;raster[py*bytesPerRow+(px>>3)]|=0x80>>(px%8);}
 const imageHex=Array.from(raster,b=>b.toString(16).padStart(2,'0').toUpperCase()).join('');
 const qrX=landscape?margin:Math.round((width-qrSide)/2);const qrY=landscape?Math.round((height-qrSide)/2):margin+topHeight;
 const textX=landscape?qrX+qrSide+gap:margin;const availableText=landscape?width-margin-textX:width-2*margin;
 const lines:{text:string;x:number;y:number;height:number;width:number}[]=[];
 let y=landscape?Math.max(margin,Math.round((height-(topHeight+footFont+gap))/2)):margin;
 const add=(text:string,font:number)=>{lines.push({text,x:textX,y,height:font,width:availableText});y+=font+3;};
 const logoX=Math.round(textX+(availableText-logoWidth)/2),logoY=y;y+=logoHeight+gap;for(const text of titleLines)add(text,titleFont);y+=gap;for(const text of projectLines)add(text,bodyFont);
 const footerY=landscape?Math.min(height-margin-footFont,y+gap):Math.min(height-margin-footFont,qrY+qrSide+gap);
 lines.push({text:'SCAN FOR QA/QC',x:landscape?textX:margin,y:footerY,height:footFont,width:availableText});
 const logoBytesPerRow=Math.ceil(logoWidth/8),logoRaster=new Uint8Array(logoBytesPerRow*logoHeight);const original=Uint8Array.from(labelLogo.hex.match(/../g)!.map(h=>parseInt(h,16)));const originalRow=Math.ceil(labelLogo.width/8);let logoPath='';
 for(let row=0;row<logoHeight;row++)for(let col=0;col<logoWidth;col++){const sx=Math.min(labelLogo.width-1,Math.floor(col*labelLogo.width/logoWidth)),sy=Math.min(labelLogo.height-1,Math.floor(row*labelLogo.height/logoHeight));if(original[sy*originalRow+(sx>>3)]&(128>>(sx%8))){logoRaster[row*logoBytesPerRow+(col>>3)]|=128>>(col%8);logoPath+=`M${logoX+col} ${logoY+row}h1v1h-1z`;}}
 const logoHex=Array.from(logoRaster,b=>b.toString(16).padStart(2,'0').toUpperCase()).join('');
 const zpl=['^XA','^PON','^PMN',`^PW${width}`,`^LL${height}`,'^LH0,0','^LS0','^LT0','^CI28',`^FO${logoX},${logoY}^GFA,${logoRaster.length},${logoRaster.length},${logoBytesPerRow},${logoHex}^FS`,`^FO${qrX},${qrY}^GFA,${raster.length},${raster.length},${bytesPerRow},${imageHex}^FS`,...lines.map(l=>`^FO${l.x},${l.y}^A0N,${l.height},${Math.round(l.height*.6)}^FB${l.width},1,0,C,0^FH_^FD${hexText(l.text)}^FS`),`^PQ${copies},0,1,N`,'^XZ'].join('\n');
 let path='';for(let row=0;row<modules;row++)for(let col=0;col<modules;col++)if(qr.modules.get(row,col))path+=`M${qrX+(col+quiet)*scale} ${qrY+(row+quiet)*scale}h${scale}v${scale}h-${scale}z`;
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Zebra label layout preview"><rect width="100%" height="100%" fill="white"/><path d="${logoPath}" fill="black" shape-rendering="crispEdges"/><path d="${path}" fill="black" shape-rendering="crispEdges"/>${lines.map(l=>`<text x="${l.x+l.width/2}" y="${l.y+l.height*.85}" font-family="Arial,sans-serif" font-size="${l.height}" font-weight="600" fill="black" text-anchor="middle">${xml(l.text)}</text>`).join('')}</svg>`;
 return {zpl,svg,width,height,qrX,qrY,qrSide,modules,scale,bytesPerRow,graphicBytes:raster.length,logo:{x:logoX,y:logoY,width:logoWidth,height:logoHeight,bytes:logoRaster.length},lines};
}
