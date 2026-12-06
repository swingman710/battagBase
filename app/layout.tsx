import type {Viewport} from 'next';
import './globals.css';
import './workspace.css';
export const metadata={title:'BEI | Equipment QA/QC',description:'Battaglia Electric Incorporated — field quality control',manifest:'/manifest.webmanifest',appleWebApp:{capable:true,title:'BEI QA/QC',statusBarStyle:'black-translucent'},icons:{apple:'/brand/quality-control.png',icon:'/brand/battaglia-electric.png'}};
export const viewport:Viewport={width:'device-width',initialScale:1,viewportFit:'cover',themeColor:'#141820'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
