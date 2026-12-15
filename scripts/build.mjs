import {mkdirSync, writeFileSync, existsSync, readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {games,legacy,featured} from './games.mjs'
import {icons,icon as i} from './icons.mjs'
globalThis.window = {}
await import('../news-data.js')
const news = window.NEWS_ITEMS.sort((a,b)=>b.date.localeCompare(a.date))
const base='https://yawatosho.github.io'
const version = file => createHash('sha256').update(readFileSync(file)).digest('hex').slice(0,12)
const cssVersion = version('styles.css')
const jsVersion = version('script.js')
const get = id => games.find(g=>g.id===id)
const esc = str=>str.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const num = n=>String(n).padStart(2,'0')
const data = obj=>JSON.stringify(obj).replaceAll('<','\\u003c')
const brand = `<a class="brand" href="/" aria-label="Yawatosho Games ホーム"><img src="/assets/mark.svg" width="44" height="36" alt=""><span>YAWATOSHO <b>GAMES</b></span></a>`
const head = `<header><div class="wrap top">${brand}
<nav id="nav" aria-label="メイン"><a href="/#games">ゲーム一覧</a><a href="/#daily">今日の一問</a><a href="/#news">お知らせ</a><a href="/#about">このサイトについて</a></nav>
<div class="tools">
<button data-panel="search" aria-label="ゲームを検索">${i('search')}</button>
<button data-panel="saved" aria-label="お気に入り">${i('heart')}</button>
<button class="shuffle" data-panel="random">${i('dice')}<span>おまかせ</span></button>
<button class="menu" aria-expanded="false" aria-controls="nav" aria-label="メニュー">${i('menu')}</button>
</div></div></header>`
const footer = `<footer><div class="wrap">${brand}<a href="https://yawatosho.hateblo.jp/" target="_blank" rel="noopener">やわらか図書館学 ${i('up')}</a><small>© YAWATOSHO GAMES</small></div></footer>
<dialog aria-labelledby="dialog-title"><button class="round close" aria-label="閉じる">${i('close')}</button><div id="panel"></div></dialog>
<div id="toast" role="status"></div>`
const profiles=[...games,...legacy]
const legacyIds=new Set(legacy.map(g=>g.id))
if(new Set(profiles.map(g=>g.id)).size!==profiles.length)throw Error('Duplicate game ID')
for(const g of profiles){
 if(Boolean(g.blog)!==legacyIds.has(g.id))throw Error('Check legacy status: '+g.id)
 if(g.youtube!==undefined && !/^[A-Za-z0-9_-]{11}$/.test(g.youtube))throw Error('Invalid YouTube ID: '+g.id)
 g.url=g.blog ? 'https://yawatosho.hateblo.jp/'+g.blog : base+'/'+(g.path||g.id)+'/'
 g.page='/games/'+g.id+'/'
 g.cover='/assets/covers/'+g.id
 if(!/^[a-z0-9-]+$/.test(g.id)||g.next.some(id=>!get(id)))throw Error(g.id)
 for(const ext of ['.webp','.jpg'])if(!existsSync('.'+g.cover+ext))throw Error(g.id+ext)
}
const catalog=games.map(({id,title,full,genre,tags,url,page,cover,pitch,analyticsId,next,youtube})=>({id,title,full,genre,tags,url,page,cover,pitch,analyticsId,next,youtube}))
function page(path,title,desc,content,schema,image='/assets/portal.jpg',id=''){
 const url=base+path
 const html=`<!doctype html>
<html lang="ja"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">${legacyIds.has(id)?'\n<meta name="robots" content="noindex">':''}
<meta name="theme-color" content="#111113">
<meta property="og:site_name" content="YAWATOSHO GAMES">
<meta property="og:type" content="website">
<meta property="og:locale" content="ja_JP">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${base+image}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(title)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/mark.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/assets/fonts/barlow.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/styles.css?v=${cssVersion}">
<noscript><style>.tools,.save,.filters,.controls,.hero button,.poster button,.actions button,button[data-share]{display:none!important}.slide .actions{justify-content:start}.shelf{display:none}</style></noscript>
<script type="application/ld+json">${data({'@context':'https://schema.org',url,...schema})}</script>
<script defer src="/script.js?v=${jsVersion}"></script>
</head><body data-id="${id}">
<a class="skip" href="#main">本文へ</a>${icons}${head}
<main id="main">${content}</main>
${footer}
<script type="application/json" id="catalog">${data(catalog)}</script>
</body></html>\n`
 writeFileSync('.'+path+(path.endsWith('/')?'index.html':''),html)
}
const play=(g,source)=>`<a class="btn play" data-play="${g.id}" data-source="${source}" href="${g.url}" aria-label="${g.title}を今すぐ遊ぶ">${i('play')}今すぐ遊ぶ</a>`
const trailerLink=(g,detail=false)=>`<a class="${detail?'trailer-link':'btn video'}" data-video="${g.id}" href="https://www.youtube.com/watch?v=${g.youtube}" target="_blank" rel="noopener noreferrer" aria-label="${esc(g.title)}のトレーラーを見る">${i('film')}${detail?'トレーラーを見る':'トレーラー'}</a>`
const save=g=>`<button class="round save" data-save="${g.id}" aria-label="${g.title}のお気に入り登録" aria-pressed="false">${i('heart')}</button>`
function card(g,source='collection'){
 return `<article class="card" data-game="${g.id}">
<a class="cover" href="${g.page}" data-detail="${source}" aria-label="${g.title}の紹介"><img src="${g.cover}.webp" alt="" width="672" height="378" loading="lazy"></a>
${save(g)}
<div class="info"><div><small>${g.genre}</small><h3><a href="${g.page}" data-detail="${source}">${g.title}</a></h3></div>
<a class="round quick" href="${g.url}" data-play="${g.id}" data-source="${source}" aria-label="${g.title}を遊ぶ">${i('play')}</a></div>
<p>${g.pitch}</p></article>`
}
function hero(id,k){
 const g=get(id)
 const photo='/assets/feature/'+id
 const src=k?'data-src':'src'
 return `<article class="slide ${id}" ${k?'hidden':''}>
<picture><source media="(max-width: 700px)" ${src}set="${photo}-sm.webp"><img class="scene" ${src}="${photo}.webp" ${k?'':'fetchpriority="high"'} alt=""></picture>
<div class="wrap"><div class="hero-content">
<div class="kicker"><span>${i('bolt')}PICK UP</span>${g.genre}</div>
<h2><a href="${g.page}" data-detail="featured" aria-label="${g.title}のゲーム紹介"><img class="logo" ${src}="${photo}-logo.webp" alt="${g.title}"></a></h2>
<p>${g.pitch}</p>
<div class="actions">${play(g,'featured')}${g.youtube?trailerLink(g):`<a class="btn video" href="${g.page}">ゲーム紹介 ${i('right')}</a>`}</div>
</div></div></article>`
}
const heading=(en,ja)=>`<h2 class="heading"><span aria-hidden="true">${en}</span>${ja}</h2>`
const updates=items=>items.map(item=>{
 const g=games.find(g=>g.url===item.url)
 return `<details id="${item.id}"><summary><img alt="${item.imageAlt}" width="160" height="90" loading="lazy" src="${item.image}"><span><time datetime="${item.date}">${item.date.replaceAll('-','.')}</time>${item.title}</span>${i('down')}</summary>
<div class="story"><img alt="${item.imageAlt}" loading="lazy" src="${item.image}"><div><p>${item.detail}</p><div class="actions">${item.trailer&&g?.youtube?trailerLink(g):''}${g?play(g,'news'):item.url?`<a class="btn" href="${item.url}">もっと見る</a>`:''}</div></div></div></details>`
}).join('\n')
const filters=['すべて','はじめて',...new Set(games.flatMap(g=>g.tags).filter(tag=>tag!=='はじめて'))]
const home=`<h1 class="sr">YAWATOSHO GAMES｜図書館で遊ぶ無料ブラウザゲーム</h1>
<section class="hero" aria-label="注目のゲーム" aria-roledescription="カルーセル">
<div aria-live="polite">${featured.map(hero).join('\n')}</div>
<div class="wrap controls"><button class="round" data-step="-1" aria-label="前の特集">${i('prev')}</button>
<div class="steps">${featured.map((id,n)=>`<button aria-label="${get(id).title}を表示" data-slide="${n}" aria-pressed="${!n}"></button>`).join('')}</div>
<button class="round" data-step="1" aria-label="次の特集">${i('next')}</button></div>
</section>
<section id="games" class="wrap block">
<div id="return" hidden></div>
<div class="bar">${heading('GAMES','ゲーム一覧')}
<div class="filters" role="group" aria-label="遊び方で絞り込み">${filters.map((tag,n)=>`<button aria-pressed="${!n}" data-filter="${tag}">${tag}</button>`).join('')}</div></div>
<div class="grid" id="library">${games.map(g=>card(g)).join('\n')}</div>
<div class="more"><button class="btn outline" id="more" hidden>すべてのゲームを見る（${games.length}）${i('down')}</button><span class="sr" role="status" id="count"></span></div>
</section>
<section id="daily"><div class="wrap daily-inner">
<div><div class="label">${i('cal')} DAILY CHALLENGE <time></time></div>
<h2>ツメハイカ<span>今日の一問</span></h2>
<p>10冊の本を小さい順に。動かせるのは1冊か、隣り合う2冊。</p>
<a class="btn" data-play="tsume" data-source="daily" href="${get('tsume').url}#/daily">今日の一問に挑戦 ${i('right')}</a></div>
<div class="shelf" aria-hidden="true"></div></div></section>
<section id="news" class="wrap block"><div class="bar">${heading('NEWS','お知らせ')}<a class="textlink" href="/news.html">すべて見る ${i('right')}</a></div>${updates(news.slice(0,3))}</section>
<section id="about"><div class="wrap block">${heading('ABOUT','このサイトについて')}
<h3>図書館は、遊び場だ。</h3>
<p><span>本棚をまるごと消すパズル。</span><span>相談者の本心を探るミステリー。</span><br><span>YAWATOSHO GAMES は</span><span>「やわらか図書館学」がつくる、</span><br><span>図書館を舞台にした</span><span>無料のブラウザゲーム集です。</span></p>
<a class="textlink" href="https://yawatosho.hateblo.jp/" target="_blank" rel="noopener">制作ブログを読む ${i('up')}</a>
<button class="textlink" data-share>このサイトをシェア ${i('share')}</button>
</div></section>`
page('/','YAWATOSHO GAMES｜図書館で遊ぶ無料ブラウザゲーム','本ならべパズル、クイズ対戦、司書タイプ診断、図書館経営まで。スマホやPCで遊べる、やわらか図書館学のゲームポータル。ツメハイカの今日の一問も毎日更新。',home,
 {'@type':'CollectionPage',name:'YAWATOSHO GAMES',mainEntity:{'@type':'ItemList',itemListElement:games.map((g,k)=>({'@type':'ListItem',position:k+1,name:g.full||g.title,url:base+g.page}))}})
const back=`<a class="textlink back" href="/#games">${i('left')}ゲーム一覧へ</a>`
page('/news.html','お知らせ｜YAWATOSHO GAMES','新作の公開、アップデート、追加ステージやイベントなど、ゲームの最新情報をお届けします。',
 `<section class="wrap block archive">${back}<h1 class="heading"><span>NEWS</span>お知らせ</h1>${updates(news)}</section>`,{'@type':'CollectionPage',name:'お知らせ'})

for(const g of profiles){
 mkdirSync('.'+g.page,{recursive:true})
 const shots=g.shots||[]
 const content=`<div class="wrap detail">
${back}
<article class="profile">
<div class="poster"><img src="${g.cover}.webp" alt="${g.title}のキービジュアル" width="672" height="378">
${g.youtube?trailerLink(g,true):''}</div>
<div class="bio"><div class="label">${g.genre}${g.blog?' ／ ブログ版（旧作）':''}</div>
<h1>${g.full||g.title}</h1>
<p class="pitch">${g.pitch}</p><p>${g.text}</p>
<div class="actions">${g.blog
  ? `<a class="btn play" href="${g.url}">${i('play')}ブログで遊ぶ</a>`
  : `${play(g,'detail')}${save(g)}<button class="round" data-share aria-label="このゲームをシェア">${i('share')}</button>`}</div>
${g.id==='karuta2'?`<section aria-labelledby="karuta-offline" style="margin-top:20px;padding-top:14px;border-top:1px solid #ffffff30">
<h2 id="karuta-offline" style="font-size:15px;margin:0 0 4px">図書館・学校で使う（オフライン版）</h2>
<p style="font-size:14px;margin:0 0 6px">事前にダウンロードしておけば、当日はインターネットに接続せずに遊べます。</p>
<div style="display:flex;flex-wrap:wrap;gap:4px 18px;font-size:14px">
<a style="text-decoration:underline;padding-block:5px" href="https://yawatosho.hateblo.jp/entry/2026/10/08/205434">導入手順と利用条件</a>
<a style="text-decoration:underline;padding-block:5px" href="https://github.com/Yawatosho/ndc_karuta_offline/releases/latest">最新版のダウンロード（GitHub）</a>
</div></section>`:''}${g.id==='tsume'?`<a href="${g.url}#/daily" data-play="tsume" data-source="daily" class="textlink">${i('cal')} 今日の一問に挑戦</a>`:''}</div>
</article>
<div class="tip"><h2>${i('bolt')}遊び方のヒント</h2><p>${g.tip}</p></div>
${shots.length?`<div class="shots">${shots.map(([src,alt])=>`<button data-shot aria-label="${alt}を拡大"><img loading="lazy" src="/assets/media/${src}.webp" alt="${alt}"></button>`).join('')}</div>`:''}
<section class="block related">${heading('NEXT','次に遊ぶなら')}<div class="grid">${g.next.map(id=>card(get(id),'related')).join('')}</div></section>
</div>`
 page(g.page,(g.full||g.title)+'｜'+g.genre+' │ YAWATOSHO GAMES',g.pitch+g.text,content,
 {'@type':'VideoGame',name:g.full||g.title,genre:g.genre,description:g.text,image:base+g.cover+'.jpg',gamePlatform:'Web Browser',isAccessibleForFree:true,potentialAction:{'@type':'PlayAction',target:g.url}},g.cover+'.jpg',g.id)
}
writeFileSync('games/index.html','<!doctype html><html lang="ja"><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=/#games"><link rel="canonical" href="'+base+'/"><title>ゲーム一覧</title><a href="/#games">ゲーム一覧</a></html>\n')
const urls=[base+'/',base+'/news.html',...games.map(g=>base+g.page),...games.map(g=>g.url)]
writeFileSync('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(url=>'  <url><loc>'+url+'</loc></url>').join('\n')+'\n</urlset>\n')
console.log(games.length+' games / '+news.length+' news')
