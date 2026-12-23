/* Kindness stories. The same expressions are used on the bear and the choices. */
function care(gameId, roundIndex, api) {
  'use strict';
  const {$, t, opt, prompt, completeRound} = api;
  const rescue=gameId==='rescue';
  const scene=$('.scene'), tray=$('.tray');
  const name={
    blanket:['Blanket','Selimut'],water:['Bowl of water','Mangkuk berisi air'],umbrella:['Umbrella','Payung'],
    happy:['Happy','Gembira'],sad:['Sad','Sedih'],wow:['Surprised','Terkejut']
  };
  const goals=rescue?['blanket','water','umbrella']:['happy','sad','wow'];
  const choices=rescue?[['water','blanket'],['water','umbrella'],['blanket','umbrella']]:
    [['happy','sad'],['wow','sad'],['wow','happy']];
  const goal=goals[roundIndex];
  const question=rescue?['cold','thirst','rain'][roundIndex]:'feelPick';
  const win=rescue?'rescueWin':['feelHappy','feelSad','feelWow'][roundIndex];
  const friend=rescue?['cat','puppy','rabbit'][roundIndex]:'bear';
  const labels=rescue?[
    ['A kitten shivering in the cold','Anak kucing menggigil kesejukan'],
    ['A thirsty puppy','Anak anjing dahaga'],
    ['A rabbit in the rain','Arnab dalam hujan']
  ]:[
    ['Bear smiles while playing with a ball','Beruang tersenyum ketika bermain bola'],
    ['Bear cries over dropped ice cream','Beruang menangis kerana aiskrim terjatuh'],
    ['Bear opens wide eyes at a present','Beruang membuka mata luas melihat hadiah']
  ];
  const svg=(view,art,label)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view}" width="100%" height="100%" stroke-linejoin="round" stroke-linecap="round" ${label?'role="img" aria-label="'+label+'"':'aria-hidden="true"'}>${art}</svg>`;
  const grad=(id,a,b)=>`<linearGradient id="ca-${id}" x2="0" y2="1"><stop stop-color="#${a}"/><stop offset="1" stop-color="#${b}"/></linearGradient>`;
  const mirror=part=>part+'<g transform="scale(-1 1)">'+part+'</g>';
  const ink='#52302c';
  const drop='<path d="M0-15Q-18 7-6 13Q0 17 6 13Q18 7 0-15Z" fill="#66dbfc" stroke="#327bbd" stroke-width="2"/><path d="M-4 9Q-8 5-4 1" fill="none" stroke="#dbffff" stroke-width="3"/>';
  const heart='<path d="M0 14Q-33-6-16-15Q-6-19 0-9Q7-20 17-14Q32-5 0 14Z" fill="#ff5872" stroke="#fff8dd" stroke-width="3"/>';
  const gifts={
    blanket:`<rect x="-51" y="-42" width="102" height="79" rx="12" fill="#da365b" stroke="#a63353" stroke-width="4"/>
      <path d="M-34 36V47M-16 36V48M2 36V48M20 36V48M38 34V45" stroke="#c92e51" stroke-width="8"/>
      <rect x="-51" y="-42" width="102" height="64" rx="12" fill="#ff827f" stroke="#b53352" stroke-width="4"/>
      <path d="M-33-38V19M33-38V19M-46-26H47M-47 6H47" stroke="#ffefc9" stroke-width="6"/>
      <path d="M-44-35 44 15M-44 15 44-35" stroke="#df3b57" stroke-width="3" opacity=".56"/>
      <g transform="translate(0 -7) scale(1.07)">${heart}</g>`,
    water:`<path d="M-54-6Q-48 39-31 40Q0 49 31 40Q48 39 54-6" fill="#2ebbc2" stroke="#176978" stroke-width="4"/>
      <path d="M-42 18Q-38 31-26 32" stroke="#80ffed" stroke-width="5" fill="none"/>
      <ellipse cy="-6" rx="55" ry="17" fill="#dcffff" stroke="#176978" stroke-width="4"/>
      <ellipse cy="-5" rx="46" ry="10" fill="#429fed"/>
      <path d="M-32-6Q-29-9-17-8M16-2 29-3" stroke="#c5fbff" stroke-width="4"/>
      <g transform="translate(3 -32) scale(1.23)">${drop}</g>`,
    umbrella:`<path d="M0-54V34Q0 52 15 50Q27 48 26 35" fill="none" stroke="#864734" stroke-width="8"/>
      <path d="M0 31V36Q0 52 15 50Q27 48 26 35" fill="none" stroke="#ffab37" stroke-width="7"/>
      <path d="M-55-2C-50-62 50-62 55-2Q43-13 30-2Q14-13 0-2Q-14-13-30-2Q-44-13-55-2Z" fill="#f85a66" stroke="#a3324c" stroke-width="3.5"/>
      <path d="M-30-4Q-27-41 0-46Q27-41 30-4Q14-15 0-4Q-14-15-30-4" fill="#ffcf47"/>
      <path d="M-43-19Q-40-28-31-33" stroke="#ffbbb2" stroke-width="5" fill="none"/>
      <circle cy="-50" r="4" fill="#e39534"/>`
  };
  function animal(kind,face,id,body) {
    const cat=kind==='cat', dog=kind==='puppy', rabbit=kind==='rabbit', bear=kind==='bear';
    const [light,dark,edge]={
      bear:['ffcd83','d98745','#924924'],cat:['ffd994','f99842','#ac5429'],
      puppy:['ffdfa2','eda553','#a35326'],rabbit:['ffffff','ffedda','#af826d']
    }[kind];
    const fur='url(#ca-'+id+')';
    const ears=mirror(cat?
      '<path d="M-70-13Q-85-95-68-90Q-51-90-20-51" fill="'+fur+'" stroke="'+edge+'" stroke-width="4"/><path d="M-66-38Q-72-80-64-74L-38-50" fill="#ff967c"/>':
      dog?'<path d="M-43-48Q-78-78-91-21Q-108 35-77 38Q-52 43-43-48Z" fill="#a85a30" stroke="#7f4629" stroke-width="4"/><path d="M-84-2Q-78-43-64-44" fill="none" stroke="#cf7946" stroke-width="8"/>':
      rabbit?'<g transform="translate(-40 -84) rotate(-13)"><ellipse rx="24" ry="68" fill="'+fur+'" stroke="'+edge+'" stroke-width="4"/><ellipse rx="13" ry="53" fill="#ffb2af"/></g>':
      '<circle cx="-57" cy="-53" r="29" fill="'+fur+'" stroke="'+edge+'" stroke-width="4"/><circle cx="-57" cy="-53" r="17" fill="#a45528"/><circle cx="-56" cy="-49" r="12" fill="#fb976d"/>');
    const eyes=mirror(face==='happy'?
      '<path d="M-46 1Q-32-21-20 1" stroke="'+ink+'" stroke-width="8" fill="none"/>':
      `${face==='wow'?'<ellipse cx="-33" cy="-4" rx="20" ry="24" fill="#fffced"/><path d="M-47-32Q-38-43-26-36" fill="none" stroke="'+ink+'" stroke-width="5"/>':''}
      <ellipse cx="-32" cy="-3" rx="${face==='wow'?11:9}" ry="${face==='wow'?15:12}" fill="${ink}"/>
      <circle cx="-35" cy="-8" r="3.5" fill="#fff"/>
      ${face==='sad'||face==='need'?'<path d="M-46-22Q-33-21-24-31" stroke="'+ink+'" stroke-width="5" fill="none"/>':''}
      ${face==='sad'?'<g transform="translate(-37 23) scale(.84)">'+drop+'</g>':''}`);
    const mouth=face==='happy'?
      '<path d="M-19 26Q0 32 19 26Q16 50 0 50Q-16 50-19 26Z" fill="'+ink+'"/><path d="M-13 41Q0 31 13 41Q0 55-13 41" fill="#fa7a85"/>':
      face==='wow'?'<ellipse cy="37" rx="12" ry="16" fill="'+ink+'"/><ellipse cy="45" rx="7" ry="4" fill="#f98a8f"/>':
      dog?'<path d="M-19 27Q0 34 19 27Q0 60-19 27" fill="'+ink+'"/><path d="M-9 34Q-10 66 4 63Q14 62 10 34" fill="#f97982" stroke="#bc474d" stroke-width="2"/>':
      '<path d="M-15 41Q0 24 15 41" stroke="'+ink+'" stroke-width="6" fill="none"/>';
    const tummy=body?`<g stroke="${edge}" stroke-width="4">
      <ellipse cy="82" rx="57" ry="61" fill="${fur}"/><ellipse cy="95" rx="37" ry="43" fill="#fff5d9" stroke="none"/>
      ${mirror('<ellipse cx="-41" cy="126" rx="27" ry="22" fill="'+fur+'"/><ellipse cx="-41" cy="126" rx="14" ry="11" fill="#ffbc9e" stroke="none"/><ellipse cx="-48" cy="79" rx="17" ry="28" transform="rotate(-21 -48 79)" fill="'+fur+'"/>')}
      ${bear?'<path d="M-51 56Q-43 78 8 75L34 102 49 95 26 73Q48 70 51 55Z" fill="#2dbdb8" stroke="#128584"/>':''}
      </g>`:'';
    return `<defs>${grad(id,light,dark)}</defs>${tummy}${ears}
      <path d="M-77 4C-77-46-43-69 0-69S77-46 77 4Q77 69 0 69T-77 4Z" fill="${fur}" stroke="${edge}" stroke-width="4"/>
      ${cat?'<path d="M-22-64-14-45M0-66V-38M22-64 14-45" stroke="#dc7228" stroke-width="9"/>':''}
      ${dog?'<ellipse cx="-35" cy="-4" rx="26" ry="34" fill="#d88443"/>':''}
      ${mirror('<ellipse cx="-51" cy="21" rx="14" ry="8" fill="#ff8b83" opacity=".78"/>')}
      <ellipse cy="28" rx="33" ry="30" fill="#fff3d7"/>
      ${cat?mirror('<path d="M-51 22-86 16M-52 29-87 36" stroke="#7d3d2d" stroke-width="3"/>'):''}
      ${eyes}<path d="M-13 10Q-13 4 0 4T13 10Q0 28-13 10Z" fill="${rabbit?'#e47583':ink}"/>
      <path d="M-8 9-3 8" stroke="#fff9e5" stroke-width="3" opacity=".7"/>${mouth}`;
  }

  const stories=[
    `<ellipse cx="96" cy="269" rx="47" ry="9" fill="#6b541b" opacity=".24"/><g class="ca-ball">
      <circle cx="96" cy="214" r="51" fill="#ffcc4d" stroke="#c87824" stroke-width="4"/>
      <path d="M64 176Q96 142 141 193Q113 171 91 200" fill="#11bebe"/>
      <path d="M45 214Q51 185 80 188L95 204Q60 207 65 254Q46 240 45 214" fill="#f55063"/>
      <path d="M91 200Q145 181 147 224Q144 240 130 251Q135 206 91 200" fill="#fc6768"/>
      <path d="M90 200Q121 227 103 265Q83 265 74 260Q101 241 90 200" fill="#1ebbbb"/>
      <circle cx="88" cy="197" r="12" fill="#fff9de"/><path d="M55 207Q59 197 69 190" stroke="#fff" stroke-width="6" fill="none"/></g>`,
    `<path d="M52 261Q34 249 64 239Q77 187 121 224Q157 221 140 249Q171 271 125 272Q72 283 52 261" fill="#ff99ac" stroke="#cc4e7b" stroke-width="4"/>
      <path d="M61 215 136 130 114 231Z" fill="#ffc86a" stroke="#a85a26" stroke-width="5"/>
      <path d="M82 199 111 209M95 187 115 192M101 162 123 171M96 213 114 164M105 218 119 190" fill="none" stroke="#cf8135" stroke-width="4"/>
      <path d="M55 237C44 193 85 198 97 214Q144 211 123 245" fill="#ffb3ca" stroke="#cf6287" stroke-width="4"/>
      <path d="M63 228Q64 215 76 216M80 257H98" stroke="#ffe0df" stroke-width="7" fill="none"/>`,
    `<g stroke="#724199" stroke-width="4"><rect x="48" y="191" rx="9" width="96" height="71" fill="#ae7ddb"/>
      <rect x="41" y="175" rx="7" width="110" height="26" fill="#d19df9"/></g>
      <g fill="#ffcd4c" stroke="#df7929" stroke-width="4"><path d="M97 173Q46 174 60 146Q76 124 97 173Q122 126 135 149Q145 175 97 173Z"/>
      <rect x="85" y="166" rx="6" width="22" height="97"/></g>
      <path d="M64 221h2M121 235h2M132 218h2" stroke="#edd8ff" stroke-width="7"/>`
  ];
  function weather() {
    if(goal==='water') return `<g transform="translate(107 60)">
      ${Array.from({length:8},(_,i)=>'<path transform="rotate('+45*i+')" d="M0-34V-45" stroke="#ffab22" stroke-width="7"/>').join('')}
      <circle r="27" fill="#ffe45c" stroke="#ffa923" stroke-width="5"/></g>
      <g class="ca-thirst" transform="translate(-134 49) scale(1.65)">${drop}</g>`;
    return Array.from({length:22},(_,i)=>{
      const x=(i*83)%338-169, y=(i*133)%299;
      return `<g class="${goal==='umbrella'&&Math.abs(x)<131&&y>89?'ca-sheltered':'ca-open'}" transform="translate(${x} ${y})"><g class="ca-weather" style="animation-delay:-${(i%8)*.17}s">
        ${goal==='umbrella'?'<path d="M0 0-9 19" stroke="#e2fcff" stroke-width="5"/><path d="M2 2-7 21" stroke="#65b4e3" stroke-width="2.5"/>':
        '<path d="M0-8V8M-7-4 7 4M-7 4 7-4" stroke="#fff" stroke-width="4"/>'}</g></g>`;
    }).join('');
  }
  const character=face=>animal(friend,face,'friend',true);
  const pose=rescue?['translate(0 131)','translate(-28 128)','translate(0 167) scale(.78)'][roundIndex]:'translate(-41 134) scale(.92)';
  scene.classList.add('ca-'+goal);
  scene.innerHTML=svg('-170 0 340 310',`
    ${rescue?weather():''}
    <ellipse cx="${rescue?0:-35}" cy="275" rx="96" ry="14" opacity=".29" fill="#5e5122"/>
    <g class="ca-behind"></g>
    <g transform="${pose}"><g class="ca-buddy">${character(rescue?'need':goal)}</g></g>
    ${rescue?'':stories[roundIndex]}
    <g class="ca-help"></g>`,t(...labels[roundIndex]));
  tray.innerHTML=choices[roundIndex].map(k=>opt(k,t(...name[k]),rescue?
    svg('-65 -60 130 120',gifts[k]):
    svg('-95 -91 190 168',animal('bear',k,'face-'+k,false)))).join('');
  prompt(question);
  let tries=0;
  return button=>{
    for(const el of tray.children) el.classList.toggle('chosen',el===button);
    if(button.dataset.choice!==goal) {
      scene.classList.remove('ca-notice');
      void scene.getBoundingClientRect();
      scene.classList.add('ca-notice');
      if(++tries>=2) $('[data-choice="'+goal+'"]',tray).classList.add('suggest');
      prompt(rescue?'rescueTry':'feelTry');
      return;
    }
    scene.classList.add('ca-solved');
    if(rescue) {
      $('.ca-buddy',scene).innerHTML=character('happy');
      if(goal==='umbrella') $('.ca-behind',scene).innerHTML='<g transform="translate(0 143) scale(2.32)">'+gifts.umbrella+'</g>';
      const gift=goal==='water'?'<g transform="translate(69 232) scale(1.31)">'+gifts.water+'</g>':
        goal==='blanket'?'<g transform="translate(0 241) scale(1.28 1)">'+gifts.blanket+'</g>':'';
      $('.ca-help',scene).innerHTML=gift+'<g transform="translate(-113 130) scale(1.24)">'+heart+'</g>';
      $('svg',scene).setAttribute('aria-label',t('You helped with a ','Kamu membantu dengan ')+t(...name[goal]).toLowerCase());
    }
    completeRound(win);
  };
}
