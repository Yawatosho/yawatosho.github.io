// 依存なし。生成後のファイルを配信前に検査する。
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { games, legacy, featured } from './games.mjs'

const text = file => readFileSync(file, 'utf8')
const base = 'https://yawatosho.github.io'
const site = text('sitemap.xml')
const home = text('index.html')
const catalog = JSON.parse(home.match(/id="catalog">(.+?)<\/script>/)[1])
const paths = ['/', '/news.html', ...catalog.map(g => g.page)]
const trailers = catalog.filter(g=>g.youtube)
assert.equal(new Set(trailers.map(g=>g.youtube)).size, trailers.length)
const archived = new Map(legacy.map(g=>['/games/'+g.id+'/', g]))
assert.equal(catalog.length, games.length)
assert.equal(new Set(catalog.map(g=>g.url)).size, games.length)
assert.equal(new Set(featured).size, featured.length)
for (const path of [...paths,...archived.keys()]) {
  const file = '.' + path + (path.endsWith('/') ? 'index.html' : '')
  const html = text(file)
  const old = archived.get(path)
  assert.equal(site.includes('<loc>'+base+path+'</loc>'), !old, path)
  assert.equal(html.includes('content="noindex"'), Boolean(old), path)
  assert.deepEqual(JSON.parse(html.match(/id="catalog">(.+?)<\/script>/)[1]),catalog)
  for(const url of archived.keys()) assert(!html.includes('href="'+url+'"'),path)
  if(old) assert(html.includes('href="https://yawatosho.hateblo.jp/'+old.blog+'"'),path)
  assert(html.includes('rel="canonical" href="'+base+path+'"'), path)
  assert.equal(html.match(/<h1\b/g)?.length, 1, path)
  const schema = JSON.parse(html.match(/type="application\/ld\+json">(.+?)<\/script>/)[1])
  assert.equal(schema.url, base+path)
  if(path==='/') assert.deepEqual(schema.mainEntity.itemListElement.map(item=>item.url),catalog.map(g=>base+g.page))
  const og = html.match(/property="og:image" content="(.+?)"/)[1]
  assert(og.startsWith(base+'/assets/') && existsSync('.'+new URL(og).pathname), og)
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1])
  assert.equal(new Set(ids).size, ids.length, path)
  for (const [,link] of html.matchAll(/(?:href|src|srcset)="([^"]+)"/g)){
    if (link.startsWith('#')) assert(ids.includes(link.slice(1)), file+' '+link)
    else if (link.startsWith('/#')) assert(home.includes('id="'+link.slice(2)+'"'), link)
    else if (!link.startsWith('https://')){
      const [localPath] = link.split(/[?#]/)
      const target = localPath.startsWith('/') ? '.'+localPath : resolve(dirname(file), localPath)
      assert(existsSync(target), file+' '+link)
    }
  }
  for(const [,id,href] of html.matchAll(/data-video="([^"]+)"[^>]*href="([^"]+)"/g)){
    const g = trailers.find(g=>g.id===id)
    assert(g && href==='https://www.youtube.com/watch?v='+g.youtube, file+' '+href)
  }
  assert(!/<iframe\b[^>]*youtube/i.test(html), file+' loads YouTube without interaction')
  for(const [,id,href] of html.matchAll(/data-play="([^"]+)"[^>]*href="([^"]+)"/g)){
    const g = catalog.find(g=>g.id===id)
    assert(g && href.split('#')[0]===g.url, file+' '+href)
  }
}
for (const g of catalog) {
  const source=games.find(s=>s.id===g.id)
  assert.equal(source.title,g.title)
  assert.equal(g.url,base+'/'+(source.path||source.id)+'/')
  assert(home.includes('href="'+g.page+'"') && home.includes('href="'+g.url+'"'), g.id)
  assert(g.next.length>=2 && !g.next.includes(g.id) && new Set(g.next).size===g.next.length)
  assert(site.includes('<loc>'+g.url+'</loc>'))
  assert.equal(g.youtube,source.youtube)
  const page = text('.'+g.page+'index.html')
  assert.equal(page.includes('data-video="'+g.id+'"'), Boolean(g.youtube),g.page)
  if (g.youtube) assert.match(g.youtube,/^[A-Za-z0-9_-]{11}$/)
}
const daily = JSON.parse(text('assets/daily.json'))
for (const [moves,books] of daily.puzzles){
  assert(moves>0 && /^\d{30}$/.test(books) && new Set(books.match(/.../g)).size===10)
}
const end=new Date(Date.parse(daily.start)+(daily.puzzles.length-1)*86400000).toISOString().slice(0,10)
console.log('OK · '+paths.length+' pages · '+games.length+' game URLs · '+archived.size+' unlisted pages · '+daily.puzzles.length+' daily layouts through '+end)
