// Run node pack.cjs after changing the game.
const VERSION = '2a46aa6faa0d4c93';
const FILES = ["./","index.html","game.css","builders.css","care.css","everyday.css","library.css","props.js","builders.js","care.js","everyday.js","adventures.js","game.js","manifest.webmanifest","assets/bakery.webp","assets/bunny.webp","assets/duck.webp","assets/fox.webp","assets/friends.webp","assets/icon-192.png","assets/icon-512.png","assets/lilita.woff2","assets/meadow.webp","assets/nunito.woff2","assets/rescue.webp","assets/robot.webp","assets/vertical.webp","assets/voice/again.mp3","assets/voice/bakePick.mp3","assets/voice/bakeTry.mp3","assets/voice/bakeWin.mp3","assets/voice/bloom.mp3","assets/voice/boat.mp3","assets/voice/bridge.mp3","assets/voice/coin.mp3","assets/voice/cold.mp3","assets/voice/done.mp3","assets/voice/feelHappy.mp3","assets/voice/feelPick.mp3","assets/voice/feelSad.mp3","assets/voice/feelTry.mp3","assets/voice/feelWow.mp3","assets/voice/fit.mp3","assets/voice/floats.mp3","assets/voice/flowered.mp3","assets/voice/growTry.mp3","assets/voice/hint.mp3","assets/voice/home.mp3","assets/voice/houseDone.mp3","assets/voice/housePick.mp3","assets/voice/houseTry.mp3","assets/voice/houseWin.mp3","assets/voice/leaf.mp3","assets/voice/long.mp3","assets/voice/magnet.mp3","assets/voice/marketMore.mp3","assets/voice/marketPick.mp3","assets/voice/marketTry.mp3","assets/voice/marketWin.mp3","assets/voice/match.mp3","assets/voice/more.mp3","assets/voice/one.mp3","assets/voice/over.mp3","assets/voice/pattern.mp3","assets/voice/planted.mp3","assets/voice/rain.mp3","assets/voice/rescueTry.mp3","assets/voice/rescueWin.mp3","assets/voice/robotGo.mp3","assets/voice/robotStep.mp3","assets/voice/robotTry.mp3","assets/voice/robotWin.mp3","assets/voice/rock.mp3","assets/voice/seed.mp3","assets/voice/short.mp3","assets/voice/sinks.mp3","assets/voice/spaceHigh.mp3","assets/voice/spaceLow.mp3","assets/voice/spaceTryHigh.mp3","assets/voice/spaceTryLow.mp3","assets/voice/spaceWin.mp3","assets/voice/sprout.mp3","assets/voice/stays.mp3","assets/voice/sticks.mp3","assets/voice/sun.mp3","assets/voice/thirst.mp3","assets/voice/three.mp3","assets/voice/two.mp3","assets/voice/water.mp3"];

const prefix='little-explorer-';
const cacheName=prefix+VERSION;
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(cacheName);
    await cache.addAll(FILES.map(f=>new Request(f,{cache:'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const stale=(await caches.keys()).filter(k=>k.startsWith(prefix)&&k!==cacheName);
    await Promise.all(stale.map(k=>caches.delete(k)));
    await self.clients.claim();
  })());
});
// Some mobile audio players ask for a byte range, even for a tiny clip.
async function respond(req) {
  const cache=await caches.open(cacheName);
  const url=new URL(req.url);
  const match=await cache.match(url.href,{ignoreSearch:true});
  if(!match) return fetch(req);
  const range=req.headers.get('Range')?.match(/^bytes=(\d*)-(\d*)$/);
  if(!range) return match;
  const bytes=await match.arrayBuffer();
  const length=bytes.byteLength;
  const from=range[1] ? Number(range[1]) : Math.max(0,length-Number(range[2]));
  const to=range[2] && range[1] ? Math.min(length-1,Number(range[2])) : length-1;
  if(from>to) return new Response(null,{status:416,headers:{'Content-Range':`bytes */${length}`}});
  return new Response(bytes.slice(from,to+1),{status:206,headers:{
    'Accept-Ranges':'bytes','Content-Range':`bytes ${from}-${to}/${length}`,
    'Content-Length':String(to-from+1),'Content-Type':match.headers.get('Content-Type')||'audio/mpeg'
  }});
}
self.addEventListener('fetch',event=>{
  if(event.request.method==='GET' && event.request.url.startsWith(self.registration.scope))
    event.respondWith(respond(event.request));
});
