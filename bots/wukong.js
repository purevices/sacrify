// Lets Wukong be spoken to like any other UCI engine.
const Wukong = require('./wukong-engine.js'), rules = require('./chess-rules.js')
const say = s => process.stdout.write(s + '\n')
// It prints its thoughts as it goes, and other things that nobody asked for.
console.log = s => { if (String(s).startsWith('info ')) say(String(s)) }
const engine = new Wukong()
let game = rules()
require('readline').createInterface({ input: process.stdin }).on('line', line => {
  const w = line.trim().split(/\s+/)
  if (w[0] === 'uci') say('id name Wukong\nuciok')
  else if (w[0] === 'isready') say('readyok')
  else if (w[0] === 'quit') process.exit()
  else if (w[0] === 'position') {
    game = rules()
    for (const m of w.slice(w.indexOf('moves') + 1 || w.length)) game.move({ from: m.slice(0, 2), to: m.slice(2, 4), promotion: m[4] })
    engine.setBoard(game.fen())
  } else if (w[0] === 'go') {
    const ms = Number(w[w.indexOf('movetime') + 1]) || 1000, now = Date.now()
    const t = engine.getTimeControl()
    Object.assign(t, { time: ms, stopTime: now + ms, stopped: 0, timeSet: 1 })
    engine.setTimeControl(t)
    const m = engine.search(64)
    say('bestmove ' + (typeof m === 'string' ? m : engine.moveToString(m)))
  }
}).on('close', () => process.exit())
