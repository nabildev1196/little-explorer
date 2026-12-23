const fs=require('node:fs'), crypto=require('node:crypto'), path=require('node:path');
process.chdir(__dirname);
const read=p=>fs.readFileSync(p,'utf8');
const list=dir=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(f=>f.isDirectory()?list(dir+'/'+f.name):[dir+'/'+f.name]);
const assets=list('assets').filter(p=>/\.(woff2|webp|mp3|png)$/.test(p));
const game=['index.html','game.css','game.js','props.js','manifest.webmanifest',...assets];
const hash=crypto.createHash('sha256');
for (const f of game) hash.update(f).update(fs.readFileSync(f));
const id=hash.digest('hex').slice(0,16);
fs.writeFileSync('sw.js',read('sw.js').replace(/^const VERSION = .+$/m,`const VERSION = '${id}';`).replace(/^const FILES = .+$/m,`const FILES = ${JSON.stringify(['./',...game])};`));
console.log('Prepared',game.length,'files for offline access.',id);
if(process.argv[2]){
  const type={'.webp':'image/webp','.png':'image/png','.mp3':'audio/mpeg','.woff2':'font/woff2'};
  const data=p=>'data:'+type[path.extname(p)]+';base64,'+fs.readFileSync(p).toString('base64');
  const files=Object.fromEntries(assets.filter(p=>/\/voice\/|\/(bunny|duck|fox)\.webp/.test(p)).map(p=>[p,data(p)]));
  const styles=read('game.css').replace(/url\("(assets\/[^"]+)"\)/g,(_,p)=>`url("${data(p)}")`);
  const source=read('index.html').replace(/<link rel="manifest".+?>/,'').replaceAll('assets/icon-192.png',data('assets/icon-192.png')).replace('<link rel="stylesheet" href="game.css">',()=>`<style>${styles}</style>`)
      .replace('<script src="props.js"></script>',()=>`<script>window.gameFiles=${JSON.stringify(files)};\n${read('props.js')}\n</script>`)
      .replace('<script src="game.js"></script>',()=>`<script>${read('game.js')}\n</script>\n<!-- ${read('assets/Lilita-OFL.txt')}\n${read('assets/Nunito-OFL.txt')}\n-->`);
  fs.writeFileSync(process.argv[2],source);
  console.log('Created',process.argv[2]);
}
