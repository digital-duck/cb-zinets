// Phone-layout and offline checks against the built site in dist/.
//   npm run test:mobile                      build, then run every part
//   node scripts/test_mobile.mjs layout      run some parts on the current dist/
// The parts are independent and run at the same time, each with its own server
// and browser context. Needs Chromium: npx playwright install chromium
import assert from 'node:assert/strict'
import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const DIST = path.join(ROOT, 'dist')
const BASE = `/${path.basename(ROOT)}/`
const catalog = JSON.parse(fs.readFileSync(path.join(DIST, 'domains/catalog.json'), 'utf8'))
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.woff': 'font/woff' }

// A phrase with an English book and several English character pages.
const parse = f => {
  const m = f.match(/^output\/([^./]+)\.([^/]+)\/([^/]+)\/html\/(.+)$/)
  return m && { level: m[1], lang: m[2], model: m[3], name: m[4] }
}
const enSonnet = d => d.generated_concepts.filter(c => { const x = parse(c.file); return x?.lang === 'en' && x.model === 'sonnet' })
const exists = f => fs.existsSync(path.join(DIST, f))
const D = catalog.find(d => d.has_navigator && d.capstone && enSonnet(d).length >= 6
  && exists(`domains/${d.id}/output/intro.en/sonnet/html/book_${d.capstone}.html`)
  && enSonnet(d).some(c => [...c.name].length === 1 && exists(`concepts/intro.en/sonnet/concept_${c.name}.html`)))
assert(D, 'no phrase with an English book and character pages in the catalog')
const CHAR = enSonnet(D).find(c => [...c.name].length === 1 && exists(`concepts/intro.en/sonnet/concept_${c.name}.html`)).name
const BOOK = `${BASE}domains/${D.id}/output/intro.en/sonnet/html/book_${D.capstone}.html`
const url = rel => rel.split('/').map(encodeURIComponent).join('/')

// Like GitHub Pages: 10-minute browser caching and real 404s. A test can take
// it down, slow it, make one path fail or replace a page.
async function serve() {
  const s = { down: false, delay: 0, replace: {}, failAfter: Infinity, hits: [] }
  const server = http.createServer(async (req, res) => {
    const reqUrl = decodeURIComponent(req.url.split('?')[0])
    if (s.down || s.hits.length >= s.failAfter) return req.socket.destroy()
    s.hits.push(reqUrl)
    if (s.delay && /\/(domains|concepts)\//.test(reqUrl)) await new Promise(r => setTimeout(r, s.delay))
    const file = path.join(DIST, reqUrl.slice(BASE.length) || 'index.html')
    if (!reqUrl.startsWith(BASE) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end('not found') }
    const body = s.replace[reqUrl] ?? fs.readFileSync(file)
    res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream', 'cache-control': 'max-age=600' })
    res.end(body)
  })
  await new Promise(r => server.listen(0, '127.0.0.1', r))
  s.origin = `http://127.0.0.1:${server.address().port}`
  s.url = s.origin + BASE
  s.close = () => { server.closeAllConnections(); server.close() }
  return s
}

const WAIT_MS = 8000
const phone = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }
const noSideScroll = p => p.evaluate(w => document.documentElement.scrollWidth <= w, p.viewportSize().width)
const view = p => p.locator('.cb-ide-layout').getAttribute('data-view')
const tab = (p, v) => p.locator(`.cb-view-bar [data-view=${v}]`).tap()
const graph = p => p.frames().find(f => f.url().includes('/graph.html'))

async function openPhrase(p, s) {
  await p.goto(`${s.url}#/domain/${encodeURIComponent(D.id)}`)
  await p.waitForFunction(() => {
    const w = document.querySelector('.cb-graph-viewer__frame')?.contentWindow
    return w?.document?.documentElement?.classList.contains('cb-narrow') && w.__cb_network?.getScale() >= 0.6
  })
}
// Tap a node where it is drawn, like a finger would.
async function tapNode(p, id) {
  const f = await p.locator('.cb-graph-viewer__frame').boundingBox()
  const at = await graph(p).evaluate(n => {
    const c = window.__cb_network.canvasToDOM(window.__cb_network.getPosition(n))
    const r = document.getElementById('graph-container').getBoundingClientRect()
    return { x: c.x + r.x, y: c.y + r.y }
  }, id)
  assert(at.x > 0 && at.x < f.width && at.y > 0 && at.y < f.height, `${id} is not on screen`)
  await p.touchscreen.tap(f.x + at.x, f.y + at.y)
}
// The page shown on the right: its address, and that it has text.
async function shownPage(p, part) {
  await p.waitForFunction(x => {
    const f = document.querySelector('.cb-ide-content__frame')
    return f && decodeURIComponent(f.src).includes(x) && f.contentDocument?.readyState === 'complete' && f.contentDocument.body.innerText.trim().length > 20
  }, part)
}

const PARTS = {
  async layout({ browser, s }) {
    const p = await (await browser.newContext(phone)).newPage()
    await p.goto(s.url)
    await p.locator('.cb-home-link').first().waitFor()
    assert(await noSideScroll(p), 'home page scrolls sideways')
    assert(!(await p.locator('a[href="#/settings"]').isVisible()), 'Settings is visible')
    assert(!(await p.locator('#cb-phrase-input').isVisible()), 'the build-a-graph form is visible')
    assert.equal(await p.locator('.cb-home-link').first().evaluate(a => a.scrollWidth <= a.clientWidth + 1), true, 'a phrase name is cut off')
    // The check above must be able to fail.
    await p.evaluate(() => { document.querySelector('.cb-header__logo').style.minWidth = '600px' })
    assert(!(await noSideScroll(p)), 'overflow check does not detect a wide header')

    await openPhrase(p, s)
    assert.equal(await view(p), 'graph')
    assert(await noSideScroll(p), 'phrase page scrolls sideways')
    // Every node is on screen and none overlaps.
    const fits = await graph(p).evaluate(() => {
      const net = window.__cb_network
      const width = document.getElementById('graph-container').clientWidth
      return window.__cb_RAW.nodes.every(n => {
        const b = net.getBoundingBox(n.id)
        return net.canvasToDOM({ x: b.left, y: 0 }).x >= 0 && net.canvasToDOM({ x: b.right, y: 0 }).x <= width
      })
    })
    assert(fits, 'the graph does not fit the screen')

    await tapNode(p, D.capstone)
    await p.waitForFunction(() => document.querySelector('.cb-ide-layout').dataset.view === 'read')
    await shownPage(p, `book_${D.capstone}`)
    assert.equal((await p.locator('.cb-ide-content__frame').boundingBox()).width, 390)
    assert(await noSideScroll(p), 'book page scrolls sideways')
    assert.equal(await p.locator('.cb-author-only:visible').count(), 0, 'authoring controls visible')

    await p.goBack()
    assert.equal(await view(p), 'graph')
    // Choosing a node moves the graph; Re-Center puts it back.
    await p.locator('.cb-graph-topbar__recenter').tap()
    await p.waitForTimeout(300)
    await tapNode(p, CHAR)
    await shownPage(p, `concept_${CHAR}`)
    assert.equal(await view(p), 'read')
    await tab(p, 'graph')
    assert.equal(await view(p), 'graph')

    // Desktop: side by side, all controls, no phone bars.
    const w = await (await browser.newContext({ viewport: { width: 1280, height: 800 } })).newPage()
    await w.goto(`${s.url}#/domain/${encodeURIComponent(D.id)}`)
    await w.locator('.cb-gen-bar').waitFor()
    assert.equal(await w.locator('.cb-narrow-only:visible').count(), 0)
    assert.equal(await w.locator('.cb-ide-gutter').isVisible(), true)
    assert.equal(await w.locator('.cb-ide-left').isVisible(), true)
  },

  async libs({ browser, s }) {
    const context = await browser.newContext(phone)
    const external = []
    // Stroke data is fetched at run time (the animation needs a network); scripts must not be.
    await context.route(u => u.origin !== s.origin && u.protocol.startsWith('http'), r => {
      if (!r.request().url().includes('hanzi-writer-data')) external.push(r.request().url())
      return r.abort()
    })
    const p = await context.newPage()
    await p.goto(s.origin + url(BOOK))
    await p.waitForSelector('body')
    const f = await context.newPage()
    await f.goto(`${s.origin}${url(`${BASE}concepts/intro.en/sonnet/concept_${CHAR}.html`)}`)
    assert.equal(await f.evaluate(() => typeof window.HanziWriter), 'function', 'stroke-order library is not loaded')
    const g = await context.newPage()
    await g.goto(`${s.url}#/domain/${encodeURIComponent(D.id)}`)
    await g.waitForFunction(() => document.querySelector('.cb-graph-viewer__frame')?.contentWindow?.__cb_network)
    assert.deepEqual(external, [])
  },

  async offline({ browser, s }) {
    const context = await browser.newContext(phone)
    const p = await context.newPage()
    await p.goto(s.url)
    await p.waitForFunction(() => navigator.serviceWorker.controller)
    const cdp = await context.newCDPSession(p)
    const { installabilityErrors } = await cdp.send('Page.getInstallabilityErrors')
    // Incognito-like test contexts always report `in-incognito`.
    assert.deepEqual(installabilityErrors.map(e => e.errorId).filter(e => e !== 'in-incognito'), [])
    assert((await cdp.send('Page.getAppManifest')).url.endsWith(`${BASE}manifest.webmanifest`))

    // Offline without a download: the phrase list works, an unsaved page says so.
    s.down = true
    await p.reload()
    await p.locator('.cb-home-link').first().waitFor()
    await p.goto(`${s.url}#/domain/${encodeURIComponent(D.id)}`)
    await p.waitForFunction(() => document.querySelector('.cb-graph-viewer__frame')?.contentDocument?.body?.hasAttribute('data-cb-offline'))
    s.down = false

    // The pages of one language: graphs, shared character pages, phrase books.
    const pages = new Set()
    for (const d of catalog) {
      if (d.has_navigator) pages.add(`${BASE}domains/${d.id}/output/graph.html`)
      for (const e of [...d.generated_concepts, ...d.books]) {
        const x = e.file && parse(e.file)
        if (!x || x.lang !== 'en' || x.model === 'default') continue
        pages.add(x.name.startsWith('concept_')
          ? `${BASE}concepts/${x.level}.en/${x.model}/${x.name}`
          : `${BASE}domains/${d.id}/${e.file}`)
      }
    }
    const published = [...pages].filter(u => exists(u.slice(BASE.length)))
    assert(published.length > 500, `only ${published.length} pages to save`)

    // Interrupted download, then resume.
    await p.goto(s.url)
    const button = p.locator('.cb-home-tools__download')
    const status = p.locator('.cb-home-tools__status')
    await button.waitFor()
    const cut = Math.min(200, Math.floor(published.length / 3))
    s.failAfter = s.hits.length + cut
    await button.tap()
    await p.waitForFunction(() => /Incomplete/i.test(document.querySelector('.cb-home-tools__status').textContent))
    s.failAfter = Infinity
    s.hits.length = 0
    await button.tap()
    await p.waitForFunction(() => /^Saved/.test(document.querySelector('.cb-home-tools__status').textContent), null, { timeout: 120000 })
    const fetched = s.hits.filter(u => u.endsWith('.html')).length
    assert(fetched < published.length - Math.floor(cut / 2) && fetched > 0, `resume fetched ${fetched} of ${published.length}`)

    // Airplane mode: every page, then one phrase by hand.
    s.down = true
    const missing = await p.evaluate(async urls => {
      const bad = []
      await Promise.all(urls.map(async u => { const r = await fetch(u).catch(() => null); if (!r?.ok || !(await r.text()).includes('</html>')) bad.push(u) }))
      return bad
    }, published.map(u => s.origin + url(u)))
    assert.deepEqual(missing, [])
    await p.reload()
    await p.locator('.cb-home-link').first().waitFor()
    assert.match(await status.textContent(), /^Saved/)
    await openPhrase(p, s)
    await tapNode(p, D.capstone)
    await shownPage(p, `book_${D.capstone}`)
    await tab(p, 'graph')
    await p.locator('.cb-graph-topbar__recenter').tap()
    await p.waitForTimeout(300)
    await tapNode(p, CHAR)
    // Offline the page comes from the shared copy.
    await shownPage(p, `concept_${CHAR}`)
    s.down = false

    // A published correction shows at once; a slow network falls back to the saved page.
    const target = BOOK
    const f = await context.newPage()
    const fixed = t => fs.readFileSync(path.join(DIST, target.slice(BASE.length)), 'utf8').replace('<main>', `<main><p id="fix">${t}</p>`)
    const fixText = () => f.locator('#fix').textContent()
    for (const t of ['first', 'second']) {
      s.replace[target] = fixed(t)
      await f.goto(s.origin + url(target))
      assert.equal(await fixText(), t)
    }
    s.replace[target] = fixed('third')
    s.delay = 8000
    const start = Date.now()
    await f.goto(s.origin + url(target), { waitUntil: 'commit' })
    const waited = Date.now() - start
    assert(waited >= 3500 && waited < 7000, `slow network: waited ${waited} ms`)
    assert.equal(await fixText(), 'second')
  },
}

const names = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(PARTS)
const unknown = names.filter(n => !PARTS[n])
if (unknown.length) throw new Error(`Unknown part: ${unknown}. Parts: ${Object.keys(PARTS)}`)
const launched = await chromium.launch()
const browser = {
  async newContext(options) {
    const context = await launched.newContext(options)
    context.setDefaultTimeout(WAIT_MS)
    return context
  },
}
const results = await Promise.all(names.map(async name => {
  const s = await serve()
  const start = Date.now()
  let error = null
  try { await PARTS[name]({ browser, s }) } catch (e) { error = e }
  s.close()
  console.log(`${error ? 'FAIL' : 'ok  '} ${name} (${((Date.now() - start) / 1000).toFixed(1)} s)`)
  if (error) console.log(error.stack)
  return !error
}))
await launched.close()
process.exit(results.every(Boolean) ? 0 : 1)
