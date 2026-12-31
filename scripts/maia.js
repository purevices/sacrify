// Runs Maia 3, a network that has learned which moves people of a given rating play, as a UCI engine.
const fs = require('fs'), path = require('path')
// Its runtime was packed for a browser, so this looks like one: files come through `fetch`, and Node is out of sight.
globalThis.self = globalThis
globalThis.location = { href: '' }
globalThis.importScripts = () => {}
globalThis.fetch = async file => new Response(fs.readFileSync(file), { headers: { 'content-type': 'application/wasm' } })
Object.defineProperty(process, 'versions', { value: {} })
const ort = require('./ort.wasm.min.js'), rules = require('./chess-rules.js')
const { tokenizeBoard, getHistoricalTokens, getLegalMovesMask, indexToUci } = require('./maia-tokens.js')
const say = s => process.stdout.write(s + '\n')
ort.env.wasm.numThreads = 1
ort.env.wasm.wasmPaths = __dirname + path.sep
const all = JSON.parse(fs.readFileSync(path.join(__dirname, 'all_moves.json'), 'utf8'))
const index = Object.fromEntries(all.map((m, i) => [m, i]))
const session = ort.InferenceSession.create(fs.readFileSync(path.join(__dirname, 'maia3-5m.onnx')), { executionProviders: ['wasm'], graphOptimizationLevel: 'all' })
let game = rules(), elo = 1500

async function choose(fen) {
  const net = await session, turn = fen.split(' ')[1]
  const n = () => new ort.Tensor('int64', BigInt64Array.from([BigInt(elo)]), [1])
  const out = await net.run({ tokens: new ort.Tensor('float32', getHistoricalTokens([tokenizeBoard(fen)], { history: 8 }), [1, 64, 97]), self_elo: n(), oppo_elo: n() })
  const mask = getLegalMovesMask(fen, index, turn), raw = out.logits_move.data
  const moves = []
  mask.forEach((ok, i) => { if (ok) moves.push({ move: indexToUci(i, all, turn), p: raw[i] }) })
  const top = Math.max(...moves.map(m => m.p))
  for (const m of moves) m.p = Math.exp(m.p - top)
  moves.sort((a, b) => b.p - a.p)
  return moves
}

let turn = Promise.resolve()
require('readline').createInterface({ input: process.stdin }).on('line', line => { turn = turn.then(() => hear(line.trim().split(/\s+/))).catch(e => say('info string ' + e.message)) }).on('close', () => process.exit())
async function hear(w) {
  if (w[0] === 'uci') say('id name Maia 3\noption name UCI_Elo type spin default 1500 min 600 max 2600\nuciok')
  else if (w[0] === 'isready') { await session; say('readyok') }
  else if (w[0] === 'quit') process.exit()
  else if (w[0] === 'setoption' && w[2] === 'UCI_Elo') elo = Number(w[4])
  else if (w[0] === 'position') {
    game = w[1] === 'fen' ? rules(w.slice(2, 8).join(' ')) : rules()
    for (const m of w.slice(w.indexOf('moves') + 1 || w.length)) game.move({ from: m.slice(0, 2), to: m.slice(2, 4), promotion: m[4] })
  } else if (w[0] === 'go') {
    const all = await choose(game.fen()), sum = all.reduce((a, m) => a + m.p, 0)
    // How likely each reply is, for the brilliant hunter.
    say('info string replies ' + all.slice(0, 12).map(m => m.move + ':' + (m.p / sum).toFixed(3)).join(' '))
    // One of the moves people really play here, more often the more popular ones, so games differ.
    const moves = all.filter(m => m.p >= 0.3)
    let r = Math.random() * moves.reduce((a, m) => a + m.p, 0)
    const pick = moves.find(m => (r -= m.p) <= 0) || moves[0]
    say('bestmove ' + (pick ? pick.move : '(none)'))
  }
}
