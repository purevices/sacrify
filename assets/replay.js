// Films replay.html into replay.webp: node assets/replay.js. It needs ffmpeg and about half a minute.
const fs = require('fs'), os = require('os'), path = require('path'), { spawn, execFileSync } = require('child_process')
const program = ['C:/Program Files (x86)', 'C:/Program Files'].map(p => p + '/Microsoft/Edge/Application/msedge.exe').find(p => fs.existsSync(p))
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sacrify-')), page = path.join(dir, 'replay.html'), list = ['ffconcat version 1.0']
const wait = ms => new Promise(go => setTimeout(go, ms))
// Tries again for a few seconds, because the browser needs a moment.
const until = async get => { for (let i = 0; i < 100; i++) { try { const got = await get(); if (got) return got } catch {} await wait(100) } throw Error('the browser did not answer') }
fs.writeFileSync(page, fs.readFileSync(path.join(__dirname, 'replay.html'), 'utf8').replace('PIECES', fs.readFileSync(path.join(__dirname, 'pieces.rgba')).toString('base64')))
const edge = spawn(program, ['--headless=new', '--disable-gpu', '--remote-debugging-port=0', '--user-data-dir=' + path.join(dir, 'edge'), 'file:///' + page.replace(/\\/g, '/')], { stdio: 'ignore' })
;(async () => {
  const port = await until(() => fs.readFileSync(path.join(dir, 'edge/DevToolsActivePort'), 'utf8').split('\n')[0])
  const tab = await until(async () => (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find(t => t.url.endsWith('replay.html')))
  const line = new WebSocket(tab.webSocketDebuggerUrl); await new Promise(go => line.onopen = go)
  const ask = expression => new Promise(go => { line.onmessage = m => go(JSON.parse(m.data).result.result.value); line.send(JSON.stringify({ id: 1, method: 'Runtime.evaluate', params: { expression, awaitPromise: true, returnByValue: true } })) })
  await until(() => ask('!!window.film')); await ask('film.ready')
  const { times, length } = await ask('({ times: film.times, length: film.length })')
  for (const [i, t] of times.entries()) {
    fs.writeFileSync(path.join(dir, i + '.png'), Buffer.from(await ask(`film.draw(${t}), picture.toDataURL().split(',')[1]`), 'base64'))
    list.push(`file ${i}.png`, `duration ${((times[i + 1] ?? length) - t) / 1000}`)
  }
  // ffmpeg forgets how long the last picture stays, unless it comes twice.
  fs.writeFileSync(path.join(dir, 'list.txt'), [...list, `file ${times.length - 1}.png`, ''].join('\n'))
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-i', path.join(dir, 'list.txt'), '-fps_mode', 'vfr', '-c:v', 'libwebp_anim', '-pix_fmt', 'bgra', '-lossless', '1', '-q:v', '60', '-compression_level', '3', '-loop', '0', path.join(__dirname, 'replay.webp')])
  console.log('replay.webp', fs.statSync(path.join(__dirname, 'replay.webp')).size, 'from', times.length, 'pictures')
})().catch(e => { console.error(e.message); process.exitCode = 1 }).finally(async () => { edge.kill(); await wait(500); fs.rmSync(dir, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 }) })
