const CACHE='bei-qaqc-shell-v27',PREFIX='bei-qaqc-shell-';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
const excluded=url=>url.origin!==self.location.origin||url.pathname==='/api'||url.pathname.startsWith('/api/')||/(^|\/)(signin|signout|callback)(\/|$)/.test(url.pathname)||url.pathname==='/qaqc-worker.js';
self.addEventListener('message',event=>{
 if(event.data?.type==='FORGET')event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)).map(k=>caches.delete(k)))));
 if(event.data?.type==='PREPARE')event.waitUntil((async()=>{
  const stage=CACHE+'-staging-'+Date.now(),requestId=event.data.requestId;
  try{
   const staging=await caches.open(stage),response=await fetch('/',{credentials:'include',cache:'no-store',signal:AbortSignal.timeout(15000)}),html=await response.clone().text();
   if(!response.ok||!html.includes('BEI | Equipment QA/QC')||html.includes('Log in to access'))throw Error('Sign in and reopen the application before preparing offline access.');
   const queue=[],seen=new Set(),add=(value,base,required=false)=>{let url;try{url=new URL(value.startsWith('assets/')?'/'+value:value,base);}catch{return;}if(excluded(url)||url.pathname==='/'||!/\.(js|css|png|svg|woff2?)(\?|$)/.test(url.pathname+url.search))return;const known=queue.find(x=>x.url.href===url.href);if(known){known.required||=required;return;}queue.push({url,required});};
   for(const match of html.matchAll(/(?:src|href)=["']([^"']+)["']/g))add(match[1],self.location.origin,true);
   for(const match of html.matchAll(/["'](\/assets\/[^"'<>\\\s]+\.(?:js|css|woff2?)(?:\?[^"'<>\\\s]*)?)["']/g))add(match[1],self.location.origin,true);
   // Also retain already-loaded optional modules (scanner, encrypted recovery) from this session.
   for(const value of event.data.assets||[])add(value,self.location.origin,false);
   for(const value of ['/brand/quality-control.png','/brand/bei-sidebar.png','/manifest.webmanifest']){const url=new URL(value,self.location.origin);if(value.endsWith('.webmanifest')){const r=await fetch(url,{credentials:'include'});if(r.ok)await staging.put(url,r);}else add(value,self.location.origin,false);}
   for(let i=0;i<queue.length;i++){
    if(queue.length>350)throw Error('Too many app resources to prepare. Reopen the app in a fresh tab and try again.');
    const {url,required}=queue[i];if(seen.has(url.href))continue;seen.add(url.href);
    const r=await fetch(url,{credentials:'include',signal:AbortSignal.timeout(15000)});
    if(!r.ok){if(required)throw Error('A required app resource did not download. Stay online, reopen the app and retry preparation.');continue;}
    if(/\.js$/.test(url.pathname)){
     const code=await r.clone().text();
     for(const match of code.matchAll(/(?:from\s*|import\s*\(?\s*)["']([^"']+\.(?:js|css))["']/g))add(match[1],url.href,required);
     for(const match of code.matchAll(/["']((?:\.\/|\/)?assets\/[^"'\s]+\.(?:js|css))["']/g))add(match[1],self.location.origin,required);
    }
    await staging.put(url,r);
   }
   const cache=await caches.open(CACHE);for(const key of await staging.keys())await cache.put(key,await staging.match(key));
   // Publish the shell only after its required resource graph is available.
   await cache.put('/__bei_offline_shell',response);await caches.delete(stage);
   for(const name of await caches.keys())if(name.startsWith(PREFIX)&&name!==CACHE)await caches.delete(name);
   event.source?.postMessage({type:'PREPARED',requestId,version:CACHE,resourceCount:seen.size});
  }catch(error){await caches.delete(stage);event.source?.postMessage({type:'PREPARE_ERROR',requestId,error:String(error.message||error)});}
 })());
});
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;const url=new URL(event.request.url);if(excluded(url))return;
 if(event.request.mode==='navigate')event.respondWith(fetch(event.request,{signal:AbortSignal.timeout(5000)}).catch(async()=>await caches.match('/__bei_offline_shell')||new Response('Open BEI QA/QC online and choose Prepare this device before working offline.',{status:503,headers:{'Content-Type':'text/plain'}})));
 else if(/\.(js|css|png|svg|woff2?)$/.test(url.pathname))event.respondWith((async()=>{const cached=await caches.match(event.request),versioned=/-[A-Za-z0-9_-]{8,}\.(js|css|woff2?)$/.test(url.pathname);if(cached&&versioned)return cached;try{const response=await fetch(event.request);const cache=await caches.open(CACHE);if(response.ok&&await cache.match('/__bei_offline_shell'))await cache.put(event.request,response.clone());return response;}catch{return cached||new Response('Resource unavailable offline. Prepare again when connected.',{status:503});}})());
});
