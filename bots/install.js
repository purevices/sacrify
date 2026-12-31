// Copies the engines and opening books out of a ChessHv3 download, and nothing else of it.
//   node bots/install.js <ChessHv3 folder> dist/bots
// They were made for a browser, so a few lines about where their files are get changed on the way.
const fs = require('fs'), path = require('path')
const [from, to] = process.argv.slice(2)
if (!from || !to) { console.error('usage: node bots/install.js <ChessHv3 folder> <bots folder>'); process.exit(1) }
fs.mkdirSync(to, { recursive: true })
const copy = (a, b = path.basename(a)) => fs.copyFileSync(path.join(from, a), path.join(to, b))

for (const f of ['stockfish6.js', 'stockfish11.js', 'stockfish19.js', 'stockfish19.wasm', 'lozza.js', 'komodo.wasm', 'torch.wasm',
  'maia3/maia3-5m.onnx', 'maia3/all_moves.json', 'ort/ort.wasm.min.js', 'ort/ort-wasm-simd.wasm']) copy('lib/' + f)
for (const f of fs.readdirSync(path.join(from, 'book'))) if (f.endsWith('.bin')) copy('book/' + f)

const change = (name, out, pairs) => {
  let t = fs.readFileSync(path.join(from, 'lib', name), 'utf8')
  for (const [a, b] of pairs) {
    if (!t.includes(a)) throw new Error(`${name} has changed: "${a}" is missing`)
    t = t.replaceAll(a, b)
  }
  fs.writeFileSync(path.join(to, out), t)
}
const outside = 'globalThis.self = globalThis; globalThis.postMessage = () => {}; '
for (const n of ['komodo', 'torch']) change(n + '.js', n + '.js', [
  ['const EXTENSION_ID = "chesshV3ID"', outside],
  [`\`chrome-extension://\${EXTENSION_ID}/lib/${n}.wasm\``, `require("path").join(__dirname, "${n}.wasm")`],
])
// Komodo would look for a book of its own that isn't there.
let k = fs.readFileSync(path.join(to, 'komodo.js'), 'utf8')
k = k.replaceAll('`chrome-extension://${EXTENSION_ID}/book/books.bin`', '""').replaceAll('fetch(bookUrl)', 'Promise.reject()').replaceAll('console.clear()', '')
fs.writeFileSync(path.join(to, 'komodo.js'), k)
change('wukong.js', 'wukong-engine.js', [['let engine = null;', 'module.exports = Wukong; const self = {}; let engine = null;']])
change('chess_min.js', 'chess-rules.js', [['let Chess = function', 'module.exports = r => new Chess(r); let Chess = function']])
change('maia3/maia3-tokenizer.js', 'maia-tokens.js', [["const TAG_TOK =", "const Chess = function (fen) { return require('./chess-rules.js')(fen) }\nmodule.exports = { tokenizeBoard, getHistoricalTokens, getLegalMovesMask, indexToUci }\nconst TAG_TOK ="]])
for (const f of ['maia.js', 'wukong.js']) fs.copyFileSync(path.join(__dirname, f), path.join(to, f))
// Its own copy, so the bots keep working whatever happens to the one on this computer.
fs.copyFileSync(process.execPath, path.join(to, 'node.exe'))
console.log('installed in ' + path.resolve(to))
