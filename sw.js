const BUILD="0f8c89b94a665defde98";
const FILES={"assets/audio/music/gameplay.m4a":"a221cf132b21058db38adf140ee5d64ce311147f814e14753ed62ad748685248","assets/audio/music/gameplay.ogg":"a7bc24725a3baf2610ce6724423c600974bc9531a7f71bc75bc226cd68ae9529","assets/audio/music/title.m4a":"a49114824aad64e24531818f29f2374cbb56db495782903383e7f517c3a6db0b","assets/audio/music/title.ogg":"1a3027eb4a4f2069088327d3e4aaf2be2bd63407e58a4408393aea006f0685f5","assets/audio/sfx/deploy.m4a":"e2b31746132b04f2f961ac2ad2a87da47f52af528b9162382db29c285675062f","assets/audio/sfx/deploy.ogg":"96cd4e45887ed45b4c94082d4952e1094c09bd328cbacf954fba0abe138bfd75","assets/audio/sfx/move.m4a":"f81bcf58778f56eb647d6256b0dc904103c1b274d867bbf5c27a11a1be9dc7a5","assets/audio/sfx/move.ogg":"31d685f85aca5477aaeb826218e7edad1bd2401f6ac0e1352f4b0f718f5551d7","assets/audio/sfx/patch-select.m4a":"61c1ea8011dadd397ec60818e6b2fa816c8eb97adb638b2da6ba078bb0939fb4","assets/audio/sfx/patch-select.ogg":"e74964472e37eac4c3d44e36d4b296c15bc0ebd923c60dc2dcdef45461f432c7","assets/audio/sfx/victory.m4a":"d165fa848c88d6c7923d976d62d07dd3fabb7a612a5d0bf9cf329f97aa7b3b72","assets/audio/sfx/victory.ogg":"4b38835b505335056ec8933daff401c9bcecfe1bc1331b1d3c7e14243ef731f2","assets/fonts/barlow-400.woff2":"b0a8ad37ac45f5fb22ced461576db72e44e295107aad7a9c8a7a4bad728fd03b","assets/fonts/barlow-500.woff2":"cd759df8ef9efc98fee14307b4eb5ba27f08b1f8f2f3ad2872432e25c89907a8","assets/fonts/barlow-600.woff2":"4b52ddd4836b592df0e4832b8286956883cdc651b015126bdd18f184b7f90cc3","assets/fonts/barlow-700.woff2":"2d797dd8b35dcb3413e1af9d7052b3f4f8c341a147cdcb01f4f06af80db53289","assets/fonts/barlow-800.woff2":"231d487a993e28bc5567c2be8da48acd8e0a209891c11448491eab45db0f8d7c","assets/fonts/jetbrains-mono-latin.woff2":"83c005d49d8a6a50474c73a5a36ac0468076e9c4a29da7bdb14995d80560a5be","assets/icons/hotfix-192.png":"73762baa2eb26ecf5b5cfaa2792168bd3b2cfb7ef4919d73e3fc7d38e1802346","assets/icons/hotfix-512.png":"aaa0573571e8599583ca1168e72e8bfd79e6df022fdf0688155f4f21412c49a1","assets/icons/hotfix-maskable-512.png":"8797c827f32c35ac54be1960f36f3894ca5a7210b536c46c2cc4348c570cb32d","assets/img/hotfix-v2.png":"ac26213c154ff3f7ef9681e994c73ed314a8f731cb6617611d08cb6a4b5fe863","assets/manifest.json":"9b8adfbcfc4e1c2eacc0c1389ff3c43768b94d22ab2a6fff7775dfc3f56806e4","favicon.svg":"d73ed32408c37aa20b1248ba9928c055aee7386b6e396f831fff49c36d300aef","index.html":"3cf55c88a83e4986f8575932c8721ed476a5a76178ee2f9d07505fadb0a43df2","manifest.webmanifest":"ae1a394dc070d0b4d9ae5b9da5830a2aac57057dce2844ae29f589bcba21d204","prod.css":"d0d107bf855621f2b58e501c069e965e93f8fb424342232c998a42de5e43d919","src/ai/bot.js":"11144fc0e756fada7fd1e586910fff0617992d008073ca94db07d80a83c2982e","src/boot.js":"d2fbd0a43b5af2a4897f2acdaff4d02f1b575bc19be1c7889c951c76b1ca49e1","src/core/opcodes.js":"e4bda3c5c21b423b7e6f75ceb2b38592805b67e5a32b6af494ea7f86fc2f2be9","src/core/rng.js":"3737d8a484ee671568485de2771e7fe1daeeae47cf8db57f7ac71083bedd511f","src/core/sim.js":"20a4a337b9e4294ff05e7ebbae6f6be297b950f8dbcba8706edb4fe2b50fb1d0","src/core/trace.js":"0dee81714ca05bf2744c8e75f9977e12eab81dc67a578fe82fc4f37d8900ddc3","src/core/world.js":"9377565c9ff120f818dd76d3b3b80f675de2d1758b9065ec05ffdf6cc0df33fa","src/i18n/en.js":"967c9a8c063daa2eb944adf7b0dc1b09971ecdd1903e6c7c4e0a0f8ad69a54fc","src/i18n/fr.js":"d1b0cd4159f3094ee5d415b056a94cf8085b7f9f50965491f29238f5eb2e3470","src/i18n/prod-en.js":"32b0308581fdf102f717d7a98b37f9f8d272ca203e3bd31ffa76c0e0b766647c","src/i18n/prod-fr.js":"135d126457caee5cf66c7091b175fe75ffbbb2e505558e66a70b43dcd098722b","src/i18n/v2-en.js":"754bf3c2853f7249dd8ccbe21ed0a31e3de05e76c4e16fa3bbdd3766466e32e7","src/i18n/v2-fr.js":"2676a36db20681b9eaa648ed24bbf011ea3bdac9e3c81d016ea382340d0fc1fe","src/main.js":"be739875bb5137edf3168bddacfc6fb8aac7afb89cb282ebce0117b3f1657955","src/net/local.js":"64e4266a91c6aeb6722fe72618cd0e63aa72445c90f77e0de90ce0fef360490e","src/prod/setup.js":"762d9702110204ec76792e556c1eb33497703f8f035ed48eeba619e37cb71aaa","src/tickets/arena-gen.js":"57a2bda57949286d0e703e7da977fc2e625cf3e18ede3c445f8adeced69d896a","src/tickets/campaign.js":"3b8e94d399e0c83926964535ad32cd8c4ceba2791fde2c724f37e4035ffc97b4","src/tickets/catalog.js":"4e244cc010b7cdef9b47ca205441b6c7ce1e2b3b1265a852d9477511f54befd3","src/tickets/daily.js":"3e96580ad975a789c4f0a78637dce1f3a60ee05941ff56b762a17c63afbd2d94","src/tickets/generator.js":"13f626868ffda477a080af2152a69423364c61f7f288c98b5c94291127038ea1","src/tickets/session.js":"fbe7d665785d2902d293c87612bbc55c912edaebc03f5300b4ec61d1d9e357ed","src/tickets/ticket.js":"3fc6f641c0c53cb6a12a640182c29f8b6e34629206c9046851c7e2932ff8d692","src/ui/arena.js":"7da8e6a8798778fbd60f8593d729eea1c9d749f8b4d69f70769bef3b4d5b6242","src/ui/assets.js":"564877b086b37a17628908aae6009f08c086b6ff87e28f43edd861cbfb1794a8","src/ui/audio.js":"e6e7c120abe339416fd508224baaa17575ecfc72fc47c2a64be2c0548637bdab","src/ui/desk.js":"a8bd74da941d55757e3c6adc06e2b46baef4f58268b62175f2e6fa93441732ab","src/ui/dom.js":"789df304eebe82b6bd70aad6f437a62f7fb62ef5ba2743b08ba9c36f4bdc20dc","src/ui/equipment.js":"3fe1014fbd031ec63743d648d75b8ee0b4f4fd5716a8825d3cfb8e5afb676194","src/ui/i18n.js":"2fdcebfcf321ffdc25d5b70b7eb025b4accea3a32f4dc4368def9565c9a96268","src/ui/log.js":"28dbdd4db54c404e42327d3cdc12e5e6b653aa0fcd7608d762756b839ce14b13","src/ui/panels.js":"0d05c68ade7e1b3f142dcc84f104159ff1c007c7674c773cf04d0c357f21609f","src/ui/postmortem.js":"a69e36e4951dee012f395e02778263961118cca33b4908a6f7149c224d6d5b16","src/ui/prod.js":"51d5297cd2d71ac65a15e932c2989d0985ab13bfaafada39c83e836a4816781e","src/ui/program.js":"eeec8e87d8788e3526fe3292fd98d788e7b46ea7aae6ab5a60cb01de47cb1039","src/ui/pwa.js":"83c673356e1ffa923a50adb32cf93232ac913f620ef805305f42702991931cd6","src/ui/rules.js":"8b189baca6b6bb7979d00c6cca91432362b57b16ad558a656dbc37f2d1e01022","src/ui/storage.js":"26875ad63f4231de4a0bebd312be4fc67ac4f0263a17c7cb1c24333fe77af7af","src/ui/timeline.js":"9322c8d2cffc66fc1caf03993ed08fa6ffd9f08ed369408024deab966d44fae7","src/ui/title.js":"a777be9976d9a7a44fd07c17640f1a0844510c9be3f130f2ff3596fb2e2e1209","styles.css":"e2289c8f501cae32047906605c312d73f5ccc0c90c2a825460f02d580746b29c","v2.css":"1634ea090446c2e04dbe81b71baef2e09057a18e152734f8214436d32a5e0dd2"};
/* Hotfix offline edition. BUILD and FILES are inserted by build-release.mjs. */
'use strict';
const SCOPE=self.registration.scope;
const PREFIX=`hotfix:${SCOPE}:`;
const SHELF=PREFIX+BUILD;
const files=new Map(Object.entries(FILES).map(([name,digest])=>[new URL(name,SCOPE).href,digest]));
const home=new URL('index.html',SCOPE).href;

async function verified(url,expected) {
  // A new sw.js can reach a CDN edge before the other files. Do not mix
  // deployments or replace the last working edition on a partial download.
  const source=new URL(url);
  source.searchParams.set('hotfix',expected.slice(0,16));
  const result=await fetch(source.href,{cache:'no-store',credentials:'omit',redirect:'error'});
  if(result.status!==200)throw new Error('Hotfix download failed: '+url);
  const bytes=await result.arrayBuffer();
  const sha=await crypto.subtle.digest('SHA-256',bytes);
  const hex=Array.from(new Uint8Array(sha),n=>n.toString(16).padStart(2,'0')).join('');
  if(expected!==hex)throw new Error('Hotfix version mismatch: '+url);
  // Rebuild a canonical response. Browser fetch decodes HTTP compression,
  // so its transport headers and original query URL must not be replayed.
  const headers=new Headers(result.headers);
  for(const name of ['content-encoding','content-length','transfer-encoding','vary'])headers.delete(name);
  headers.set('Content-Length',String(bytes.byteLength));
  headers.set('X-Hotfix-Digest',expected);
  return new Response(bytes,{headers});
}

async function prepare() {
  const cache=await caches.open(SHELF);
  const previous=(await caches.keys()).filter(key=>key.startsWith(PREFIX)&&key!==SHELF).at(-1);
  const old=previous&&await caches.open(previous);
  const queue=files.entries();
  let failed;
  async function fill() {
    for(const [url,digest] of queue) {
      if(failed)return;
      try {
        const existing=old&&await old.match(url);
        const same=existing?.headers.get('X-Hotfix-Digest')===digest;
        await cache.put(url,same?existing:await verified(url,digest));
      } catch(error) { failed=error;return; }
    }
  }
  await Promise.all(Array.from({length:5},()=>fill()));
  if(failed) {
    await caches.delete(SHELF);
    throw failed;
  }
  await self.skipWaiting();
}
self.addEventListener('install',event=>event.waitUntil(prepare()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  // Other Predira games on the same origin have their own storage.
  const old=(await caches.keys()).filter(key=>key.startsWith(PREFIX)&&key!==SHELF);
  // Keep the most recent prior edition in case an older tab is still playing.
  await Promise.all(old.slice(0,-1).map(key=>caches.delete(key)));
  await self.clients.claim();
})()));

self.addEventListener('message',event=>{
  if(event.data?.type==='HOTFIX_BUILD')event.source?.postMessage({type:'HOTFIX_BUILD',build:BUILD});
});

// Chrome can ask for audio in chunks, even on a completely offline launch.
async function partial(response,value) {
  const match=/^bytes=(\d*)-(\d*)$/i.exec(value.trim());
  if(!match||(!match[1]&&!match[2]))return response;
  const bytes=await response.arrayBuffer();
  const total=bytes.byteLength;
  const start=match[1]?Number(match[1]):Math.max(0,total-Number(match[2]));
  const last=match[1]&&match[2]?Math.min(total-1,Number(match[2])):total-1;
  if(!Number.isSafeInteger(start)||start<0||start>last||start>=total)
    return new Response(null,{status:416,headers:{'Content-Range':`bytes */${total}`}});
  const headers=new Headers(response.headers);
  headers.set('Accept-Ranges','bytes');
  headers.set('Content-Range',`bytes ${start}-${last}/${total}`);
  headers.set('Content-Length',String(last-start+1));
  return new Response(bytes.slice(start,last+1),{status:206,headers});
}

self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  const url=new URL(request.url);
  url.hash='';url.search='';
  const key=url.href===SCOPE?home:url.href;
  if(!files.has(key))return;
  event.respondWith((async()=>{
    const cache=await caches.open(SHELF);
    let response=await cache.match(key);
    if(!response) {
      response=await verified(key,files.get(key));
      await cache.put(key,response.clone());
    }
    const range=request.headers.get('Range');
    if(range&&/\.(?:ogg|m4a)$/.test(key))return partial(response,range);
    return response;
  })());
});
