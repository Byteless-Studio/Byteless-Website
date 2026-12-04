// Opens the phone menu at 390px in headless Edge/Chrome and fails unless the panel covers the screen.
// Run with `npm run check:mobile` (builds first). Screenshots go to ./shots for a look before pushing.
import { spawn, execFileSync } from 'node:child_process'
import { writeFileSync, mkdirSync, existsSync, rmSync } from 'node:fs'
import { resolve } from 'node:path'

const browser = [
  process.env.BROWSER_BIN,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
].find((p) => p && existsSync(p))
if (!browser) throw new Error('No Edge or Chrome found; set BROWSER_BIN')

const port = 4199
const pages = ['/', '/portfolio', '/portfolio/turk-editor']
// Same-origin wrapper: the browser's headless window can't go below ~500px, so the site runs in a 390px iframe.
const wrapper = (path) => `<!doctype html><body style="margin:0;background:#888">
<iframe id="f" src="${path}" style="width:390px;height:844px;border:0;display:block"></iframe><pre id="result">pending</pre>
<script>
const f = document.getElementById('f'), wait = (ms) => new Promise((r) => setTimeout(r, ms));
f.onload = async () => {
  await wait(800); const d = f.contentDocument, w = f.contentWindow;
  w.scrollTo(0, 600); await wait(300);
  d.querySelector('button[aria-controls="mobile-nav"]').click(); await wait(300);
  const nav = d.getElementById('mobile-nav'), r = nav.getBoundingClientRect(), bg = w.getComputedStyle(nav).backgroundColor;
  const ok = r.top <= 64 && r.bottom >= w.innerHeight - 1 && bg === 'rgb(255, 255, 255)';
  document.getElementById('result').textContent = (ok ? 'PASS' : 'FAIL') + ' top=' + r.top + ' bottom=' + r.bottom + ' vh=' + w.innerHeight + ' bg=' + bg;
};
</script>`

const server = spawn('npx', ['vite', 'preview', '--port', String(port), '--strictPort'], { shell: true, stdio: 'ignore' })
let failed = false
try {
  for (let i = 0; i < 50; i++) {
    try { if ((await fetch(`http://localhost:${port}/`)).ok) break } catch {}
    await new Promise((r) => setTimeout(r, 200))
  }
  mkdirSync('shots', { recursive: true })
  for (const [i, path] of pages.entries()) {
    const file = `_menucheck${i}.html`
    writeFileSync(`dist/${file}`, wrapper(path))
    const url = `http://localhost:${port}/${file}`
    const flags = ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--virtual-time-budget=6000']
    const dom = execFileSync(browser, [...flags, '--dump-dom', url], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })
    const result = dom.match(/<pre id="result">([^<]*)/)?.[1] ?? 'FAIL no result'
    const shot = resolve('shots', `menu${path === '/' ? '_home' : path.replaceAll('/', '_')}.png`)
    execFileSync(browser, [...flags, '--window-size=400,860', `--screenshot=${shot}`, url], { stdio: 'ignore' })
    rmSync(`dist/${file}`)
    console.log(`${result.startsWith('PASS') ? 'ok  ' : 'FAIL'} ${path}  ${result}  ${shot}`)
    if (!result.startsWith('PASS')) failed = true
  }
} finally {
  server.kill()
  if (process.platform === 'win32') try { execFileSync('taskkill', ['/pid', String(server.pid), '/T', '/F'], { stdio: 'ignore' }) } catch {}
}
process.exit(failed ? 1 : 0)
