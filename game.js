(function game(){
'use strict';
const $ = (sel, el=document) => el.querySelector(sel);
const app = $('#app'), family=$('#family');
const files = window.gameFiles || {};
const resource = path => files[path] || path;
const asset = file => resource('assets/' + file);
const photo = key => asset(key + '.webp');
const voice = new Audio();
const synth = window.speechSynthesis;
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const settings = { sound:true, ms:false, still:false };
try {
  const saved = JSON.parse(localStorage.getItem('little-explorer-1'));
  for (const k in settings) if (typeof saved?.[k]==='boolean') settings[k]=saved[k];
} catch {}
function save() {
  try { localStorage.setItem('little-explorer-1',JSON.stringify(settings)); } catch {}
  document.documentElement.lang = settings.ms?'ms':'en';
  document.body.classList.toggle('still',settings.still || motion.matches);
}
motion.addEventListener?.('change',save);
save();
const t=(en,ms)=>settings.ms ? ms : en;
const catalog = {
  ...moreWords,
  home:['Choose an adventure!', 'Pilih pengembaraan!'],
  bridge:['Can you help Bunny cross? Pick a plank.', 'Bantu Arnab melintas. Pilih sekeping papan.'],
  short:['There’s a gap. Try a longer one!', 'Masih ada ruang. Cuba papan lebih panjang!'],
  long:['It reaches! Bunny can hop across.', 'Papan sampai! Arnab boleh melintas.'],
  fit:['Which plank fits between the flowers?', 'Papan mana muat di antara bunga?'],
  over:['It covers the flowers. Try a shorter one!', 'Bunga tertutup. Cuba papan lebih pendek!'],
  match:['Which flower is missing?', 'Bunga mana yang hilang?'],
  pattern:['What comes next?', 'Bunga apa yang seterusnya?'],
  hint:['Let’s look again. Can you see what repeats?', 'Lihat lagi. Apa yang berulang?'],
  bloom:['You found the pattern!', 'Kamu jumpa polanya!'],
  rock:['Will the rock float or sink?', 'Batu ini terapung atau tenggelam?'],
  coin:['Will the coin float or sink?', 'Syiling ini terapung atau tenggelam?'],
  leaf:['Will the leaf float or sink?', 'Daun ini terapung atau tenggelam?'],
  boat:['Will the little boat float or sink?', 'Bot kecil ini terapung atau tenggelam?'],
  floats:['It floats! It stays on top.', 'Terapung! Ia di permukaan air.'],
  sinks:['It sinks! Down it goes.', 'Tenggelam! Ia turun ke dasar.'],
  done:['You did it! Let’s try it together at home.', 'Berjaya! Mari cuba bersama di rumah.'],
  again:['What else could we try?', 'Apa lagi yang kita boleh cuba?']
};
const textOf = key => t(...catalog[key]);
const games = [
  {id:'bridge', friend:'bunny', title:['Bunny Bridge','Jambatan Arnab'],
    task:['Lay a blue cloth down for a river. Can you find a book long enough for a toy to cross?', 'Bentangkan kain biru sebagai sungai. Boleh cari buku yang cukup panjang untuk mainan melintas?'],
    guide:['Compare two lengths. Ask “Which one might reach?” Let her test it and point to any gap.', 'Bandingkan panjang papan. Tanya “Yang mana boleh sampai?” Biar dia cuba dan tunjuk ruang yang tinggal.'],
    goals:'P-MATH 8 · P-SCI 5'},
  {id:'pond', friend:'duck',title:['Float or Sink?', 'Terapung atau Tenggelam?'],
    task:['With a grown-up, put a large plastic bowl in a shallow tray of water. What happens when you fill the bowl?', 'Bersama orang dewasa, letakkan mangkuk plastik besar di dalam dulang berisi sedikit air. Apa jadi jika mangkuk diisi air?'],
    guide:['Make a guess together. Watch where the object stops. Ask “What happened?” Every guess lets the experiment run.', 'Buat ramalan bersama. Lihat di mana objek berhenti. Tanya “Apa yang berlaku?” Setiap tekaan boleh diuji.'],
    goals:'P-SCI 4, 5, 6'},
  {id:'garden',friend:'fox',title:['Flower Patterns','Pola Bunga'],
    task:['Take turns making a pattern. Clap, tap your knees, clap, tap your knees. What comes next?', 'Bergilir-gilir membuat pola. Tepuk tangan, tepuk lutut, tepuk tangan, tepuk lutut. Apa seterusnya?'],
    guide:['Point and say the two flowers in order. Pause at the gap so she can point or say what comes next.', 'Tunjuk dan sebut dua bunga mengikut turutan. Berhenti di ruang kosong dan beri dia masa untuk memilih.'],
    goals:'P-MATH 7'},
  ...moreGames.map(g=>({friend:g.id,...g}))
];
const labels = {
  pink:['Pink daisy','Daisi merah jambu'],gold:['Yellow flower','Bunga kuning'],purple:['Purple tulip','Tulip ungu'],
  float:['Float','Terapung'],sink:['Sink','Tenggelam'],rock:['Rock','Batu'],leaf:['Leaf','Daun'],coin:['Coin','Syiling'],boat:['Paper boat','Bot kertas']
};
const glyphs = {
  tiles:'<g stroke="none" fill="currentColor"><rect x="2" y="2" width="9" height="9" rx="2.3"/><rect x="13" y="2" width="9" height="9" rx="2.3"/><rect x="2" y="13" width="9" height="9" rx="2.3"/><rect x="13" y="13" width="9" height="9" rx="2.3"/></g>',
  sound:'<path fill="currentColor" stroke="none" d="M3 8.5Q1.8 8.5 1.8 10v4q0 1.5 1.2 1.5h3.5l5.1 4.1q1.8 1.2 1.8-1V5.4q0-2.2-1.8-1L6.5 8.5Z"/><path d="M16.5 8.4a5.4 5.4 0 0 1 0 7.2M19.5 5.3a9.5 9.5 0 0 1 0 13.4"/>',
  mute:'<path fill="currentColor" stroke="none" d="M3 8.5Q1.8 8.5 1.8 10v4q0 1.5 1.2 1.5h3.5l5.1 4.1q1.8 1.2 1.8-1V5.4q0-2.2-1.8-1L6.5 8.5Z"/><path d="m17 9.5 5 5m0-5-5 5"/>',
  parents:'<circle cx="9" cy="7.5" r="3.6"/><path d="M2 20v-1.4c0-6.1 13.5-6.1 13.5 0V20m-.4-16a3.7 3.7 0 0 1 0 7m3 3c2.5.7 3.9 2 3.9 4.5V20"/>',
  home:'<path stroke-width="1.5" fill="currentColor" d="M2 11.3q-1 .1 0-1L11 2.8q1-.9 2 0l9 7.5q1 1 0 1h-2.2v8a1.5 1.5 0 0 1-1.5 1.5H15v-6q0-1-1-1h-4q-1 0-1 1v6H5.7a1.5 1.5 0 0 1-1.5-1.5v-8Z"/>',
  play:'<path fill="currentColor" stroke="currentColor" d="M7 4.5q0-1.2 1.4-.5l12 7q1.6 1 0 2l-12 7q-1.4.7-1.4-.5Z"/>',
  close:'<path stroke-width="3" d="m5 5 14 14M19 5 5 19"/>',
  next:'<path stroke-width="3.4" d="M4 12h16m-7-7 7 7-7 7"/>',
  replay:'<path d="M3.5 10A8.6 8.6 0 1 1 5 17M3.5 4v6h6"/>',
  heart:'<path fill="currentColor" d="M12 21C8 17 2 13 2 8.5a5 5 0 0 1 10-1 5 5 0 0 1 10 1C22 13 16 17 12 21Z"/>'
};
const icon = id => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${glyphs[id]}</svg>`;
const btn=(action,id,label,style='',words='')=>`<button type="button" class="pill ${style}" data-action="${action}" aria-label="${label}">${icon(id)}${words}</button>`;
const soundButton=()=>btn('sound',settings.sound?'sound':'mute',settings.sound?t('Mute','Senyap'):t('Sound on','Buka bunyi'),'sound');
const homeButton=()=>btn('home','home',t('Back to adventures','Kembali ke pilihan'),'back');
const sprite=(who)=>`<div class="animal ${who}" aria-hidden="true"></div>`;
let current='home', game=null, rounds=[], step=0, tries=0, locked=false, timers=[];
let page=0, onChoice=null;
const picker=$('#picker');
const pages=games.length/3;
function stop(){
  voice.pause();
  synth?.cancel();
  voice.onended=voice.onerror=null;
  $('.speaking')?.classList.remove('speaking');
}
function malayVoice(){
  return synth?.getVoices().find(v=>v.localService && /^ms(-|_|$)/i.test(v.lang));
}
function speak(key=current) {
  stop();
  if(!settings.sound || !key || document.hidden) return;
  const mark=$('[data-action="speak"]');
  mark?.classList.add('speaking');
  const end=()=>mark?.classList.remove('speaking');
  const local=settings.ms && malayVoice();
  if(local) {
    const u=new SpeechSynthesisUtterance(textOf(key));
    u.voice=local; u.lang=local.lang; u.rate=.84; u.onend=u.onerror=end;
    synth.speak(u);
  } else {
    voice.src=asset('voice/'+key+'.mp3');
    voice.onended=voice.onerror=end;
    voice.play().catch(end);
  }
}
const later=(task,ms)=>timers.push(setTimeout(task,ms));
function reset() {
  stop(); timers.forEach(clearTimeout); timers=[];
  tries=0; locked=false; onChoice=null;
}
function prompt(key) {
  current=key;
  $('#question').textContent=textOf(key);
  $('#question').classList.toggle('long-copy',textOf(key).length>41);
  speak();
}
function twinkles(){
  return `<svg class="twinkles" viewBox="0 0 100 102" aria-hidden="true">
    <g fill="#ffcc38" stroke="#fffbea" stroke-width="4.5" stroke-linejoin="round"><path d="M47 4Q52 34 74 37Q52 43 48 69Q41 43 20 39Q42 33 47 4Z"/><path d="M79 57Q82 73 95 77Q82 81 79 97Q75 80 62 77Q76 74 79 57"/><path d="M15 65Q17 74 25 76Q18 78 15 88Q12 79 5 76Q12 74 15 65Z"/></g></svg>`;
}
function bee(){
  return `<svg class="bee" aria-hidden="true" viewBox="0 0 175 110">
  <path d="M4 36c-7 31 38 62 65 43s-8-34-14-8c-7 34 44 46 61-2" stroke="#235557" stroke-width="3" stroke-dasharray="3 9" stroke-linecap="round" fill="none"/>
  <g class="bumble" transform="rotate(-24 133 49)"><g fill="#fcfffd" stroke="#8cd7dd" stroke-width="2"><ellipse cx="123" cy="24" rx="10" ry="18" transform="rotate(-32 123 24)"/><ellipse cx="139" cy="24" rx="10" ry="17" transform="rotate(22 139 24)"/></g>
  <path d="m115 45-14 7 15 5" fill="#6f4424"/><ellipse cx="137" cy="49" rx="28" ry="21" fill="#f9a32b"/><ellipse cx="138" cy="46" rx="26" ry="17" fill="#ffdc52"/>
  <path d="M122 31q-12 15-4 33l8 4q-7-26 6-40M138 28q-13 17-6 42l9-1q-7-23 6-40" fill="#6e4127"/>
  <ellipse cx="155" cy="45" rx="3.4" ry="4.6" fill="#4d3324"/><circle cx="149" cy="53" r="3.8" fill="#f78e58"/><path d="M157 54q3 3 6-1m-10-20 3-9m2 11 8-4" stroke="#573524" stroke-width="2.2" stroke-linecap="round" fill="none"/></g></svg>`;
}
function art(g) {
  if(['bunny','duck','fox','rescue','robot','bakery'].includes(g.friend))
    return '<img class="cover" src="'+photo(g.friend)+'" draggable="false" alt="">';
  return coverArt(g.id,sprite);
}
function allGames(){
  stop();
  picker.innerHTML='<div class="sheet-head"><h2 id="choices-title">'+t('All games','Semua permainan')+'</h2>'+btn('dismiss','close',t('Close','Tutup'))+
    '</div><div class="gallery">'+games.map((g,i)=>'<button data-action="start" class="mini '+g.id+'" data-game="'+i+'">'+art(g)+'<span>'+t(...g.title)+'</span></button>').join('')+'</div>';
  picker.showModal(); picker.scrollTop=0;
}
function changePage(by){
  page=(page+by+pages)%pages;
  home();
  speak('more');
}
function home(announce=false) {
  reset(); game=null; current='home';
  const grown=t('Grown-ups','Ibu bapa');
  app.innerHTML=`<div class="topbar">${soundButton()}${btn('parents','parents',grown,'parents',grown)}</div>
    <section class="selection">
      <div class="logo">${bee()}<h1 lang="en"><span>Little</span> <span>Explorer</span></h1>${twinkles()}</div>
      <p class="subtitle">${textOf('home')}</p>
      <div class="cards" aria-live="polite">
        ${games.slice(page*3,page*3+3).map((g,i)=>`<button class="story ${g.id}" data-action="start" data-game="${page*3+i}">
          ${art(g)}
          <span class="ribbon"><span>${t(...g.title)}</span><i>${icon('play')}</i></span>
        </button>`).join('')}
      </div>
      <nav class="browse" aria-label="${t('Adventures','Pengembaraan')}">
        ${btn('prevPage','next',t('Previous games','Permainan sebelumnya'),'turn prev')}
        ${btn('all','tiles',t('All games','Semua permainan'),'open-all',t('All games','Semua permainan'))}
        ${btn('nextPage','next',t('More games','Lagi permainan'),'turn')}
      </nav>
    </section>`;
  if(announce) speak();
}
function parentGuide() {
  stop();
  family.innerHTML=`<div class="sheet-head"><h2 id="family-title">${t('Play together','Main bersama')}</h2>${btn('close','close',t('Close','Tutup'))}</div>
  <div class="sheet-main">
    <div class="options">
      <div class="langs">${['English','Bahasa Melayu'].map((lang,i)=>`<button data-action="lang" lang="${i?'ms':'en'}" aria-pressed="${Number(settings.ms)===i}" data-id="${i}">${lang}</button>`).join('')}</div>
      <label><input type="checkbox" id="still" ${settings.still?'checked':''}>${t('Less motion','Kurang gerakan')}</label>
    </div>
    ${settings.ms && !malayVoice()?'<p class="note">Suara Bahasa Melayu tidak ditemui pada peranti ini. Arahan suara dimainkan dalam bahasa Inggeris.</p>':''}
    <p>${t('For ages 3–4. Let your child choose, wait for her idea, and try it together. She can point instead of speaking. Tap the speaker beside a question to hear it again.','Untuk umur 3–4 tahun. Beri anak masa memilih dan mencuba bersama. Dia boleh menunjuk atau bercakap. Tekan pembesar suara di sebelah soalan untuk dengar semula.')}</p>
    ${games.map(g=>`<article>${art(g)}<div><h3>${t(...g.title)}</h3><p>${t(...g.guide)}</p><small>${g.goals}</small></div></article>`).join('')}
    <p>${t('Try saying “You noticed the gap and tried a different plank.” Take turns and stop when she wants a break.','Cuba sebut “Kamu nampak ruang itu dan cuba papan lain.” Main bergilir-gilir dan berhenti jika anak mahu berehat.')}</p>
    <small>${t('Inspired by selected Head Start Early Learning Outcomes Framework goals for 36–48 months, including P-ATL 7 and 9. This game does not measure development. Only sound, language and motion preferences are saved on this device.','Berdasarkan beberapa matlamat Head Start Early Learning Outcomes Framework untuk usia 36–48 bulan, termasuk P-ATL 7 dan 9. Permainan ini tidak mengukur perkembangan anak. Hanya tetapan bunyi, bahasa dan gerakan disimpan pada peranti ini.')}</small>
  </div>`;
  if(!family.open) family.showModal();
  $('#still').onchange=e=>{settings.still=e.target.checked;save()};
}
const flip = (a,b)=>Math.random()<.5 ? [a,b] : [b,a];
function start(index) {
  game=games[index]; step=0; page=Math.floor(index/3);
  if(game.play) {
    rounds=Array.from({length:game.count||3},()=>({}));
  } else if(game.id==='bridge') {
    rounds=[{goal:32,options:flip(17,32)},{goal:41,options:flip(26,41)},{goal:26,options:flip(41,26)}];
  } else if(game.id==='pond') {
    const light=flip('boat','leaf'), heavy=flip('rock','coin');
    rounds=[...flip(light[0],heavy[0]), ...flip(light[1],heavy[1])].map(key=>({key,goal:light.includes(key)?'float':'sink'}));
  } else {
    rounds=[['pink','gold',4,3],['purple','gold',5,4],['pink','purple',6,2]].map(([a,b,n,missing])=>{
      const options=flip(a,b), choice=flip(a,b);
      const row=Array.from({length:n},(_,i)=>choice[i%2]);
      return {row,missing,options,goal:row[missing]};
    });
  }
  showRound();
}
function showRound(){
  reset();
  const r=rounds[step];
  app.innerHTML=`<div class="topbar">${homeButton()}${soundButton()}</div>
    <section class="adventure ${game.id}">
      <header class="chapter">${art(game)}<h1>${t(...game.title)}</h1>
        <div class="dots" role="img" aria-label="${step+1} / ${rounds.length}">${rounds.map((_,i)=>`<b class="${i===step?'active':i<step?'filled':''}"></b>`).join('')}</div>
      </header>
      <div class="prompt">${btn('speak','sound',t('Hear the question again','Dengar semula'))}<p id="question" aria-live="polite"></p></div>
      <div class="board"><div class="scene"></div>
      <div class="tray"></div></div>
    </section>`;
  if(game.play) onChoice=game.play(game.id,step,{$,t,opt,prompt,completeRound,later,prop,sprite,icon,stop,speak});
  if(game.id==='bridge') bridge(r);
  if(game.id==='pond') pond(r);
  if(game.id==='garden') garden(r);
}
const opt=(key,label,content)=>`<button data-action="test" class="choice" data-choice="${key}" aria-label="${label}">${content}</button>`;
const ripples=()=>`<svg class="ripples" viewBox="0 0 800 100" preserveAspectRatio="none" aria-hidden="true">
  <path d="M0 15h46m13 0h12m74 18h54m15 0h12m109-18h59m9 0h10m92 20h84m107-23h67m-449 55h59m77-13h36m-74 29h52m9 0h14m-281-6h64m-191-7h36m473-7h54m20 0h15" stroke="#d2fff5" stroke-width="5" stroke-linecap="round" opacity=".7"/></svg>`;
function wood(n) {
  return `<span class="plank" style="--length:${n}"><i></i><i></i></span>`;
}
function bridge(r) {
  $('.scene').style.setProperty('--length',r.goal);
  $('.scene').innerHTML=`<div class="stream">${ripples()}</div>
    <div class="bank left"></div><div class="bank right"></div>
    <div class="target"></div>
    ${step===2?`<div class="marker left">${prop('pink','left')}</div><div class="marker right">${prop('pink','right')}</div>`:''}
    <svg class="carrot" viewBox="0 0 100 100" aria-hidden="true">
      <g fill="#469533" stroke="#30772d" stroke-width="2">
        <path d="M62 46C47 32 46 4 58 5S70 24 62 46Z"/>
        <path d="M60 43Q77 3 94 11Q102 24 60 43Z" fill="#90c634"/>
        <path d="M58 42Q96 29 97 43T58 42Z"/>
      </g>
      <path d="M9 89Q40 16 66 36Q94 66 14 95Q5 98 9 89Z" fill="#f98a15" stroke="#dc6014" stroke-width="3"/>
      <path d="M16 83Q41 29 57 40" stroke="#ffbf38" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="m38 46 7 6m10 21-9-9m-25 7 6 5" stroke="#cf550d" stroke-linecap="round" stroke-width="4"/>
    </svg>
    <div class="test-plank"></div>
    <div class="hopper">${sprite('bunny')}</div>`;
  $('.tray').innerHTML=r.options.map(n=>opt(n,n===Math.min(...r.options)?t('Shorter plank','Papan lebih pendek'):t('Longer plank','Papan lebih panjang'),wood(n))).join('');
  prompt(step===2?'fit':'bridge');
}
function pond(r) {
  $('.scene').innerHTML=`<div class="water">${ripples()}<div class="sand"></div>
    ${[7,15,26,64,73,86,91].map((x,i)=>`<i class="bubble" style="left:${x}%;bottom:${(i*37)%76}%;--r:${7+i%3*5}px"></i>`).join('')}
    </div>
    ${sprite('duck')}<div class="specimen ${r.key}" role="img" aria-label="${t(...labels[r.key])}">${prop(r.key,'experiment')}</div>
    <div class="surface"></div><div class="guess"></div>`;
  $('.tray').innerHTML=['float','sink'].map(key=>opt(key,t(...labels[key]),`<span>${prop(key,key)}</span>${t(...labels[key])}`)).join('');
  prompt(r.key);
}
function flower(key,i) {
  return `<div class="plant" style="--index:${i}"><i class="stem"></i><div class="petals">${key?prop(key,'plant'+i):'<b>?</b>'}</div></div>`;
}
function garden(r){
  $('.scene').innerHTML=`${sprite('fox')}<div class="bed" role="img" aria-label="${r.row.map((k,i)=>i===r.missing?t('missing','kosong'):t(...labels[k])).join(', ')}">${r.row.map((k,i)=>flower(i===r.missing?null:k,i)).join('')}</div>`;
  $('.tray').innerHTML=r.options.map(key=>opt(key,t(...labels[key]),prop(key,'choice'+key))).join('');
  prompt(step===2?'match':'pattern');
}
function test(button) {
  if(locked) return;
  if(onChoice) return onChoice(button);
  const r=rounds[step], value=button.dataset.choice, scene=$('.scene');
  tries++;
  for(const el of $('.tray').children) el.classList.toggle('chosen',el===button);
  const success=String(r.goal)===value;
  if(game.id==='pond') {
    locked=true;
    $('.guess').innerHTML=`${prop(value,'prediction')}<span>${t('My guess','Tekaan saya')}</span>`;
    scene.classList.add('dropping',r.goal);
    stop();
    later(()=>completeRound(r.goal+'s'),document.body.classList.contains('still')?50:1170);
    return;
  }
  if(game.id==='bridge') {
    $('.test-plank').innerHTML=wood(Number(value));
    if(success){scene.classList.add('crossing'); completeRound('long')}
    else prompt(Number(value)<r.goal?'short':'over');
  } else if(game.id==='garden') {
    const slot=$('.bed').children[r.missing];
    if(success){
      slot.outerHTML=flower(value,r.missing);
      $('.bed').setAttribute('aria-label',r.row.map(k=>t(...labels[k])).join(', '));
      scene.classList.add('blooming'); completeRound('bloom');
    } else {
      const preview=$('.petals',slot);
      preview.innerHTML=prop(value,'preview');
      preview.classList.add('preview');
      later(()=>{
        if(slot.isConnected){preview.innerHTML='<b>?</b>';preview.classList.remove('preview')}
      },900);
      scene.classList.remove('guiding');
      void scene.offsetWidth;
      scene.classList.add('guiding');
      prompt('hint');
    }
  }
  if(!success && tries>=2) $(`[data-choice="${r.goal}"]`).classList.add('suggest');
}
function completeRound(key){
  locked=true;
  prompt(key);
  $('.dots .active').classList.add('filled');
  $('.scene').insertAdjacentHTML('beforeend',`<div class="shine" aria-hidden="true">${twinkles()}</div>`);
  const last=step===rounds.length-1;
  const next=last?t('Finish','Selesai'):t('Next','Seterusnya');
  $('.tray').innerHTML=btn('replay','replay',t('Try this again','Cuba semula'),'repeat')+btn('next','next',next,'next',next);
  // A rapid second tap on a choice should not skip the discovery.
  const controls=Array.from($('.tray').children);
  controls.forEach(b=>b.disabled=true);
  later(()=>controls.forEach(b=>b.disabled=false), game.id==='bridge'&&!document.body.classList.contains('still')?1680:550);
}
function finish(){
  reset(); current='done';
  app.innerHTML=`<div class="topbar">${homeButton()}${soundButton()}</div>
  <section class="finish ${game.id}">
  <div class="portrait">${game.play ? art(game) : sprite(game.friend)}${twinkles()}</div>
  <div class="ending">
    <h1>${t('You did it!','Berjaya!')}</h1>
    <h2>${t('Try it together','Cuba bersama')}</h2>
    <p>${t(...game.task)}</p>
    <div>${btn('restart','replay',t('Play again','Main lagi'),'repeat')}${btn('home','home',t('Adventures','Pilihan'),'next',t('Adventures','Pilihan'))}</div>
  </div></section>`;
  speak();
}
function handle(e){
  const b=e.target.closest('button[data-action]');
  if(!b) return;
  const action=b.dataset.action;
  if(action==='home') home(true);
  if(action==='start'){
    if(picker.open) picker.close();
    start(Number(b.dataset.game));
  }
  if(action==='nextPage'||action==='prevPage'){
    changePage(action==='nextPage'?1:-1);
    if(!e.detail) $('[data-action="'+action+'"]').focus({preventScroll:true});
  }
  if(action==='all') allGames();
  if(action==='dismiss') picker.close();
  if(action==='parents') parentGuide();
  if(action==='close') family.close();
  if(action==='lang'){
    settings.ms=b.dataset.id==='1';
    save(); home(); parentGuide();
    $(`[data-id="${b.dataset.id}"]`,family).focus();
  }
  if(action==='sound'){
    settings.sound=!settings.sound;save();b.outerHTML=soundButton();
    speak();
  }
  if(action==='speak'){
    if(!settings.sound){settings.sound=true;save();$('.sound').outerHTML=soundButton()}
    speak();
  }
  if(action==='test') test(b);
  if(action==='replay') showRound();
  if(action==='restart') start(games.indexOf(game));
  if(action==='next') {step++;step<rounds.length?showRound():finish()}
  if(['start','home','next','restart','replay'].includes(action)) scrollTo(0,0);
}
picker.addEventListener('click',handle);
let finger=null;
app.addEventListener('touchstart',e=>{
  finger=!game && e.touches.length===1 && e.target.closest('.cards') ? e.touches[0] : null;
},{passive:true});
app.addEventListener('touchend',e=>{
  if(!finger || game || e.touches.length) return;
  const dx=e.changedTouches[0].clientX-finger.clientX, dy=e.changedTouches[0].clientY-finger.clientY;
  finger=null;
  if(Math.abs(dx)>54 && Math.abs(dx)>Math.abs(dy)*1.5){
    if(e.cancelable)e.preventDefault();
    changePage(dx<0?1:-1);
  }
},{passive:false});
document.addEventListener('keydown',e=>{
  if(!game && !family.open && !picker.open && !e.altKey && !e.metaKey && !e.ctrlKey && ['ArrowLeft','ArrowRight'].includes(e.key)){
    e.preventDefault(); changePage(e.key==='ArrowRight'?1:-1);
  }
});
app.addEventListener('click',handle);
family.addEventListener('click',handle);
family.addEventListener('close',()=>{$('.parents')?.focus({preventScroll:true})});
document.addEventListener('visibilitychange',()=>{if(document.hidden) stop()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!family.open&&game) home()});
home();
if(!window.gameFiles && 'serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
  navigator.serviceWorker.register('./sw.js').catch(()=>{});
}
})();
