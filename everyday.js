/* Little props for the picture menu and experiments. Each drawing uses a 100-unit square. */
function drawToy(kind) {
  const drawings={
    apple:`<path fill="#774228" d="M45 33Q51 18 42 8L50 4Q57 16 52 36Z"/>
      <path fill="#498734" d="M52 26Q52 2 84 6Q79 28 52 26Z"/><path fill="#92ce40" d="M52 25Q54 3 85 6Z"/>
      <path fill="#f64240" stroke="#af3127" stroke-width="3" d="M50 30C10 9 0 53 19 81C32 101 43 90 50 92C62 90 68 100 82 79C103 43 81 13 50 30Z"/>
      <path fill="#c7223f" d="M13 59Q36 109 74 73Q89 58 87 42Q92 63 79 82Q72 95 52 90Q26 99 13 59Z"/>
      <path d="M21 50Q22 37 34 35" stroke="#ffddbe" stroke-width="8" fill="none"/>`,
    heart:`<path fill="#fd4c68" stroke="#bf2f52" stroke-width="4" d="M50 91C-44 32 36-16 50 26C71-15 144 32 50 91Z"/>
      <path d="M17 39Q16 24 31 24" stroke="#ffc6bc" stroke-width="7" fill="none"/>`,
    star:`<path d="M45 10Q50 0 56 10L68 33 92 37Q98 40 92 47L75 63 79 88Q79 96 71 92L50 81 29 92Q19 96 20 87L24 63 8 47Q0 40 10 36L33 33Z" fill="#ffcb29" stroke="#ec8826" stroke-width="4"/><path d="M19 43 39 39 49 20" fill="none" stroke="#ffface" stroke-width="6"/>`,
    berry:`<path d="M50 94C34 94 6 48 14 31Q25 10 49 18Q85 11 88 38C90 54 66 94 50 94" fill="#f93947" stroke="#aa2733" stroke-width="3"/>
      <path d="M14 37Q30 94 68 70Q50 112 28 71Q15 54 14 37" fill="#c31f38"/>
      <path fill="#599e32" stroke="#307a3e" stroke-width="2" d="M50 15L37 6 38 16 19 12 34 24 27 32 46 28 50 39 59 27 77 31 66 21 81 11 57 16 56 4Z"/>
      <path d="M25 44l1 3m10 12 2 3m0-21 1 3m15 9v4m15-16v3m-18 27v3m18-14-2 3" stroke="#ffda7b" stroke-width="4"/>`,
    seed:`<path d="M16 69Q12 19 83 12Q103 73 54 88Q17 95 16 69Z" fill="#b87232" stroke="#744024" stroke-width="4"/>
      <path d="M26 51Q35 29 67 23" stroke="#ffd893" stroke-width="7" fill="none"/>
      <path d="M27 81Q73 66 78 25Q95 83 41 87Z" fill="#904f2b"/>`,
    water:`<path d="M48 7Q9 56 20 75C32 103 81 101 82 66Q81 46 52 7Z" fill="#29b9e7" stroke="#0875b5" stroke-width="4"/>
      <path d="M30 58 42 36" stroke="#c8f9ff" stroke-width="8"/><path fill="#128bdc" d="M28 74Q72 95 76 57C87 95 37 97 28 74"/>`,
    sun:`<g stroke="#ffab14" stroke-width="7">${Array.from({length:10},(_,i)=>`<path transform="rotate(${i*36} 50 50)" d="M50 5V14"/>`).join('')}</g>
      <circle cx="50" cy="50" r="27" fill="#ffe253" stroke="#ffaf10" stroke-width="4"/><path d="M35 43Q39 33 49 33" stroke="#fffbc0" stroke-width="5" fill="none"/>`,
    magnet:`<path d="M92 22H41a28 28 0 1 0 0 56H92" fill="none" stroke="#a02133" stroke-width="24" stroke-linecap="butt"/>
      <path d="M91 21H41a28 28 0 1 0 0 56H91" fill="none" stroke="#ff4149" stroke-width="18" stroke-linecap="butt"/>
      <path d="M64 16H41Q24 15 15 32" stroke="#ffad99" stroke-width="4" fill="none"/>
      <path fill="#eaf4fe" stroke="#446789" stroke-width="3" d="M72 11H94V33H72ZM72 67H94V89H72Z"/><path fill="#9bbad4" d="M74 24H92V31H74ZM74 80H92V87H74Z"/>`,
    clip:`<g transform="rotate(34 50 50)" fill="none"><path d="M72 34V67A22 22 0 0 1 28 67V25A15 15 0 0 1 58 25V65A7 7 0 0 1 44 65V29" stroke="#355675" stroke-width="12"/><path d="M72 34V67A22 22 0 0 1 28 67V25A15 15 0 0 1 58 25V65A7 7 0 0 1 44 65V29" stroke="#e2effb" stroke-width="6"/></g>`,
    bolt:`<g transform="rotate(32 50 50)" stroke="#456882" stroke-width="3" fill="#afc6d7">
    <path d="M39 30H61V85L56 92H44L39 85Z"/><path d="M20 15 30 8H70L80 15V34H20Z" fill="#d8ebf7"/><path d="M36 12V33M64 12V33" stroke-width="5"/>
    <path d="M36 48 64 41M36 59 64 52M36 70 64 63M36 81 64 74" stroke-width="6"/></g>`,
    block:`<g stroke="#995626" stroke-width="3"><path fill="#d28743" d="M13 29 48 13 88 29V76L53 92 13 74Z"/><path fill="#ffdb97" d="M13 29 48 13 88 29 53 46Z"/><path d="M53 46 13 29V74L53 92Z" fill="#efac58"/><path d="M22 49 44 58M22 58 44 67M63 71 80 63" opacity=".56"/></g>`,
    house:`<path fill="#975439" d="M66 12H81V46H66Z"/>
      <path d="M12 45 50 15 88 45V88H12Z" fill="#ffda83" stroke="#a55d2b" stroke-width="3"/>
      <path d="M5 42 50 5 95 42 88 52 50 22 12 52Z" fill="#f05d3c" stroke="#a13921" stroke-width="3"/>
      <rect x="54" y="54" width="22" height="34" rx="3" fill="#218778"/><circle cx="70" cy="73" r="2" fill="#fff7ba"/>
      <rect x="22" y="50" width="22" height="22" fill="#56bde9" stroke="#fffbe3" stroke-width="4"/><path d="M33 50V72M22 61H44" stroke="#fff9df" stroke-width="3"/>`
  };
  return `<svg viewBox="0 0 100 100" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${drawings[kind]}</svg>`;
}
function coverArt(id,sprite) {
  const [friend,item]=({market:['duck','apple'],feelings:['bunny','heart'],grow:['fox','sun'],magnet:['duck','magnet'],space:['bunny','star'],house:['fox','house']})[id];
  return `<span aria-hidden="true" class="cover composed ${id}-art"><i class="accent"></i>${sprite(friend)}<i class="prop">${drawToy(item)}</i></span>`;
}
function everyday(gameId,step,api){
  const {$,t,opt,prompt,completeRound,later,prop,sprite,icon,stop,speak}=api;
  const scene=$('.scene'), tray=$('.tray');
  const still=document.body.classList.contains('still');
  let busy=false,tries=0;
  function highlight(btn){
    for (const el of tray.children) el.classList.toggle('chosen',el===btn);
  }
  function attempt(goal,success,retry,win){
    return button=>{
      if(busy)return;
      highlight(button);
      if(button.dataset.choice===String(goal)) {
        busy=true; success(); completeRound(win);
      }else{
        prompt(retry);
        if(++tries>=2) $(`[data-choice="${goal}"]`,tray).classList.add('suggest');
        scene.classList.remove('notice'); void scene.offsetWidth; scene.classList.add('notice');
      }
    };
  }
  const berries=n=>`<span class="berries">${drawToy('berry').repeat(n)}</span>`;
  if(gameId==='bakery'){
    const count=step+1;
    const options=[[2,1],[2,3],[1,3]][step];
    scene.innerHTML=`<div class="shelf"></div><div class="bake-table"></div>
      <div class="recipe" role="img" aria-label="${t('Recipe, strawberries','Resipi, strawberi')} ${count}"><span class="pin"></span>${berries(count)}<span class="rule"></span></div>
      <div class="cupcake"><svg viewBox="0 0 240 230" aria-hidden="true">
      <ellipse cx="120" cy="211" rx="110" ry="15" fill="#ac5633" opacity=".28"/>
      <ellipse cx="120" cy="204" rx="113" ry="18" fill="#55bdb8" stroke="#188d8b" stroke-width="4"/>
      <ellipse cx="120" cy="198" rx="114" ry="16" fill="#fdf8dc" stroke="#91ded1" stroke-width="4"/>
      <path d="M32 108 52 186Q120 211 188 186L208 108" fill="#ed9153" stroke="#bd542d" stroke-width="5"/>
      <path d="M44 145Q120 162 196 145" stroke="#ffe7b0" stroke-width="16" fill="none"/>
      <path d="M29 125Q2 130 18 98Q26 77 53 72Q40 49 79 49Q70 25 124 31Q175 27 168 48Q207 43 194 73Q233 85 224 112Q215 139 197 128Q173 158 149 131Q132 154 111 134Q84 166 60 131Q41 149 29 125" fill="#fff1db" stroke="#e69476" stroke-width="5"/>
      <path d="M60 73Q105 86 174 71M90 50Q121 57 149 49M41 102Q125 118 198 99" stroke="#ffceb7" stroke-width="8" fill="none"/>
      <path d="M32 115Q93 131 200 112" stroke="white" stroke-width="7" fill="none"/>
      </svg><div class="toppings">${berries(count)}</div></div>`;
    tray.innerHTML=options.map(n=>opt(n,t(`${n} ${n===1?'strawberry':'strawberries'}`,`${n} strawberi`),berries(n))).join('');
    prompt('bakePick');
    return attempt(count,()=>scene.classList.add('served'),'bakeTry','bakeWin');
  }
  if(gameId==='market'){
    const guests=['bunny','duck','fox'].slice(0,step+1);
    const names={bunny:['Bunny','Arnab'],duck:['Duck','Itik'],fox:['Fox','Musang']};
    scene.innerHTML=`<div class="awning"></div><div class="counter"></div><div class="guests">${guests.map(k=>`<div>${sprite(k)}<div class="dish"></div></div>`).join('')}</div>`;
    tray.innerHTML=guests.map((k,i)=>opt(i,t('Give an apple to ','Berikan epal kepada ')+t(...names[k]),drawToy('apple'))).join('');
    let served=0;
    prompt('marketPick');
    return button=>{
      if(busy)return;
      const plate=scene.querySelectorAll('.dish')[Number(button.dataset.choice)];
      if(plate.childElementCount) {
        prompt('marketTry'); $('.choice:not(.given)',tray)?.classList.add('suggest'); return;
      }
      plate.innerHTML=drawToy('apple');
      button.classList.remove('suggest');
      button.classList.add('given');button.setAttribute('aria-pressed','true');
      button.innerHTML=icon('heart');
      served++;
      if(served===guests.length) {
        busy=true;
        prompt(['one','two','three'][served-1]);
        later(()=>completeRound('marketWin'),1250);
      }else{
        prompt('marketMore');
      }
    };
  }
  if(gameId==='grow'){
    const goal=['seed','water','sun'][step];
    const options=[['block','seed'],['water','rock'],['rock','sun']][step];
    const labels={seed:['Seed','Biji benih'],water:['Water','Air'],sun:['Sunlight','Cahaya matahari'],rock:['Rock','Batu'],block:['Wooden block','Blok kayu']};
    scene.innerHTML=`<div class="pot-stage phase${step}">
      <div class="soil-pot"><svg viewBox="0 0 200 112" aria-hidden="true">
      <path d="M19 25H180L161 101Q100 118 40 101Z" fill="#e78247" stroke="#a44622" stroke-width="4"/>
      <path d="M21 35H180L176 50Q95 60 23 48" fill="#be572d"/>
      <rect x="6" y="17" width="188" height="24" rx="10" fill="#ffaf67" stroke="#b95830" stroke-width="4"/>
      <ellipse cx="100" cy="16" rx="91" ry="13" fill="#94512e" stroke="#ffb469" stroke-width="7"/>
      <path d="M55 59Q100 71 146 59M58 83Q100 94 143 83" fill="none" stroke="#ffcf94" stroke-width="6" stroke-linecap="round"/>
      </svg></div>
      <div class="seedling">${drawToy('seed')}</div>
      <div class="growth"><div class="stalk"></div><div class="bud">${prop('pink','now')}</div></div>
      <div class="drops">${drawToy('water').repeat(3)}</div>
      <div class="sunny">${drawToy('sun')}</div></div>`;
    tray.innerHTML=options.map(k=>opt(k,t(...labels[k]),k==='rock'?prop(k,'stone'):drawToy(k))).join('');
    prompt(goal);
    return attempt(goal,()=>scene.classList.add('grew'),'growTry',['planted','sprout','flowered'][step]);
  }
  if(gameId==='magnet'){
    const [kind,moves,en,ms]=[
      ['clip',true,'Steel paper clip','Klip kertas keluli'],['block',false,'Wooden block','Blok kayu'],
      ['leaf',false,'Leaf','Daun'],['bolt',true,'Steel bolt','Bolt keluli']
    ][step];
    function diagram(pull) {
      return `<span class="lab-icon ${pull?'pull':'stay'}">${drawToy('magnet')}${pull?icon('next'):''}<i></i></span>`;
    }
    const answer=k=>k==='pull'?t('Pulls','Ditarik'):t('Stays','Kekal');
    scene.innerHTML=`<div class="rail"></div><div class="lab-horse">${drawToy('magnet')}</div>
      <div class="sample">${kind==='leaf'?prop('leaf','sample'):drawToy(kind)}</div>
      <span class="sample-name">${t(en,ms)}</span><span class="hypothesis"></span>`;
    tray.innerHTML=['pull','still'].map(k=>opt(k,answer(k),diagram(k==='pull')+answer(k))).join('');
    prompt('magnet');
    return button=>{
      if(busy)return;
      busy=true; stop();highlight(button);
      $('.hypothesis').innerHTML=t('My guess','Tekaan saya')+' · '+answer(button.dataset.choice);
      scene.classList.add('testing');
      if(moves)scene.classList.add('moved');
      later(()=>completeRound(moves?'sticks':'stays'),still?140:1230);
    };
  }
}
