import {PDFDocument,StandardFonts,rgb} from 'pdf-lib';
import QRCode from 'qrcode';
import {buildZplLabel,LabelOptions} from './zpl-label';
import {labelLogoPng} from './label-logo';
export async function buildDesignerLabel(options:LabelOptions){
 const layout=buildZplLabel(options),factor=72/options.dpi,pdf=await PDFDocument.create();pdf.setTitle('BEI QAQC - '+options.title);pdf.setAuthor('Battaglia Electric');const page=pdf.addPage([layout.width*factor,layout.height*factor]),font=await pdf.embedFont(StandardFonts.HelveticaBold),logo=await pdf.embedPng(labelLogoPng);
 page.drawImage(logo,{x:layout.logo.x*factor,y:(layout.height-layout.logo.y-layout.logo.height)*factor,width:layout.logo.width*factor,height:layout.logo.height*factor});
 const qr=QRCode.create([{data:new TextEncoder().encode(options.url),mode:'byte'}],{errorCorrectionLevel:'M'});
 for(let row=0;row<qr.modules.size;row++)for(let col=0;col<qr.modules.size;col++)if(qr.modules.get(row,col))page.drawRectangle({x:(layout.qrX+(col+4)*layout.scale)*factor,y:(layout.height-layout.qrY-(row+5)*layout.scale)*factor,width:layout.scale*factor,height:layout.scale*factor,color:rgb(0,0,0),borderWidth:0});
 for(const line of layout.lines){const available=line.width*factor;let size=line.height*factor;const measured=font.widthOfTextAtSize(line.text,size);if(measured>available)size*=available/measured;const width=font.widthOfTextAtSize(line.text,size);page.drawText(line.text,{x:line.x*factor+(available-width)/2,y:(layout.height-line.y-line.height*.85)*factor,size,font,color:rgb(0,0,0)});}
 return pdf.save();
}
