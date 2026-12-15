'use strict'
const $ = selector => document.querySelector(selector)
const all = selector => [...document.querySelectorAll(selector)]
const games = JSON.parse($('#catalog').textContent)
const find = id => games.find(g=>g.id===id)
const current = find(document.body.dataset.id)
const svg = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`
const dialog = $('dialog')
const panel = $('#panel')
const prefix = 'yawa.v1.'
function read(key, fallback=null) {
  try { return JSON.parse(localStorage.getItem(prefix+key)) ?? fallback }
  catch { return fallback }
}
function write(key,value) {
  try { localStorage.setItem(prefix+key,JSON.stringify(value)); return true }
  catch { return false }
}

// GA4 は公開ホストだけで起動。ブラウザに残す情報も作品 ID と日付に限定。
const production = location.hostname==='yawatosho.github.io'
const today = () => new Date(Date.now()+9*3600000).toISOString().slice(0,10)
function track(name,params={}) {
  if(production) window.gtag('event',name,params)
}
function gameEvent(g) {
  return {game_id:g.analyticsId||g.id,game_title:g.title}
}
if(production) {
  const id='G-J6NS8CCNWN'
  window.dataLayer = window.dataLayer || []
  window.gtag=function(){ window.dataLayer.push(arguments) }
  window.gtag('js',new Date())
  window.gtag('config',id)
  const script=document.createElement('script')
  script.src='https://www.googletagmanager.com/gtag/js?id='+id
  script.async=true
  document.head.append(script)
  const lastDay=read('day')
  if(lastDay!==today()){
    track('portal_visit',{visit_type:lastDay?'returning':'first_seen'})
    write('day',today())
  }
  if(current) track('view_game',gameEvent(current))
}

let toastTimer
function notify(text) {
  $('#toast').textContent=text
  clearTimeout(toastTimer)
  toastTimer=setTimeout(()=>$('#toast').textContent='',2400)
}
function menu(open) {
  $('#nav').classList.toggle('open',open)
  $('.menu').setAttribute('aria-expanded',open)
  $('.menu').innerHTML=svg(open?'close':'menu')
}
$('.menu').onclick=()=>menu(!$('#nav').classList.contains('open'))
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && $('#nav').classList.contains('open')){
    menu(false)
    $('.menu').focus()
  }
})

function show(title,body,wide=false) {
  dialog.classList.toggle('wide',wide)
  panel.innerHTML=`<h2 id="dialog-title">${title}</h2>${body}`
  if(!dialog.open)dialog.showModal()
  dialog.scrollTop=0
}
dialog.onclose=()=>{panel.replaceChildren()}
$('.close').onclick=()=>dialog.close()
dialog.onclick=e=>{
  if(e.target!==dialog)return
  const box=dialog.getBoundingClientRect()
  if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)dialog.close()
}
function quick(g,source,label='') {
  return `<a href="${g.url}" class="${label?'btn play':'round quick'}" data-play="${g.id}" data-source="${source}" aria-label="${g.title}を遊ぶ">${svg('play')}${label}</a>`
}
function result(g,source) {
  return `<div class="result"><a href="${g.page}" data-detail="${source}"><img src="${g.cover}.webp" alt=""><span><small>${g.genre}</small>${g.title}</span></a>${quick(g,source)}</div>`
}
function preview(g) {
  const link=current?.id===g.id?'':`<a href="${g.page}" class="btn video" data-detail="trailer">ゲーム紹介</a>`
  const watch=`https://www.youtube.com/watch?v=${g.youtube}`
  show(g.title+' <span class="trailer-label">／ トレーラー</span>',`<iframe class="trailer-player" title="${g.title}のトレーラー"
    src="https://www.youtube-nocookie.com/embed/${g.youtube}?playsinline=1" referrerpolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>
    <div class="actions">${quick(g,'trailer','今すぐ遊ぶ')}${link}</div>
    <a class="trailer-external" href="${watch}" target="_blank" rel="noopener noreferrer">YouTubeで見る ${svg('up')}</a>`,true)
  // 他サイト上の再生開始・完了とは区別する。
  track('trailer_open',gameEvent(g))
}
if(typeof dialog.showModal==='function'){
  all('[data-video]').forEach(link=>link.setAttribute('aria-haspopup','dialog'))
}
const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96))
function search(){
  show('ゲームを検索',`<input type="search" autofocus aria-label="ゲームを検索" placeholder="作品名やジャンルで検索"><div class="matches" aria-live="polite"></div>`)
  const input=$('#panel input')
  function update(){
    const words=normalize(input.value).trim().split(/\s+/)
    const hits=games.filter(g=>{
      const info=normalize([g.full,g.title,g.genre,g.pitch,g.id,g.tags.join(' ')].join(' '))
      return words.every(w=>info.includes(w))
    })
    $('.matches').innerHTML=hits.map(g=>result(g,'search')).join('')||'<p>見つかりませんでした。短い言葉でもう一度お試しください。</p>'
  }
  input.oninput=update
  update()
  input.focus()
}
let saved=new Set(read('saved',[]))
function refreshSaved(){
  all('[data-save]').forEach(btn=>btn.setAttribute('aria-pressed',saved.has(btn.dataset.save)))
  $('[data-panel="saved"]').classList.toggle('has-saved',games.some(g=>saved.has(g.id)))
}
function toggleSaved(g){
  if(saved.has(g.id)) saved.delete(g.id)
  else saved.add(g.id)
  const ok=write('saved',[...saved])
  refreshSaved()
  notify(ok?(saved.has(g.id)?'お気に入りに追加しました':'お気に入りから外しました'):'このブラウザでは保存できません')
  track('favorite_change',{...gameEvent(g),action:saved.has(g.id)?'add':'remove'})
}
function favorites(){
  const list=[...saved].reverse().map(find).filter(Boolean)
  show('お気に入り',list.map(g=>result(g,'saved')).join('')||'<p>気になるゲームのハートを押すと、このブラウザに保存できます。</p><a class="btn" href="/#games" data-dismiss>ゲーム一覧へ</a>')
}
let bag=[]
function randomPick(){
  if(!bag.length)bag=games.filter(g=>g!==current)
  const g=bag.splice(Math.floor(Math.random()*bag.length),1)[0]
  show('おまかせで選んだゲーム',`<a href="${g.page}" data-detail="random"><img src="${g.cover}.webp" alt=""><p><strong>${g.title}</strong> ${svg('up')}<br>${g.pitch}</p></a>
  <div class="actions">${quick(g,'surprise_me','今すぐ遊ぶ')}<button class="btn video" data-panel="random">${svg('dice')}もう一度</button></div>`)
  $('#panel button').focus({preventScroll:true})
}
async function share(){
  const url=production ? $('link[rel="canonical"]').href : location.origin+location.pathname
  const title=current?.title||'YAWATOSHO GAMES'
  const text=(current?.pitch||'図書館は、遊び場だ。')+' '+title
  try{
    if(production&&navigator.share){
      await navigator.share({url,title,text})
      track('share',{method:'native',item_id:current?.id||'home'})
      return
    }
  }catch(e){ if(e.name==='AbortError')return }
  try{
    await navigator.clipboard.writeText(url)
    notify('共有リンクをコピーしました')
    track('share',{method:'copy',item_id:current?.id||'home'})
  }catch{
    show('リンクをコピー',`<input aria-label="共有リンク" readonly value="${url}">`)
    $('#panel input').select()
  }
}

// 作品からの「戻る」と、各タイトル内のポータルリンクの両方に対応。
function fromGame(){
  const from=find(new URLSearchParams(location.search).get('from'))
  const ref=games.find(g=>document.referrer.startsWith(g.url))
  return from||ref
}
function recommend(){
  if(!$('#return'))return
  const from=fromGame()
  const g=from||find(read('last'))
  if(!g)return
  $('#return').hidden=false
  $('#return').innerHTML=`<h2>『${g.title}』の次におすすめ</h2>`+g.next.map(id=>result(find(id),'return')).join('')
  if(from)track('game_return',gameEvent(from))
}
function openGame(a){
  const g=find(a.dataset.play)
  const previous=fromGame()?.id||read('last')
  track('game_open',{...gameEvent(g),game_source:a.dataset.source,previous_game:previous||'none',link_url:a.href,transport_type:'beacon'})
  write('last',g.id)
  if(dialog.open) dialog.close()
}
document.addEventListener('click',e=>{
  const el=e.target.closest('button,a')
  if(!e.composedPath().includes($('.menu')) && $('#nav').classList.contains('open'))menu(false)
  if(!el)return
  const d=el.dataset
  if(d.panel){
    track('portal_tool',{tool:d.panel})
    ;({search,saved:favorites,random:randomPick})[d.panel]()
  }
  if(d.dismiss!==undefined)dialog.close()
  if(d.play)openGame(el)
  if(d.save)toggleSaved(find(d.save))
  if(d.video && !e.defaultPrevented && !e.button && !e.ctrlKey && !e.metaKey &&
     !e.altKey && !e.shiftKey && typeof dialog.showModal==='function'){
    const g=find(d.video)
    if(g?.youtube){
      e.preventDefault()
      preview(g)
    }
  }
  if(d.share!==undefined)share()
  if(d.shot!==undefined){
    const img=el.querySelector('img')
    show(img.alt,`<img src="${img.src}" alt="${img.alt}">`,true)
  }
  if(d.detail){
    const g=games.find(g=>g.page===el.pathname)
    track('select_game',{...gameEvent(g),game_source:d.detail,previous_game:current?.id||read('last')||'none'})
    if(dialog.open)dialog.close()
  }
})
window.addEventListener('pageshow',e=>{
  if(e.persisted) saved=new Set(read('saved',[]))
  refreshSaved()
  recommend()
})
window.addEventListener('storage',e=>{
  if(e.key===prefix+'saved'){saved=new Set(read('saved',[]));refreshSaved()}
})
all('details').forEach(item=>{
  if('#'+item.id===location.hash)item.open=true
  item.ontoggle=()=>{
    if(item.open)track('news_open',{news_id:item.id,news_title:item.querySelector('summary span').lastChild.textContent,news_date:item.querySelector('time').dateTime})
  }
})

function setupHero(){
  const slides=all('.slide')
  const buttons=all('[data-slide]')
  let index=0
  function select(n){
    index=(n+slides.length)%slides.length
    const active=slides[index]
    for(const img of active.querySelectorAll('[data-srcset],[data-src]')){
      if(img.dataset.srcset) img.srcset=img.dataset.srcset
      else img.src=img.dataset.src
      delete img.dataset.srcset
      delete img.dataset.src
    }
    active.classList.add('changed')
    slides.forEach((slide,k)=>{
      slide.hidden=index!==k
      buttons[k].setAttribute('aria-pressed',index===k)
    })
    track('feature_change',gameEvent(find(active.querySelector('[data-play]').dataset.play)))
  }
  buttons.forEach((b,k)=>b.onclick=()=>select(k))
  all('[data-step]').forEach(b=>b.onclick=()=>select(index+Number(b.dataset.step)))
  $('.controls').onkeydown=e=>{
    if(!['ArrowLeft','ArrowRight'].includes(e.key))return
    select(index+(e.key==='ArrowRight'?1:-1))
    buttons[index].focus()
  }
  let start
  $('.hero').addEventListener('touchstart',e=>start=e.touches.length===1?e.touches[0]:null,{passive:true})
  $('.hero').addEventListener('touchend',e=>{
    if(!start)return
    const dx=e.changedTouches[0].clientX-start.clientX
    const dy=e.changedTouches[0].clientY-start.clientY
    if(Math.abs(dx)>Math.max(54,Math.abs(dy)*1.5))select(index+(dx>0?-1:1))
    start=null
  },{passive:true})
}
function setupShelf(){
  const cards=all('#games .card')
  const more=$('#more')
  const filters=all('[data-filter]')
  function filter(tag,expand=false){
    let hits=0
    for(const card of cards){
      const show=tag==='すべて'||find(card.dataset.game).tags.includes(tag)
      if(show)hits++
      card.hidden=!show||(!expand&&tag==='すべて'&&hits>8)
    }
    more.hidden=expand||tag!=='すべて'||hits<=8
    $('#count').textContent=hits+'作品'
    filters.forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===tag))
    history.replaceState({...history.state,tag,expand},'')
  }
  filters.forEach(btn=>btn.onclick=()=>{
    filter(btn.dataset.filter)
    track('game_filter',{filter:btn.dataset.filter})
  })
  more.onclick=()=>{
    filter('すべて',true)
    cards[8].querySelector('a').focus({preventScroll:true})
    cards[8].scrollIntoView({block:'nearest'})
    track('collection_expand')
  }
  filter(filters.some(b=>b.dataset.filter===history.state?.tag)?history.state.tag:'すべて',history.state?.expand)
  $('#library').classList.add('ready')
}
async function daily(){
  const date=today()
  const target=$('#daily a')
  $('#daily time').textContent=date.replaceAll('-','.')
  let entry
  try{
    const {start,puzzles}=await (await fetch('/assets/daily.json')).json()
    entry=puzzles[(Date.parse(date)-Date.parse(start))/86400000]
  }catch{return}
  const shelf=$('.shelf')
  if(entry){
    const [limit,codes]=entry
    target.href=find('tsume').url+'daily/'+date+'/'
    target.innerHTML=limit+'手でそろえる '+svg('right')
    shelf.innerHTML=codes.match(/.../g).map(n=>`<b style="height:${88+Number(n)%13}%">${n}</b>`).join('')
  }else{
    shelf.hidden=true
    target.href=find('tsume').url
    target.innerHTML='問題集で遊ぶ '+svg('right')
    $('#daily h2 span').textContent='問題集'
    $('#daily .label').textContent='PUZZLE CHALLENGE'
    $('nav a[href="/#daily"]').textContent='パズルに挑戦'
  }
}
if($('.hero')){
  setupHero()
  setupShelf()
  daily()
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)daily()})
  const midnight=()=>setTimeout(()=>{daily();midnight()},86400000-(Date.now()+32400000)%86400000+500)
  midnight()
}
