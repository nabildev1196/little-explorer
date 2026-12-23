const fs=require('node:fs'), crypto=require('node:crypto'), path=require('node:path');
process.chdir(__dirname);
const read=p=>fs.readFileSync(p,'utf8');
const list=dir=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(f=>f.isDirectory()?list(dir+'/'+f.name):[dir+'/'+f.name]);
const assets=list('assets').filter(p=>/\.(woff2|webp|mp3|png)$/.test(p)).sort();
const markup=read('index.html');
const styles=[...markup.matchAll(/<link rel="stylesheet" href="(.+?)">/g)].map(m=>m[1]);
const scripts=[...markup.matchAll(/<script src="(.+?)"><\/script>/g)].map(m=>m[1]);
const game=['index.html',...styles,...scripts,'manifest.webmanifest',...assets];
const offline=read('sw.js').replace(/^const (VERSION|FILES) = .+$/gm,'');
const hash=crypto.createHash('sha256').update(offline);
for(const f of game) hash.update(f).update(fs.readFileSync(f));
const id=hash.digest('hex').slice(0,16);
fs.writeFileSync('sw.js',read('sw.js').replace(/^const VERSION = .+$/m,`const VERSION = '${id}';`).replace(/^const FILES = .+$/m,`const FILES = ${JSON.stringify(['./',...game])};`));
console.log('Prepared',game.length,'files for offline access.',id);
if(process.argv[2]){
  const type={'.webp':'image/webp','.png':'image/png','.mp3':'audio/mpeg','.woff2':'font/woff2'};
  const data=p=>'data:'+type[path.extname(p)]+';base64,'+fs.readFileSync(p).toString('base64');
  const files=Object.fromEntries(assets.filter(p=>!p.endsWith('512.png')).map(p=>[p,data(p)]));
  let source=markup.replace(/<link rel="manifest".+?>/,'')
    .replaceAll('assets/icon-192.png',files['assets/icon-192.png'])
    .replace(/<link rel="stylesheet" href="(.+?)">/g,(_,p)=>`<style>${read(p)}</style>`)
    .replace(/<script src="(.+?)"><\/script>/g,(_,p)=>`<script>${read(p)}</script>`);
  // Use CSS variables so shared art like the meadow is stored only once.
  const cssFiles=new Set();
  source=source.replace(/url\("(assets\/[^"]+)"\)/g,(_,p)=>{cssFiles.add(p);return `var(--file-${path.parse(p).name})`});
  const imageVars=[...cssFiles].filter(p=>!p.endsWith('.woff2')).map(p=>`--file-${path.parse(p).name}:url("${files[p]}")`).join(';');
  for(const p of cssFiles){
    if(p.endsWith('.woff2')) source=source.replaceAll(`var(--file-${path.parse(p).name})`,`url("${files[p]}")`);
    delete files[p];
  }
  for (const p of Object.keys(files)) if(p.endsWith('.png')) delete files[p];
  source=source.replace('</head>',()=>`<style>:root{${imageVars}}</style></head>`)
    .replace('<body>',()=>`<body><script>window.gameFiles=${JSON.stringify(files)};</script>`)
    .replace('</body>',()=>`<!-- ${read('assets/Lilita-OFL.txt')}\n${read('assets/Nunito-OFL.txt')}\n--></body>`);
  fs.writeFileSync(process.argv[2],source);
  console.log('Created',process.argv[2]);
}
