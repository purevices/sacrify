// Gets the engines and opening books of the bots from where they are published, and makes them fit this app.
//   node scripts/install.js <bots folder>
// It says how far it is with `got <bytes> <all bytes>`, and in the end `done` or `failed <why>`.
const fs = require('fs'), path = require('path'), crypto = require('crypto')
const SOURCE = 'https://raw.githubusercontent.com/Red-Eric/ChessHv3/cee58f23a96dd1a9c0a2c8d81bbf889ba3fc0622/'

// Where each file is, how many bytes it has, and their SHA-256. Nothing else gets in.
const FILES = [
  ['lib/komodo.js', 177180, '0328089cfc4a2495a4b3de9d7a76501bef5d8c58156df04de5e53ca8bd4b4363'],
  ['lib/komodo.wasm', 16274399, 'f9705e0e05da5cad30ca172aae5190d540960dede5e9e2036958b0d2fec2cd61'],
  ['lib/torch.js', 326507, '6dc027672bf82a1f89287bbe639a1b4ffe352efe8a6257de1d9d376f403ef282'],
  ['lib/torch.wasm', 26207843, '2d96af571b9560b090bd006799a43a48e1c403d113876a9489323fae4f3b73b7'],
  ['lib/maia3/maia3-5m.onnx', 21197936, 'a089274b03278ec064ff59a47c54e1bec2e1d1c6c8c878a226e697e0651487e6'],
  ['lib/maia3/maia3-tokenizer.js', 4287, '966d834d54609f2b714cdad2c2180761bb414df83add96842620c2a3e46d5ff2'],
  ['lib/maia3/all_moves.json', 35072, '0f3a5964c992c7a3cab2b408ee73906c7642c1f5e52d88fd35d199308dda17ef'],
  ['lib/ort/ort.wasm.min.js', 166355, '1a0d3d3205155ddf9bf22676301540ec702ed304fc04b3062fbf003248975d27'],
  ['lib/ort/ort-wasm-simd.wasm', 10014674, '9bd07bababc65f53d061f457233eeae501be7ceb8a2adb9eef52d87fe776d865'],
  ['lib/chess_min.js', 26325, 'c8c43faa25d216ebd233451fc1c04d527cbcba15a642f915c7cea2293342b7c3'],
  ['lib/stockfish19.js', 44716, '9ab1f7ac0b3e9938388983a7a5343bfd30fc44bfee60eb52a1b1da60dce23840'],
  ['lib/stockfish19.wasm', 1787571, '57ac2d72312aba346760e3f173f687a8c211208e97a87268436f7f0e10bb5387'],
  ['lib/stockfish11.js', 4831849, 'd0e3adb934c76c224641e0346454b2397cece80049bacfa75d158e510d607cd0'],
  ['lib/stockfish6.js', 3290658, '5ab6d84674a866a4eaf77dd72f548f9527a8ac00cb4b6ffcb0e32f635928833a'],
  ['lib/lozza.js', 919989, 'aedd0c484bdd822c225cb604ccbc732282c7a6f475e0e82b85542d6e1c5711b2'],
  ['lib/wukong.js', 90044, 'd5a43c5824d8aced7f7c793173c1e59c091dee9fbb063d9da3637177cc8671ba'],
  ['book/tal.bin', 2062464, '2e7923a363a4d24fa10cda6991dc5c289cde57d536b358b45b29a157690c9c04'],
  ['book/gambit.bin', 8407936, 'f2dddc37343b155624fddb08a7743965e806b717ac87985f887643e126119f14'],
  ['book/kasparov.bin', 1617072, '06e06f3b061f31002a58a39ddf26a9fd5064b827522b06cedde25198d54d9d45'],
  ['book/fischer.bin', 1728896, '1b8bc31b15a135c0cef705e633524583cea304f4c44cf705bb7b0a58d0be1279'],
  ['book/karpov.bin', 2287088, 'aed5d14526826482414ae9a8334cf84ee812de6da01e9f50ad14b48d3ebd7668'],
  ['book/komodo.bin', 9250016, 'd819575232ac8acb0ea7edc3df31490bd436cd89c6cbef142f0d008cbc5a8662'],
  ['book/rodent.bin', 2805680, '474cba6cb43991abeb644ad46c89fa1f2bff45e1dac7c69f9dfefb966d4a931a'],
  ['book/titans.bin', 1938560, '5fed0f954828307d59a62a630c85e91addd4fbce681d1f6a0f6140ca04be9be8'],
]
// Some get another name here.
const NAMES = { 'lib/wukong.js': 'wukong-engine.js', 'lib/chess_min.js': 'chess-rules.js', 'lib/maia3/maia3-tokenizer.js': 'maia-tokens.js' }

// They were made for a browser, so a few lines about where their files are change on the way.
const outside = n => [
  ['const EXTENSION_ID = "chesshV3ID"', 'globalThis.self = globalThis; globalThis.postMessage = () => {}; '],
  [`\`chrome-extension://\${EXTENSION_ID}/lib/${n}.wasm\``, `require("path").join(__dirname, "${n}.wasm")`],
]
const CHANGES = {
  'lib/torch.js': outside('torch'),
  // Komodo would also look for a book of its own that isn't there.
  'lib/komodo.js': [...outside('komodo'), ['`chrome-extension://${EXTENSION_ID}/book/books.bin`', '""'], ['fetch(bookUrl)', 'Promise.reject()'], ['console.clear()', '']],
  'lib/wukong.js': [['let engine = null;', 'module.exports = Wukong; const self = {}; let engine = null;']],
  'lib/chess_min.js': [['let Chess = function', 'module.exports = r => new Chess(r); let Chess = function']],
  'lib/maia3/maia3-tokenizer.js': [['const TAG_TOK =', "const Chess = function (fen) { return require('./chess-rules.js')(fen) }\nmodule.exports = { tokenizeBoard, getHistoricalTokens, getLegalMovesMask, indexToUci }\nconst TAG_TOK ="]],
}

const say = text => new Promise(done => process.stdout.write(text + '\n', done))
const pause = ms => new Promise(done => setTimeout(done, ms))
const right = (bytes, sum) => crypto.createHash('sha256').update(bytes).digest('hex') === sum

const to = path.resolve(process.argv[2]), part = path.join(to, 'part')
const all = FILES.reduce((sum, f) => sum + f[1], 0)
let got = 0, told = 0
function count(bytes) {
  got += bytes
  if (Date.now() - told > 100) { told = Date.now(); say(`got ${got} ${all}`) }
}

async function download(name, sum) {
  let mine = 0
  // A connection that has gone quiet for 20 seconds won't come back.
  const stop = new AbortController(), quiet = setTimeout(() => stop.abort(new TypeError('quiet')), 20_000)
  try {
    const answer = await fetch(SOURCE + name, { signal: stop.signal })
    if (!answer.ok) throw new Error(`GitHub doesn't hand out ${path.basename(name)} (error ${answer.status}).`)
    const chunks = []
    for await (const c of answer.body) { quiet.refresh(); chunks.push(c); mine += c.length; count(c.length) }
    const bytes = Buffer.concat(chunks)
    if (!right(bytes, sum)) throw new Error(`${path.basename(name)} isn't what it should be.`)
    return bytes
  } catch (e) { count(-mine); throw e } finally { clearTimeout(quiet) }
}

async function get([name, size, sum]) {
  const file = path.join(part, NAMES[name] || path.basename(name))
  // What an earlier try brought is still good.
  if (fs.existsSync(file) && right(fs.readFileSync(file), sum)) return count(size)
  let bytes
  for (let n = 1; !bytes; n++) try { bytes = await download(name, sum) } catch (e) { if (n === 5) throw e; await pause(n * 1000) }
  if (CHANGES[name]) bytes = CHANGES[name].reduce((text, [a, b]) => text.replaceAll(a, b), bytes.toString())
  fs.writeFileSync(file, bytes)
}

// Virus scanners hold on to new files for a moment.
async function move(from, name) {
  for (let n = 1; ; n++) try { return fs.renameSync(from, path.join(to, name)) } catch (e) { if (n === 20) throw e; await pause(250) }
}

async function main() {
  fs.mkdirSync(part, { recursive: true })
  const left = [...FILES]
  await Promise.all([1, 2, 3, 4].map(async () => { while (left.length) await get(left.shift()) }))
  for (const f of ['maia.js', 'wukong.js']) fs.copyFileSync(path.join(__dirname, f), path.join(part, f))
  // Komodo comes last, because the app takes it as the sign that everything is there.
  for (const f of fs.readdirSync(part).sort((a, b) => (a === 'komodo.js') - (b === 'komodo.js'))) await move(path.join(part, f), f)
  fs.rmdirSync(part)
  await say('done')
}

main().catch(async e => {
  const code = e.code || ''
  await say('failed ' + (e instanceof TypeError ? "Can't reach GitHub. Check the internet connection." : code === 'ENOSPC' ? 'The disk is full.' : code ? `Can't write to ${to}` : e.message))
  process.exit(1)
})
