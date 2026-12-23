// Each instance gets its own paint servers so several copies can share a page.
function prop(kind, uid) {
  const id = 'toy-' + String(uid).replace(/[^a-zA-Z0-9_-]/g, '') + '-' + kind + '-'
  const paint = key => 'url(#' + id + key + ')'
  const defs = []
  const gradient = (name, colors, radial = false) => {
    const type = radial ? 'radialGradient' : 'linearGradient'
    const vector = radial ? 'cx="33%" cy="21%" r="83%"' : 'x2="24%" y2="100%"'
    defs.push(`<${type} id="${id + name}" ${vector}>${colors.split(' ').map((c, i, a) =>
      `<stop offset="${i / (a.length - 1)}" stop-color="#${c}"/>`).join('')}</${type}>`)
    return paint(name)
  }
  const ring = (count, draw) => Array.from({length: count}, (_, i) =>
    `<g transform="rotate(${i * 360 / count} 64 64)">${draw}</g>`).join('')
  const flecks = paint('flecks')
  defs.push(`<pattern id="${id}flecks" width="23" height="26" patternUnits="userSpaceOnUse">
    <path fill="#fff" opacity=".24" d="m2 6 2-2 2 1-3 1.5Zm8 14 3-2.5-1 2.5Zm7-12 2-1-1 2Z"/>
    <path fill="#533629" opacity=".1" d="m6 14 3-2-1 2Zm10 1 1.5-1 1 2ZM3 24l1-2 2 1Z"/>
  </pattern>`)

  let art = ''
  if (kind === 'rock') {
    const stone = 'M8 75Q7 65 16 51L31 30Q36 24 48 22L68 18Q79 16 86 22L105 39Q112 46 115 58L121 82Q123 91 113 97L93 108Q85 112 71 112L43 110Q35 110 29 105L15 93Q8 87 8 75Z'
    art = `<path d="${stone}" fill="${gradient('slate','baceda 899db3 627c98 465776')}" stroke="#394f6a" stroke-width="3"/>
      <path fill="#d9e1df" opacity=".48" d="M17 54 33 32Q37 27 50 24L70 20Q79 18 86 25L98 37 83 46 57 53 36 49Z"/>
      <path fill="#506182" opacity=".56" d="m98 37 9 9 12 36q2 8-9 15l-20 10-17-16 13-29Z"/>
      <path fill="#364966" opacity=".45" d="M12 83Q43 99 76 93L101 83 118 88Q116 98 88 108L61 110 39 107Z"/>
      <path fill="#dae4e6" opacity=".36" d="M12 72 21 57 35 53 26 77 14 80Z"/>
      <path d="${stone}" fill="${flecks}"/>
      <path d="M32 40Q38 30 55 29M62 27 66 26" fill="none" stroke="#f2f7fa" stroke-width="4" opacity=".81"/>
      <path d="m44 75 5-3 3 4-6 2Zm14-7 3-2 2 3-4 2Zm44 9 3-4 3 3-3 3Z" fill="#2e445e" opacity=".48"/>`
  } else if (kind === 'boat') {
    art = `<path d="M64 53V12" stroke="#92573c" stroke-width="5"/>
      <path d="M63 13Q76 6 89 14L106 16 94 25 102 34Q93 36 83 31T63 31Z" fill="${gradient('coral','ff9878 ff5b53 dc394e')}" stroke="#bd384c" stroke-width="2.6"/>
      <path d="M69 16Q76 13 83 16" stroke="#ffd4aa" stroke-width="3" fill="none"/>
      <path d="M5 58 64 73 123 58 98 96H30Z" fill="#74afd1" stroke="#487da0" stroke-width="3"/>
      <path d="M26 87 64 38 103 87Z" fill="#fffbec" stroke="#487da0" stroke-width="3"/>
      <path d="m64 40 3 47 35-1Z" fill="#cbe4ed"/>
      <path d="M5 58 96 104 36 112Z" fill="${gradient('left','fffef5 e8f6fb b5d5e8')}" stroke="#487da0" stroke-width="3"/>
      <path d="m38 110 26-22 23 15Z" fill="#73a6c7"/>
      <path d="M36 112 123 58 94 112Z" fill="${gradient('right','fffdf4 fffefb d1e8f5')}" stroke="#487da0" stroke-width="3"/>
      <path d="m50 108 42-4 24-35-23 41Z" fill="#b8dded"/>
      <path d="M16 69 56 89M106 74 56 104" fill="none" stroke="#fff" stroke-width="4"/>`
  } else if (kind === 'coin') {
    const star = 'M61 35Q64 29 67 35L74 49 89 51Q96 52 91 58L80 69 83 84Q84 91 77 88L64 81 51 88Q44 91 45 84L48 69 37 58Q32 52 39 51L54 49Z'
    art = `<circle cx="64" cy="68" r="54" fill="#d37d20" stroke="#b9621e" stroke-width="3"/>
      <circle cx="64" cy="61" r="54" fill="${gradient('rim','fffaa8 ffe656 ffb421')}" stroke="#db8221" stroke-width="3"/>
      <g transform="translate(0 -3)">
        ${ring(32, '<path d="M64 14v3" stroke="#d57919" opacity=".77" stroke-width="2.6"/>')}
        <circle cx="64" cy="64" r="42" fill="${gradient('face','ffdd41 ffb229 f1871b',true)}" stroke="#fff5a4" stroke-width="3"/>
        <circle cx="64" cy="64" r="40" fill="${flecks}" stroke="#e48a20" stroke-width="2"/>
        <path d="${star}" transform="translate(0 4)" fill="#d7751d" stroke="#d7751d" stroke-width="2"/>
        <path d="${star}" fill="${gradient('star','fffbd1 fff57c ffd334')}" stroke="#fff7aa" stroke-width="2.5"/>
        <path d="M24 34Q36 17 55 14" stroke="#fffce3" stroke-width="5" fill="none"/>
      </g>`
  } else if (kind === 'leaf') {
    const leaf = 'M22 100C3 64 27 29 60 24Q94 18 107 10C121 47 106 88 74 101Q49 112 22 100Z'
    art = `<path d="${leaf}" fill="${gradient('leaf','d9ed63 90d955 46b769')}" stroke="#26865d" stroke-width="3.5"/>
      <path d="M22 99Q76 63 107 11C120 51 102 88 74 100Q49 111 22 99Z" fill="${gradient('fold','93dc4d 55bf57 149064')}"/>
      <path d="${leaf}" fill="${flecks}"/>
      <g fill="none">
        <path d="M12 115Q19 105 37 91" stroke="#207b51" stroke-width="9"/>
        <path d="M12 113Q19 104 36 90" stroke="#a7d44b" stroke-width="4"/>
        <path d="M42 86Q35 68 41 52M62 67Q57 51 62 40M81 46Q79 39 81 33M42 86Q59 90 78 82M62 67Q79 71 93 62M81 46Q91 49 100 45" stroke="#d8ef70" stroke-width="4"/>
        <path d="M25 99Q77 63 101 23" stroke="#f2f69a" stroke-width="5"/>
        <path d="M26 60Q29 48 42 39M49 35 54 33" stroke="#f6ffb1" stroke-width="4"/>
      </g>`
  } else if (kind === 'pink' || kind === 'gold') {
    const pink = kind === 'pink'
    const petal = pink
      ? 'M64 64C53 49 39 18 57 8Q64 4 71 8C89 18 75 49 64 64Z'
      : 'M64 67C47 58 23 32 38 15Q46 5 58 9L64 11 70 9Q85 5 92 18C102 39 81 58 64 67Z'
    const petalFill = gradient('petal',pink ? 'ffb3c2 ff789e ee4174 dc3975' : 'ffef77 ffd342 ffba15 f79715')
    const heart = gradient('heart',pink ? 'fff9a8 ffd33e f8961c' : 'ffbb46 ff8325 e55629',true)
    const border = pink ? '#d33769' : '#ec961d'
    const petalArt = `<path d="${petal}" stroke="${border}" fill="${petalFill}" stroke-width="2.6"/>
      <path d="${petal}" fill="${flecks}"/>
      <path d="${pink ? 'M55 23Q55 15 62 13' : 'M42 26Q43 16 54 15'}" fill="none" stroke="#fff8de" stroke-width="5" opacity=".75"/>
      <path d="M59 42Q63 36 64 24L68 42Z" fill="#fff" opacity=".21"/>`
    art = `<g transform="rotate(${pink ? -4 : 5} 64 64)">${ring(pink ? 8 : 5,petalArt)}</g>
      <circle cx="64" cy="67" r="24" fill="#b63c26" opacity=".28"/>
      <circle cx="64" cy="64" r="23" fill="${heart}" stroke="${pink ? '#f18824' : '#ce5026'}" stroke-width="3"/>
      <path d="M50 60Q52 52 60 51" stroke="#fffaac" stroke-width="5" fill="none"/>
      <path d="M64 74h1M74 66h1M73 76h1" stroke="#bc5321" stroke-width="4" opacity=".55"/>`
  } else if (kind === 'purple') {
    const cup = 'M65 117C19 117 10 79 12 31Q13 17 24 23C32 26 44 36 52 46Q63 59 76 72L94 98Q83 117 65 117Z'
    const right = 'M43 112C37 88 62 41 104 21Q115 16 116 30C118 79 108 117 65 117Q51 117 43 112Z'
    art = `<g stroke="#8246b8" stroke-width="3">
      <path d="M25 62Q37 29 59 12Q64 8 69 12Q91 30 103 62L63 111Z" fill="${gradient('back','e0a6ff a464de 8542b6')}"/>
      <path d="${cup}" fill="${gradient('cup','edc3ff c886fa a65ada 9040bd')}"/>
      <path d="${right}" fill="${gradient('right','f8cfff cf9afe af6ee9 9644c8')}"/>
      </g>
      <path d="${cup}" fill="${flecks}"/><path d="${right}" fill="${flecks}"/>
      <g fill="none">
        <path d="M23 35Q20 56 27 70M69 64Q82 44 101 33M55 29 62 22" stroke="#fee3ff" stroke-width="6"/>
        <path d="M32 61Q33 81 40 89M97 51Q94 73 77 91M106 50 104 59" stroke="#fbdcff" opacity=".55" stroke-width="4"/>
      </g>`
  } else if (kind === 'float' || kind === 'sink') {
    const up = kind === 'float'
    const water = up ? 77 : 38
    const ballY = up ? 56 : 79
    const wave = `M6 ${water}q14-10 29 0t29 0 29 0 29 0`
    const ball = `<g transform="translate(44 ${ballY})">
      <circle r="30" fill="${gradient('ball','fff794 ffd138 f78619',true)}" stroke="#cc6b0a" stroke-width="3"/>
      <path d="M-20 -8Q-17 -17 -7 -20" stroke="#fffde2" stroke-width="6" fill="none"/>
      <circle cx="2" cy="-21" r="2.7" fill="#fffde2"/>
    </g>`
    const pool = `<path d="${wave}V99Q122 117 104 117H24Q6 117 6 99Z" fill="${gradient('sea','62e1f5 4bc3f8 399ce2')}" opacity=".83"/>
      <path d="${wave}" fill="none" stroke="#187bbb" stroke-width="7"/>`
    art = `${up ? ball + pool : pool + ball}
      <path d="M14 96h10M65 102h13M96 93h15" fill="none" stroke="#e5feff" stroke-width="4" opacity=".65"/>
      <path d="M99 10 119 32H107V61H91V32H79Z" transform="${up ? 'translate(0 2)' : 'rotate(180 99 60)'}" fill="#10609a" stroke="#fffefa" stroke-width="4.5"/>
      ${up ? '' : '<g fill="#fff"><circle cx="37" cy="27" r="5"/><circle cx="50" cy="15" r="7" stroke="#57bfec" stroke-width="3"/><circle cx="66" cy="34" r="4"/></g>'}`
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="100%" height="100%" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round"><defs>${defs.join('')}</defs>${art}</svg>`
}
