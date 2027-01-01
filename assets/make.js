// Draws icon.svg into sacrify.ico and logo.rgba, and takes the pictures in pictures.html and banner.html: node assets/make.js
const fs = require('fs'), os = require('os'), path = require('path'), { execFileSync } = require('child_process')
// The Edge that comes with Windows does the drawing.
const program = ['C:/Program Files (x86)', 'C:/Program Files'].map(p => p + '/Microsoft/Edge/Application/msedge.exe').find(p => fs.existsSync(p))
const edge = (...words) => execFileSync(program, ['--headless=new', '--disable-gpu', '--allow-file-access-from-files', '--user-data-dir=' + path.join(dir, 'edge'), '--virtual-time-budget=20000', ...words], { maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'] }).toString()
const address = file => 'file:///' + file.replace(/\\/g, '/')
const svg = fs.readFileSync(path.join(__dirname, 'icon.svg'), 'utf8')
// The knight is a bit larger on small icons, where every pixel counts.
const large = svg.replace('translate(-26 2)', 'translate(512 512) scale(1.16) translate(-538 -510)')
const sizes = [16, 20, 24, 32, 40, 48, 64, 128, 256], all = [...sizes, 40]
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sacrify-')), page = path.join(dir, 'page.html')
fs.writeFileSync(page, `<body><script>(async () => {
  const out = []
  for (const s of ${JSON.stringify(all)}) {
    const im = new Image(); im.src = 'data:image/svg+xml;base64,' + (s < 48 ? '${Buffer.from(large).toString('base64')}' : '${Buffer.from(svg).toString('base64')}'); await im.decode()
    const c = document.createElement('canvas'); c.width = c.height = s; const x = c.getContext('2d'); x.drawImage(im, 0, 0, s, s)
    out.push([...x.getImageData(0, 0, s, s).data].map(b => b.toString(16).padStart(2, '0')).join(''), c.toDataURL('image/png').split(',')[1])
  }
  document.body.innerHTML = '<pre>' + out.join('|') + '</pre>'
})()</script>`)
const parts = edge('--dump-dom', address(page)).match(/<pre>([^<]+)/)[1].split('|')
fs.writeFileSync(path.join(__dirname, 'logo.rgba'), Buffer.from(parts[sizes.length * 2], 'hex'))
const images = sizes.map((s, i) => {
  if (s === 256) return Buffer.from(parts[i * 2 + 1], 'base64')
  // Up to 128 pixels as a bitmap: from the bottom up, blue first, and an empty mask.
  const px = Buffer.from(parts[i * 2], 'hex'), head = Buffer.alloc(40), rows = Buffer.alloc(s * s * 4), mask = Buffer.alloc(Math.ceil(s / 32) * 4 * s)
  head.writeUInt32LE(40, 0); head.writeInt32LE(s, 4); head.writeInt32LE(s * 2, 8); head.writeUInt16LE(1, 12); head.writeUInt16LE(32, 14)
  for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) {
    const a = ((s - 1 - y) * s + x) * 4, b = (y * s + x) * 4
    rows[b] = px[a + 2]; rows[b + 1] = px[a + 1]; rows[b + 2] = px[a]; rows[b + 3] = px[a + 3]
  }
  return Buffer.concat([head, rows, mask])
})
const head = Buffer.alloc(6 + 16 * sizes.length); head.writeUInt16LE(1, 2); head.writeUInt16LE(sizes.length, 4)
let at = head.length
sizes.forEach((s, i) => {
  const o = 6 + i * 16
  head[o] = head[o + 1] = s & 255; head.writeUInt16LE(1, o + 4); head.writeUInt16LE(32, o + 6); head.writeUInt32LE(images[i].length, o + 8); head.writeUInt32LE(at, o + 12)
  at += images[i].length
})
fs.writeFileSync(path.join(__dirname, 'sacrify.ico'), Buffer.concat([head, ...images]))
// The page has to lie here while its picture is taken, for its fonts and the logo.
const pictures = path.join(__dirname, 'pictures-now.html')
fs.writeFileSync(pictures, fs.readFileSync(path.join(__dirname, 'pictures.html'), 'utf8').replace('PIECES', fs.readFileSync(path.join(__dirname, 'pieces.rgba')).toString('base64')))
for (const [part, size, file] of [['dialog', '986,624', 'dialog.png'], ['strip', '986,116', 'banner.png']]) {
  edge('--window-size=' + size, '--force-device-scale-factor=1', '--screenshot=' + path.join(__dirname, '../installer', file), address(pictures) + '#' + part)
}
fs.rmSync(pictures)
// The banner of the README, and the cards for the profile page of purevices, which is another repository.
fs.mkdirSync(path.join(__dirname, '../release'), { recursive: true })
for (const [part, size, folder] of [['banner', '1600,474', '.'], ['banner-mobile', '1000,440', '.'], ['card', '1600,316', '../release'], ['card-mobile', '1000,342', '../release']]) {
  const png = path.join(dir, part + '.png')
  edge('--window-size=' + size, '--force-device-scale-factor=1', '--screenshot=' + png, address(path.join(__dirname, 'banner.html')) + '#' + part)
  fs.writeFileSync(page, `<body><canvas id="c"></canvas><img src="data:image/png;base64,${fs.readFileSync(png).toString('base64')}" onload="c.width = this.width; c.height = this.height; c.getContext('2d').drawImage(this, 0, 0); document.body.textContent = c.toDataURL('image/webp', .92)">`)
  fs.writeFileSync(path.join(__dirname, folder, part + '.webp'), Buffer.from(edge('--dump-dom', address(page)).match(/image\/webp;base64,([^<]+)/)[1], 'base64'))
}
fs.rmSync(dir, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 })
console.log('sacrify.ico', at, 'logo.rgba', parts[sizes.length * 2].length / 2)
