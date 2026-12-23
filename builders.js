/* Three short, untimed activities. All state and delayed actions live in the current round. */
function builders(gameId, roundIndex, api) {
  'use strict';
  const { $, t, opt, prompt, completeRound, later } = api;
  const scene = $('.scene'), tray = $('.tray');
  const still = document.body.classList.contains('still');
  const gradient = (name, a, b) => '<linearGradient id="bu-'+name+'" x2="0" y2="1"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>';
  const gold = gradient('gold','#fff97f','#ffaf18');
  const star = '<path d="M-5-30Q0-40 5-30L13-14 31-11Q42-9 34-1L21 12 24 30Q25 39 16 34L0 26-16 34Q-25 39-24 30L-21 12-34-1Q-42-9-31-11L-13-14Z" fill="url(#bu-gold)" stroke="#de771c" stroke-width="4"/><path d="m-24-5 16-3 7-15" stroke="#fffde6" stroke-width="5" fill="none"/>';
  const diagram = (view, content, label) =>
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+view+'" width="100%" height="100%" stroke-linecap="round" stroke-linejoin="round" '+
    (label ? 'class="bu-picture" role="img" aria-label="'+label+'"' : 'aria-hidden="true"')+'>'+content+'</svg>';
  const controls = (keys, names, draw) => {
    const focusIndex = Array.from(tray.children).indexOf(document.activeElement);
    tray.innerHTML = keys.map(k => opt(k,t(...names[k]),draw(k))).join('');
    if (focusIndex >= 0) tray.children[focusIndex].focus({preventScroll:true});
  };
  function choose(button) {
    for (const b of tray.children) b.classList.toggle('chosen',button===b);
    return button.dataset.choice;
  }
  let misses = 0;
  function hint(key) {
    if (++misses >= 2) $('[data-choice="'+key+'"]',tray).classList.add('suggest');
  }

  if (gameId === 'robot') {
    const names = {left:['Left','Kiri'],right:['Right','Kanan'],up:['Up','Atas'],down:['Down','Bawah']};
    const route = [['right'],['left','up'],['right','down','right']][roundIndex];
    const points = [
      [[-83,169],[83,169]],
      [[74,235],[-74,235],[-74,94]],
      [[-118,94],[0,94],[0,235],[118,235]]
    ][roundIndex];
    const bot = `<ellipse cx="0" cy="18" rx="36" ry="10" fill="#79432e" opacity=".24"/>
      <g stroke="#154961" stroke-width="4">
        <path d="M0-51V-74"/><circle cy="-74" r="8" fill="#ff7652"/>
        <path d="M-17-12H17L18 14H-18Z" fill="#143c59"/>
        <rect x="-26" y="7" width="22" height="14" rx="7" fill="#31b7cf"/>
        <rect x="4" y="7" width="22" height="14" rx="7" fill="#31b7cf"/>
        <path d="M-21-16Q-40-9-35 3M21-16Q40-9 35 3" fill="none" stroke-width="10"/>
        <circle cx="-35" cy="3" r="7.5" fill="#ffac39"/><circle cx="35" cy="3" r="7.5" fill="#ffac39"/>
        <rect x="-24" y="-26" width="48" height="34" rx="11" fill="url(#bu-shell)"/>
        <rect x="-46" y="-47" width="92" height="22" rx="8" fill="#ffac39"/>
        <rect x="-38" y="-62" width="76" height="48" rx="18" fill="url(#bu-shell)"/>
      </g>
      <path d="M-29-51Q-25-56-17-56H5" stroke="#fff" stroke-width="4" fill="none"/>
      <rect x="-29" y="-51" width="58" height="31" rx="12" fill="#143755"/>
      <g fill="#affff3"><ellipse cx="-14" cy="-37" rx="4" ry="6"/><ellipse cx="14" cy="-37" rx="4" ry="6"/></g>
      <path d="M-5-32Q0-26 5-32" fill="none" stroke="#fff" stroke-width="3"/>
      <path d="M0 3C-16-7-5-13 0-8C5-13 16-7 0 3" fill="#f24754"/>`;
    const tile = (x,y,i) => `<g transform="translate(${x} ${y})">
      <rect x="-50" y="-42" width="100" height="99" rx="28" fill="#905529"/>
      <rect x="-50" y="-50" width="100" height="99" rx="28" fill="url(#bu-pad)" stroke="#aa632b" stroke-width="4"/>
      <rect x="-45" y="-45" width="90" height="89" rx="24" fill="none" stroke="#fffdf1" stroke-width="4"/>
      <path class="bu-mark" id="bu-step-${i}" d="M-19 0-4 15 22-15" stroke="#179672" stroke-width="12" fill="none" opacity="0"/>
      ${i===points.length-1?'<g class="bu-goal">'+star+'</g>':'<circle r="8" fill="#dba55e"/>'}
    </g>`;
    const track = 'M'+points.map(p=>p.join(' ')).join('L');
    scene.innerHTML = diagram('-170 0 340 320',`
      <defs>${gold}${gradient('shell','#f6fffe','#4fcbd6')}${gradient('pad','#fffce9','#ffe5ac')}</defs>
      <path d="${track}" fill="none" stroke="#9d5427" stroke-width="48"/>
      <path d="${track}" fill="none" stroke="#ffca50" stroke-width="39"/>
      <path d="${track}" fill="none" stroke="#fff7d6" stroke-width="9" stroke-dasharray="7 17"/>
      ${points.map(([x,y],i)=>tile(x,y,i)).join('')}
      <g class="bu-bot" transform="translate(${points[0].join(' ')})"><g>${bot}</g></g>`,
      t('Path to the star','Laluan ke bintang'));
    const robot = $('.bu-bot',scene), pic = $('.bu-picture',scene);
    let step = 0, moving = false;
    function arrows() {
      const horiz = ['left','right'].includes(route[step]);
      const orientation = {left:180,right:0,up:-90,down:90};
      controls(horiz ? ['left','right'] : ['down','up'], names, k => diagram('0 0 112 112',`
        <defs>${gradient(k,'#52dccc','#128587')}</defs>
        <g transform="rotate(${orientation[k]} 56 56)">
          <path d="M16 40H56V18Q56 10 64 16L103 50Q109 56 103 62L64 96Q56 102 56 94V72H16Q8 72 8 64V48Q8 40 16 40Z" fill="url(#bu-${k})" stroke="#126474" stroke-width="4"/>
          <path d="M17 48H61Q65 48 65 44V29" stroke="#90f5d8" stroke-width="5" fill="none"/>
        </g>`));
      pic.setAttribute('aria-label',t('Path to the star','Laluan ke bintang')+' — '+route.slice(step).map(k=>t(...names[k])).join(', '));
    }
    arrows();
    prompt('robotGo');
    return button => {
      if (moving) return;
      if (choose(button)!==route[step]) {
        prompt('robotTry');
        hint(route[step]);
        return;
      }
      moving = true;
      $('#bu-step-'+step,scene).parentNode.classList.add('bu-visited');
      step++;
      robot.setAttribute('transform','translate('+points[step].join(' ')+')');
      if (step===route.length) $('.bu-goal',scene).classList.add('bu-found');
      later(()=>{
        if (step===route.length) {
          pic.setAttribute('aria-label',t('Robot reached the star','Robot sampai di bintang'));
          completeRound('robotWin');
        } else {
          misses=0;
          arrows();
          moving=false;
          prompt('robotStep');
        }
      },still?80:440);
    };
  }

  if (gameId === 'house') {
    const names={square:['Square','Segi empat sama'],circle:['Circle','Bulatan'],rectangle:['Rectangle','Segi empat tepat'],triangle:['Triangle','Segi tiga']};
    const target=['square','rectangle','triangle'][roundIndex];
    const choices=[['square','circle'],['triangle','rectangle'],['triangle','square']][roundIndex];
    const puzzle = {
      square:'M-44-44H44V44H-44Z', circle:'M-46 0a46 46 0 1 0 92 0a46 46 0 1 0-92 0',
      rectangle:'M-31-49H31V49H-31Z', triangle:'M-58 21 0-21 58 21Z'
    };
    const outlines=['M-104 153H-28V229H-104Z','M30 161H100V272H30Z','M-152 127 0 17 152 127Z'];
    const location=[[-66,191],[65,217],[0,88]][roundIndex];
    const parts=[
      `<g><rect x="-104" y="153" width="76" height="76" rx="4" fill="url(#bu-glass)" stroke="#995730" stroke-width="9"/>
        <path d="M-100 183L-77 158M-100 201L-62 158M-52 220L-34 200" stroke="#ccfffc" stroke-width="6" opacity=".66"/>
        <path d="M-66 154V227M-103 191H-29" stroke="#fffbea" stroke-width="7"/>
        <rect x="-113" y="226" width="94" height="12" rx="6" fill="#b85a37"/>
        <path d="M-103 228H-29" stroke="#ff9972" stroke-width="4"/></g>`,
      `<g><rect x="30" y="161" width="70" height="111" rx="4" fill="url(#bu-door)" stroke="#71412c" stroke-width="8"/>
        <path d="M42 263V170H90" stroke="#9dffdc" stroke-width="5" fill="none"/>
        <circle cx="65" cy="192" r="13" fill="#bcf6ff" stroke="#fff9e1" stroke-width="5"/>
        <circle cx="85" cy="229" r="7" fill="#ffda54" stroke="#9e5122" stroke-width="3"/>
        <rect x="18" y="267" width="94" height="14" rx="4" fill="#b06d49"/><rect x="18" y="264" width="94" height="8" rx="4" fill="#ffe1a4"/></g>`,
      `<g><path d="M79 91V42H113V113" fill="#a75537" stroke="#82402a" stroke-width="5"/>
        <rect x="73" y="37" width="46" height="16" rx="5" fill="#e97845" stroke="#82402a" stroke-width="4"/>
        <path d="${outlines[2]}" fill="url(#bu-roof)" stroke="#a04028" stroke-width="7"/>
        <path d="M-124 120 0 32 124 120" fill="none" stroke="#ffaf69" stroke-width="7"/>
        <path d="M-142 128H142" stroke="#b3381e" stroke-width="10"/>
        <circle cy="83" r="24" fill="#96542c"/><circle cy="81" r="20" fill="#98e5f2" stroke="#fff1b4" stroke-width="6"/>
        <path d="M0 62V100M-19 81H19" stroke="#fff1b4" stroke-width="5"/></g>`
    ];
    const sceneLabel = t('Missing shape','Bentuk yang hilang')+' — '+t(...names[target]);
    scene.innerHTML=diagram(roundIndex===2?'-170 0 340 310':'-170 60 340 250',`
      <defs>${gradient('wall','#ffdf7c','#f6ad44')}${gradient('roof','#ff8f59','#db4432')}${gradient('glass','#5eb9dd','#b8f6ef')}${gradient('door','#44dec3','#168384')}</defs>
      <ellipse cx="0" cy="277" rx="158" ry="15" fill="#435928" opacity=".33"/>
      <rect x="-130" y="123" width="260" height="149" rx="5" fill="url(#bu-wall)" stroke="#9b562e" stroke-width="6"/>
      <path d="M-125 155H125M-125 185H125M-125 215H125M-125 245H125" stroke="#df892e" stroke-width="3" opacity=".7"/>
      <path d="M-122 261V132H122" fill="none" stroke="#fff1ab" stroke-width="6"/>
      <rect x="-137" y="118" width="274" height="15" rx="6" fill="#9f5329"/>
      <rect x="-136" y="265" width="272" height="12" rx="5" fill="#a36135"/>
      ${parts.slice(0,roundIndex).join('')}
      <g class="bu-hole">
        <path d="${outlines[roundIndex]}" fill="#655383" stroke="#563b4a" stroke-width="8"/>
        <path d="${outlines[roundIndex]}" fill="none" stroke="#fffbd6" stroke-width="5" stroke-dasharray="9 10"/>
        <g transform="translate(${location.join(' ')})"><path d="M-12-9C-12-28 15-27 13-9C12 1 0-2 0 9M0 20V21" stroke="#fff6c2" stroke-width="8" fill="none"/></g>
      </g>
      <g class="bu-piece"></g>
      <g stroke="#3e873c" stroke-width="3">
        <path d="M-164 271Q-176 242-150 247Q-129 216-109 254Q-89 236-76 260Q-49 250-46 275Q-119 292-164 271Z" fill="#63b541"/>
        <path d="M121 272Q107 244 133 248Q145 220 159 246Q177 252 163 273Z" fill="#68c05a"/>
      </g>
      <path d="M-145 259h1M-122 267h1M-89 262h1M144 252h1M154 266h1" stroke="#fff3aa" stroke-width="9"/>`,sceneLabel);
    controls(choices,names,k=>diagram('-67 -58 134 116',`
      <defs>${gradient('piece-'+k,'#80ecdf','#179397')}</defs>
      <path d="${puzzle[k]}" transform="translate(0 4)" stroke="#0b5f70" stroke-width="5" fill="#0b5f70"/>
      <path d="${puzzle[k]}" stroke="#0c706d" stroke-width="4" fill="url(#bu-piece-${k})"/>
      <path d="${puzzle[k]}" transform="scale(.86)" stroke="#c9fff1" stroke-width="2.8" opacity=".74" fill="none"/>`));
    prompt('housePick');
    return button=>{
      const key=choose(button);
      if (key!==target) {
        const gap=$('.bu-hole',scene);
        gap.classList.remove('bu-look');
        void gap.getBoundingClientRect();
        gap.classList.add('bu-look');
        hint(target);
        prompt('houseTry');
        return;
      }
      $('.bu-hole',scene).remove();
      $('.bu-piece',scene).innerHTML=parts[roundIndex];
      $('.bu-picture',scene).setAttribute('aria-label',t(...names[key])+t(' fits',' muat'));
      completeRound(roundIndex===2?'houseDone':'houseWin');
    };
  }
  if (gameId === 'space') return lunarLab();

  function lunarLab() {
    const goal=roundIndex===1?'soft':'strong';
    const names={soft:['Gentle push','Tolak perlahan'],strong:['Big push','Tolak kuat']};
    const ball=`<circle r="16" fill="url(#bu-ball)" stroke="#fff9d3" stroke-width="3"/>
      <path d="M-11-4Q-9-10-4-10" fill="none" stroke="#ffe6be" stroke-width="4"/>`;
    // The push changes only the upward speed. Sideways speed and gravity stay
    // constant, so a higher arc takes longer and clears the low star.
    const flights={soft:{h:78},strong:{h:198}};
    for (const flight of Object.values(flights)) {
      flight.ms=Math.round(1140*Math.sqrt(flight.h/78));
      flight.dx=flight.ms*.14;
    }
    const starAt=k=>{
      const f=flights[k];
      return `<g transform="translate(${-126+f.dx/2} ${249-f.h})">
        <g class="bu-astral bu-${k}${goal===k?'':' bu-faint'}" transform="scale(.65)">
        ${goal===k?'<circle r="56" fill="url(#bu-aura)"/><path d="M-46 1h-8M46 1h8M0 47v7M0-47v-7" stroke="#fff5ad" stroke-width="5"/>':''}
        ${star}</g></g>`;
    };
    const sky=Array.from({length:68},(_,i)=>`<circle cx="${(167*i*i+43*i)%1013-506}" cy="${(73*i+13)%213}" r="${1+i%3*.55}" fill="#fff9bc" opacity="${.45+i%5*.11}"/>`).join('');
    const label=goal==='soft'?t('Low star','Bintang rendah'):t('High star','Bintang tinggi');
    const atRest = `<g transform="translate(-126 249)"><g class="bu-x"><g class="bu-y">${ball}</g></g></g>`;
    scene.innerHTML=diagram('-530 0 1060 314',`
      <g>${sky}</g>
      <defs>${gradient('moon','#e3edf7','#818cc4')}${gradient('planet','#87ffff','#0779d5')}</defs>
      <g transform="translate(110 71) rotate(19)">
        <circle r="37" fill="url(#bu-planet)" stroke="#abf7ff" stroke-width="3"/>
        <path d="M-34-12Q-20-22 1-15T35-7M-31 18Q-19 13 1 18T29 21" fill="none" stroke="#64c5f7" stroke-width="6"/>
        <path d="M-35-5C-125 25 121 26 35-5" fill="none" stroke="#f9b0a2" stroke-width="6"/>
      </g>
      <path d="M-530 247Q-343 172-270 213L-200 187-85 245Q30 252 90 231T185 209Q328 150 530 228V315H-530Z" fill="#7983bc"/>
      <path d="M-530 256Q-290 240-142 266Q0 271 143 266Q290 240 530 254V315H-530Z" fill="url(#bu-moon)" stroke="#f3f6ff" stroke-width="3"/>
      ${[-288,-123,-35,72,146,258].map((x,i)=>`<ellipse cx="${x}" cy="${281+i%2*16}" rx="${10+8*(i%3)}" ry="${4+3*(i%3)}" fill="#8184b1" stroke="#d6dffa" stroke-width="3"/>`).join('')}`,
      t('On the Moon','Di Bulan')).replace('class="bu-picture"','class="bu-luna" preserveAspectRatio="xMidYMid slice" aria-hidden="true"')
      +diagram('-170 0 340 314',`
      <defs>${gold}${gradient('ball','#ff935d','#e42d52')}
        <radialGradient id="bu-aura"><stop stop-color="#ffd45b" stop-opacity=".8"/><stop offset="1" stop-color="#ffca08" stop-opacity="0"/></radialGradient>
      </defs>
      <rect x="-157" y="258" width="62" height="15" rx="7" fill="#5c63a1" stroke="#e2f9ff" stroke-width="3"/>
      <rect x="-151" y="254" width="50" height="8" rx="4" fill="#6be6ea"/>
      <path class="bu-trace" fill="none" stroke="#fff9ea" stroke-width="4" stroke-dasharray="2 12" opacity=".84"/>
      ${starAt('soft')}${starAt('strong')}
      ${atRest}`,label);
    const pic=$('.bu-picture',scene), y=$('.bu-y',pic);
    if (roundIndex===2) scene.classList.add('bu-mirrored');
    if (roundIndex===0 && !still) y.classList.add('bu-demo');
    const draw=k=>{
      const h=k==='soft'?32:68;
      return diagram('0 0 128 108',`
        <defs>${gradient('ball-'+k,'#ff935d','#e42d52')}</defs>
        <path d="M8 92H120" stroke="#97cec6" stroke-width="6"/>
        <path d="M10 87q54 ${-2*h} 108 0" stroke="#176775" stroke-width="6" stroke-dasharray="2 11" fill="none"/>
        <g transform="translate(64 ${87-h})">${ball.replace('bu-ball','bu-ball-'+k)}</g>`);
    };
    controls(roundIndex===2?['strong','soft']:['soft','strong'],names,draw);
    prompt(goal==='soft'?'spaceLow':'spaceHigh');
    let busy=false;
    return button=>{
      if (busy) return;
      busy=true;
      const key=choose(button), {h,dx,ms}=flights[key];
      const duration=still?770:ms;
      const target=$('.bu-'+key,pic);
      y.classList.remove('bu-demo');
      pic.classList.remove('bu-flight','bu-peak','bu-land');
      void pic.getBoundingClientRect();
      pic.style.setProperty('--bu-distance',dx+'px');
      pic.style.setProperty('--bu-height',-h+'px');
      pic.style.setProperty('--bu-time',ms+'ms');
      $('.bu-trace',pic).setAttribute('d','M-126 249q'+dx/2+' '+(-2*h)+' '+dx+' 0');
      pic.classList.add('bu-flight');
      later(()=>{
        target.classList.add('bu-hit');
        pic.classList.add('bu-peak');
      },duration*.5);
      later(()=>{
        pic.classList.remove('bu-peak');
        pic.classList.add('bu-land');
        target.classList.remove('bu-hit');
        pic.setAttribute('aria-label',t(...names[key])+t('. The ball came back down. ','. Bola jatuh semula. ')+label);
        if (key===goal) {
          target.classList.add('bu-reached');
          completeRound('spaceWin');
        } else {
          busy=false;
          hint(goal);
          prompt(goal==='strong'?'spaceTryHigh':'spaceTryLow');
        }
      },duration+60);
    };
  }
}
