# How open-source projects detect "Brilliant" moves: conditions in their code, measured accuracy, and one recommended algorithm

Reading notes:

- State checked on 2026-12-31. Code links are pinned to the commit that was current that day.
- **Offer**: the material the opponent would gain by capturing one of the mover's pieces on its square, with both sides recapturing on that square only (static exchange evaluation, SEE). Values are pawn 1, knight 3, bishop 3, rook 5, queen 9 unless noted.
- **Standing piece**: a piece that did not move and is left capturable. **Win-chance points** run from 0 to 100.
- **My recount** marks my own counts, not a project's claim. I counted rows with `awk` in two tables published by open-brilly-finder: [candidates.csv.gz](https://github.com/Dash1971/open-brilly-finder/blob/2b9ce539d27187beb23a8a7f785713da0e1e903f/studies/brilliant-exchange-2026-11-22/data/candidates.csv.gz) and [chesscom-review-moves.csv.gz](https://github.com/Dash1971/open-brilly-finder/blob/2b9ce539d27187beb23a8a7f785713da0e1e903f/studies/brilliant-exchange-2026-11-22/data/chesscom-review-moves.csv.gz). No project code and no engine was run. Recounts are listed under Inferences because they are my analysis.

## 1. Which open-source projects classify moves as brilliant?

### Takeaway

I found 17 public projects that award "Brilliant" or an equivalent badge. Most use hand-written board rules plus engine limits, and three use models trained on Chess.com labels. Four are MIT-licensed (Brilliant-Chess, LiChess Tools, Knight's Eye, brillant); the best-known ones are GPL, AGPL or non-commercial.

### Cited Findings

| Project | Licence | State on 2026-12-31 | Method |
|---|---|---|---|
| [freechess](https://github.com/WintrCat/freechess) | CC BY-NC-SA 4.0 (non-commercial) | 835 stars, last push 2025-08-02; Brilliant logic last changed 2024-02-18 | Hanging-piece rules |
| [WintrChess](https://github.com/WintrCat/wintrchess) (successor) | GPL-3.0 | 286 stars, last push 2026-04-24; classifier unchanged since 2025-08-01 (commit 9299ece) | Hanging-piece rules plus trapped pieces and counter-threats |
| [wintrchess-lib](https://github.com/WintrCat/wintrchess-lib) (rewrite by the same author) | AGPL-3.0 | Created 2026-01-28, last push 2026-11-15; classifier last changed 2026-04-25 (commit 0a63a69) | Legal exchange evaluation plus the same extra rules |
| [Chesskit](https://github.com/GuillaumeSD/Chesskit) | AGPL-3.0 | 461 stars; classifier last changed 2026-05-08. The badge is called "Splendid" | Material counted along the engine line |
| [En Croissant](https://github.com/franciscoBSalgueiro/en-croissant) | GPL-3.0 | 2,208 stars, last push 2026-12-20; `score.ts` changed 2026-12-12, `chess.rs` 2026-12-18 | Capture-only search plus gap to the second line |
| [Chess-Review](https://github.com/T-Julsgaard/Chess-Review) (browser extension) | GPL-3.0, adapted from an MIT project | 44 stars, last push 2026-12-31 | Legal exchange evaluation plus a short recovery search |
| [Brilliant-Chess](https://github.com/wdeloo/Brilliant-Chess) | MIT | 26 stars, last push 2025-06-03 | Attacker patterns plus "opponent just erred" |
| [chess-game-review](https://github.com/FelixYUFENGSU/chess-game-review) | No licence file found | Last push 2026-11-19 | Exchange evaluation of the moved piece only |
| [Chess_analyzer](https://github.com/imutkarsht/Chess_analyzer) (Python) | GPL-3.0 | 47 stars, last push 2026-12-31 | Attackers and defenders of the moved piece only |
| [LiChess Tools](https://github.com/Siderite/lichessTools) (browser extension for Lichess) | MIT | 106 stars; detector shipped in v2.4.255 (2026-10-12), last changed 2026-11-01 | Weighted average of graded conditions, with a capture-only material test |
| [Knight's Eye move-classifier](https://github.com/knights-eye-chess/move-classifier) | MIT | Created 2026-10-06, last push 2026-10-22 | WintrChess-style board rule plus an engine search of every acceptance |
| [chessYes](https://github.com/fahad-96/chessYes) | GPL-3.0 | 1 star, last push 2026-11-27 | Legal exchange evaluation before and after |
| [open-brilly-finder](https://github.com/Dash1971/open-brilly-finder) ("Mute Exchange") | AGPL-3.0 | Created 2026-11-04, last push 2026-12-16 | Exchange test, then a model trained on Chess.com Game Review labels |
| [chess-insights](https://github.com/grumpyboomer/chess-insights) | No LICENSE file at the current commit; [pull request 6](https://github.com/grumpyboomer/chess-insights/pull/6) calls its WintrChess port GPL-3.0 | Brilliant work merged 2026-12-20 and 2026-12-27 | WintrChess port, then a trained model |
| [brilliancy](https://github.com/louismcdade-alt/brilliancy) | Own or unspecified terms | Last push 2026-12-21 | Exchange prefilter plus trained trees |
| [brillant](https://github.com/galfrevn/brillant) (Python) | MIT | 2026-03-27 | Destination square attacked plus gap to the second line |
| [lichess-detailed-moves](https://github.com/sealldeveloper/lichess-detailed-moves) (user script) | No licence file found | Last push 2026-07-26 | Evaluation jump only |

- The wintrchess-lib readme says the library "is not currently in use on the live WintrChess deployment", so the live site and the library can disagree — [wintrchess-lib readme](https://github.com/WintrCat/wintrchess-lib/blob/6b434a463e94579b751127ef55e8d2831d511911/readme.md)
- Lichess itself has no Brilliant badge in the code I read, but its puzzle tagger has a "sacrifice" theme: the solver must be at least 2 points of material down after their second move, with no promotion involved. Licence AGPL-3.0 — [lichess-puzzler cook.py](https://github.com/ornicar/lichess-puzzler/blob/8e24b6d5e2b9618e41581a327926e4ac67c610a2/tagger/cook.py#L184-L191)

### Inferences

- **Lineage.** freechess leads to WintrChess and then to wintrchess-lib. Knight's Eye re-implements the WintrChess board rule without its code. Chess-Review credits Brilliant-Chess. chess-insights ported WintrChess. So the WintrCat rules are the ancestor of most hand-written detectors.
- **What may be copied.** For code that will be distributed under other terms, only the MIT projects are straightforward to adapt. freechess forbids commercial use. Adapted GPL code must stay GPL when the program is distributed; AGPL also applies when it runs as a network service. Re-writing an idea from a description, as section 7 does, avoids copying code. This is my reading and not legal advice.

### Gaps

- `Arman4464/brilliant-chess` appeared in search results with a claim about 67 Chess.com reviews, but the repository returned "not found" on 2026-12-31, so I could not check it.
- `dimeneman/ChessReview` (Brilliant if the gap to the second line is at least 300 centipawns, or a sacrifice) was seen only in a search snippet, not in code.
- For projects marked "no licence file found", the owner would have to be asked before any code is reused.

## 2. What are the literal conditions in each project's code?

### Takeaway

Almost all rules share one skeleton: near-best move, not worse afterwards, not already winning anyway, and a knight, bishop, rook or queen that can be taken at a profit. They differ most in how they judge "can be taken", whether an old offer counts, and whether a counter-threat or mate threat cancels the badge.

### Cited Findings

#### freechess

- **Engine gate.** The move must already be classed Best: the engine's top move, or a centipawn loss inside the Best limit. It must leave the mover at 0 or better, must not be a promotion, and the mover must not have been in check — [analysis.ts L159-L171](https://github.com/WintrCat/freechess/blob/c593326761ed30fd1adfd3349a60aa78953e5a1f/src/lib/analysis.ts#L159-L171)
  ```ts
  let winningAnyways = (
      absoluteSecondEvaluation >= 700 && topMove.evaluation.type == "cp"
      || (topMove.evaluation.type == "mate" && secondTopMove.evaluation.type == "mate")
  );
  if (absoluteEvaluation >= 0 && !winningAnyways && !position.move.san.includes("=")) {
      ...
      if (lastBoard.isCheck()) continue;
  ```
- **Which pieces.** Every own piece except king and pawns is tested, moved or not. A piece is skipped when the move captured something of equal or higher value — [analysis.ts L176-L194](https://github.com/WintrCat/freechess/blob/c593326761ed30fd1adfd3349a60aa78953e5a1f/src/lib/analysis.ts#L176-L194)
- **Hanging test.** In order: not hanging after an equal or better trade on that square; not hanging if a rook took a minor piece and the only attacker is a minor piece; hanging if any attacker is cheaper; if attackers outnumber defenders, hanging unless the piece is cheaper than every attacker and has a cheap defender, or a pawn defends it — [board.ts L160-L219](https://github.com/WintrCat/freechess/blob/c593326761ed30fd1adfd3349a60aa78953e5a1f/src/lib/board.ts#L160-L219)
- **Counter-threat veto.** The badge is withdrawn when every capture of every offered piece leaves an enemy piece of at least equal value hanging. For an offered piece cheaper than a rook, it is also withdrawn when the capture allows mate in 1 — [analysis.ts L196-L261](https://github.com/WintrCat/freechess/blob/c593326761ed30fd1adfd3349a60aa78953e5a1f/src/lib/analysis.ts#L196-L261)
- There is no comparison with the position before the move, so a piece that was already hanging counts as a new sacrifice — [analysis.ts L168-L194](https://github.com/WintrCat/freechess/blob/c593326761ed30fd1adfd3349a60aa78953e5a1f/src/lib/analysis.ts#L168-L194)

#### WintrChess

- **Engine gate.** The move must be the top move or lose less than 0.01 expected points. `isMoveCriticalCandidate` then rejects the move if the second line is at +700 centipawns or better, if the mover is worse than 0 afterwards, if it is a queen promotion, or if the mover was in check — [criticalMove.ts](https://github.com/WintrCat/wintrchess/blob/d145b20968955ca955cafe3fc3b51305f3bf41f9/shared/src/lib/reporter/utils/criticalMove.ts), [classify.ts](https://github.com/WintrCat/wintrchess/blob/d145b20968955ca955cafe3fc3b51305f3bf41f9/shared/src/lib/reporter/classify.ts)
- **Main rule** (condensed) — [brilliant.ts](https://github.com/WintrCat/wintrchess/blob/d145b20968955ca955cafe3fc3b51305f3bf41f9/shared/src/lib/reporter/classification/brilliant.ts)
  ```ts
  if (current.playedMove.promotion) return false;
  // fewer unsafe pieces than before (and no check) = a rescue, not a sacrifice
  if (!current.board.isCheck() && unsafePieces.length < previousUnsafePieces.length) return false;
  if (dangerLevelsProtected) return false;
  if (trappedPieces.length == unsafePieces.length || movedPieceTrapped
      || trappedPieces.length < previousTrappedPieces.length) return false;
  return unsafePieces.length > 0;
  ```
- **Unsafe piece.** Own knight, bishop, rook or queen worth more than what the move captured. It is unsafe if a direct attacker is cheaper. It is safe if attackers (including x-rays) do not outnumber defenders, if it is cheaper than every attacker and has a cheap defender, or if a pawn defends it. A defended rook that has just captured a minor piece and has exactly one attacker, also a minor piece, is treated as safe, so **this common form of exchange sacrifice is not counted** — [pieceSafety.ts](https://github.com/WintrCat/wintrchess/blob/d145b20968955ca955cafe3fc3b51305f3bf41f9/shared/src/lib/reporter/utils/pieceSafety.ts)
- **Counter-threats ("danger levels").** The badge is refused if every capture of every offered piece leaves the taker with an unsafe piece of at least equal value, or, for an offered piece cheaper than a queen, allows mate in 1 — [dangerLevels.ts](https://github.com/WintrCat/wintrchess/blob/d145b20968955ca955cafe3fc3b51305f3bf41f9/shared/src/lib/reporter/utils/dangerLevels.ts)
- **Trapped pieces.** A piece is trapped when it is unsafe now and every legal move of it is unsafe or creates a larger threat elsewhere. Giving up a piece that was already trapped is not brilliant — [pieceTrapped.ts](https://github.com/WintrCat/wintrchess/blob/d145b20968955ca955cafe3fc3b51305f3bf41f9/shared/src/lib/reporter/utils/pieceTrapped.ts)
- Attackers are legal captures plus the king even when its capture is illegal; x-rays are found by removing the front piece. Defenders are the smallest set of recapturers over all possible captures — [attackers.ts](https://github.com/WintrCat/wintrchess/blob/d145b20968955ca955cafe3fc3b51305f3bf41f9/shared/src/lib/reporter/utils/attackers.ts), [defenders.ts](https://github.com/WintrCat/wintrchess/blob/d145b20968955ca955cafe3fc3b51305f3bf41f9/shared/src/lib/reporter/utils/defenders.ts)

#### wintrchess-lib

- **Engine gate.** Same as WintrChess with one important addition: the move is rejected if the position **after** it is worth as much as +700 centipawns or more — [important-move.ts](https://github.com/WintrCat/wintrchess-lib/blob/6b434a463e94579b751127ef55e8d2831d511911/src/classify/lib/important-move.ts)
  ```ts
  const WINNING_WP = getWinPercent({ type: "cp", value: 700 });
  ...
  if (prev.position.isCheck()) return false;
  if (current.move.promotion == "queen") return false;
  if (getWinPercent(current.top.sidedEvaluation) >= WINNING_WP) return false;
  const winningAnyways = prev.secondTop
      && getWinPercent(prev.secondTop.sidedEvaluation) >= WINNING_WP;
  if (winningAnyways) return false;
  ```
- **Offer test.** A real legal exchange evaluation replaces the attacker count. The offer must be worth at least 2 points **after** subtracting what the move captured. The total on offer must not be smaller than before the move — [brilliant-move.ts](https://github.com/WintrCat/wintrchess-lib/blob/6b434a463e94579b751127ef55e8d2831d511911/src/classify/lib/classifications/brilliant-move.ts), [exchanges.ts](https://github.com/WintrCat/wintrchess-lib/blob/6b434a463e94579b751127ef55e8d2831d511911/src/utils/analysis/exchanges.ts)
  ```ts
  const hanging = getHangingPieces(current.position, {
      includedPieces: current.position.board[prev.position.turn],
      minimumMaterialLoss: 2,
      move: current.move
  }).toArray();
  ...
  if (
      sumBy(hanging, piece => piece.exchange.evaluation)
      < sumBy(prevHanging, piece => piece.exchange.evaluation)
  ) return log("less hanging material than before");
  ```
- **Counter-threats.** Refused if every capture allows mate in 1 (for any offered piece, queen included) or leaves the taker losing at least `Math.max(2, offer - 1)` elsewhere — [brilliant-move.ts](https://github.com/WintrCat/wintrchess-lib/blob/6b434a463e94579b751127ef55e8d2831d511911/src/classify/lib/classifications/brilliant-move.ts)
- **Trapped pieces.** Refused if the moved piece was trapped before the move, or if all offered pieces are trapped — [brilliant-move.ts](https://github.com/WintrCat/wintrchess-lib/blob/6b434a463e94579b751127ef55e8d2831d511911/src/classify/lib/classifications/brilliant-move.ts)

#### Chesskit ("Splendid")

- The move may lose up to 2 win-chance points and need not be the top move. The mover must have at least 50% afterwards, and the alternative line must not be above 97%. There is no exclusion for being in check or for promotions — [moveClassification.ts L137-L190](https://github.com/GuillaumeSD/Chesskit/blob/9622d502ab9fc84fc1486e22310a7df229a37e93/src/lib/engine/helpers/moveClassification.ts#L137-L190)
- **Sacrifice test.** It plays the move plus the engine line, stops after two quiet moves in a row, cancels equal captured pieces, ignores a difference of one pawn, and asks whether the mover ended with less material than at the start — [chess.ts L194-L251](https://github.com/GuillaumeSD/Chesskit/blob/9622d502ab9fc84fc1486e22310a7df229a37e93/src/lib/chess.ts#L194-L251)
  ```ts
  const materialDiff = endingMaterialDifference - startingMaterialDifference;
  const materialDiffPlayerRelative = whiteToPlay ? materialDiff : -materialDiff;
  return materialDiffPlayerRelative < 0;
  ```

#### En Croissant

- **Rule.** The move must be the engine's first choice, more than 10 win-chance points better than the second line, a sacrifice, and lose no more than 5 points — [score.ts L86-L130](https://github.com/franciscoBSalgueiro/en-croissant/blob/2da2fc53b38d4f969f68309bbc09f9fcf374040d/src/utils/score.ts#L86-L130)
  ```ts
  if (getWinChance(scores.prevCP) - getWinChance(scores.nextCP) > 10 &&
      move === prevMoves[0].sanMoves[0]) {
      if (is_sacrifice) { return "!!"; }
      ...
  } else if (is_sacrifice && nextCP > -200) { return "!?"; }
  ```
- **Sacrifice test.** A capture-only search is run before and after the move. The move is a sacrifice when the material result drops by more than 100 centipawns: `prev_eval > cur_eval + 100` with `prev_eval = naive_eval(before)` and `cur_eval = -naive_eval(after)` — [chess.rs L537-L542](https://github.com/franciscoBSalgueiro/en-croissant/blob/2da2fc53b38d4f969f68309bbc09f9fcf374040d/src-tauri/src/chess.rs#L537-L542)
- Values are 90, 300, 300, 500 and 1000, so losing an exchange or two pawns is enough and a single pawn is not. The comparison is with the best result the mover could have had, so leaving an already attacked piece where it stands counts again. There is no test for checks or recaptures — [chess.rs](https://github.com/franciscoBSalgueiro/en-croissant/blob/2da2fc53b38d4f969f68309bbc09f9fcf374040d/src-tauri/src/chess.rs#L683-L740)

#### Chess-Review

- **Offer.** Any attacked knight, bishop, rook or queen whose legal exchange gain exceeds the captured value. One pawn of net loss is enough — [analysis.js L1231-L1273](https://github.com/T-Julsgaard/Chess-Review/blob/0dce4d08dd90d84929ea50fa96e79357a128bdb9/analysis.js#L1231-L1273), [BRILLIANT_MOVES.md](https://github.com/T-Julsgaard/Chess-Review/blob/0dce4d08dd90d84929ea50fa96e79357a128bdb9/tools/calibration/BRILLIANT_MOVES.md)
- **Old offers.** For a standing piece, the gain is compared with the gain the opponent already had before the move (side to move flipped, en passant cleared). An unchanged offer counts only if the move gives check or the threat was created by the opponent's last move — [analysis.js L1249-L1269](https://github.com/T-Julsgaard/Chess-Review/blob/0dce4d08dd90d84929ea50fa96e79357a128bdb9/analysis.js#L1249-L1269)
- **Voluntary and lasting.** The piece must have had a safe alternative (`couldBeSaved`), and at least one acceptance must leave a net loss after a three-ply capture search on all squares (`hasLastingOffer`) — [analysis.js L1168-L1230](https://github.com/T-Julsgaard/Chess-Review/blob/0dce4d08dd90d84929ea50fa96e79357a128bdb9/analysis.js#L1168-L1230)
- **Engine gate.** Loss under 2 win-chance points and at least -0.5 pawns afterwards. When the position was already +5 or a mate, the move must be the top move and the second line must be below +5 — [analysis.js L1279-L1326](https://github.com/T-Julsgaard/Chess-Review/blob/0dce4d08dd90d84929ea50fa96e79357a128bdb9/analysis.js#L1279-L1326)

#### Knight's Eye

- Loss at most 0.025 expected points, at least 0.40 afterwards, best alternative at most 0.94 unless the played move mates and the alternative does not. The unsafe-piece rule follows WintrChess. The engine searches **every** legal capture of the offered piece, and the worst must still leave at least 0.40 — [API.md](https://github.com/knights-eye-chess/move-classifier/blob/c8183a6da88f3b5a2450dab35353dedd1d8d7a62/docs/API.md)
- A piece already on offer after the mover's previous turn does not count again. Moving the offered piece to a new square makes a new offer. After all immediate recoveries a deficit of at least 120 centipawns must remain for a piece the opponent has just attacked — [API.md](https://github.com/knights-eye-chess/move-classifier/blob/c8183a6da88f3b5a2450dab35353dedd1d8d7a62/docs/API.md)

#### Chess_analyzer

- The move must be the top move with a loss of at most 0.05 and at least 0.40 afterwards. Positions at 0.95 or more need a mate or a clearly worse alternative — [move_classifier.py L245-L316](https://github.com/imutkarsht/Chess_analyzer/blob/7f6a103baeafbf1d88dced105d5e7d45f83c7534/src/backend/analysis/move_classifier.py#L245-L316)
- Only the moved piece is tested. It must not be a pawn, must be worth at least 150 centipawns more than what it captured, and must have a **legal** attacker that is cheaper, or more legal attackers than defenders — [move_classifier.py L27-L113](https://github.com/imutkarsht/Chess_analyzer/blob/7f6a103baeafbf1d88dced105d5e7d45f83c7534/src/backend/analysis/move_classifier.py#L27-L113)

#### chess-game-review

- Only the moved piece counts, never king or pawn, and never in the first 6 plies. Win chance must be 8 to 92 before and at least 55 after. Captured value plus exchange result must be -3 or lower, so a plain exchange sacrifice (-2) and a knight for a pawn (-2) are both rejected — [classify.ts L145-L180](https://github.com/FelixYUFENGSU/chess-game-review/blob/6a0ff9694a876847af21ef52aa00e79e261ae1ee/lib/chess/classify.ts#L145-L180)
  ```ts
  const seeResult = staticExchangeEval(fenAfter, toSquare, color);
  const netMaterial = capturedValue + seeResult;
  return netMaterial <= -3;
  ```

#### chessYes

- Loss at most 2 points, offer of at least 2 pawns, at least 50% afterwards, and the second choice below 87% (about +9.5 on its own scale) — [CLASSIFICATION.md](https://github.com/fahad-96/chessYes/blob/f3941bbd4e42b780dcf4748c9e26cc717c9c76ca/docs/CLASSIFICATION.md)
- The offer is the legal exchange value after the move, minus what could already be won on that piece's old square, minus captured value and promotion gain. Captures and checks whose material "comes straight back" in the engine line are excluded, except when the line ends in mate — [CLASSIFICATION.md, "Sacrifices"](https://github.com/fahad-96/chessYes/blob/f3941bbd4e42b780dcf4748c9e26cc717c9c76ca/docs/CLASSIFICATION.md)

#### LiChess Tools

- It grades conditions from 0 to 1 and takes a weighted average, which must reach 0.88 for a plain sacrifice. The heaviest weights are the loss against the best move (full marks up to 1 win-chance point, none from 6) and the sacrifice size (none up to 1 pawn, full from 2). Others are the score after the move (none below 35, full from 48), the score before it (full up to 80, none from 97), and "independence", which is 0 for rescues, captures of undefended pieces, even trades and check evasions — [BrilliantMoveAnalyzer.js](https://github.com/Siderite/lichessTools/blob/a5007f7343e4a48e676d035841af33dc20332c74/scripts/lichessTools-chessMetrics-BrilliantMoveAnalyzer.js)
- Separate weight sets exist for mating, combination, positional and quiet sacrifices and for a "Draw swindle". The code calls the plain type "the chess.com / MoveLens idea". Opening theory is never brilliant — [BrilliantMoveAnalyzer.js](https://github.com/Siderite/lichessTools/blob/a5007f7343e4a48e676d035841af33dc20332c74/scripts/lichessTools-chessMetrics-BrilliantMoveAnalyzer.js)

#### Others

- **Brilliant-Chess**: loss under 0.4 pawns, a sacrifice, the preceding move not itself a sound sacrifice, and a recent opponent error (the last move, or the one before it if the player's own move in between was not an error); or a sacrifice that starts a forced mate or keeps it on course — [stockfish.ts L369-L395](https://github.com/wdeloo/Brilliant-Chess/blob/56e8c48696d3df874f4f1e0f26cb47bedff3231c/src/engine/stockfish.ts#L369-L395)
- **brillant**: destination square attacked and moved piece worth more than the captured one, more than 80 centipawns better than the second line, not mate in 1, not a recapture, and not the only checking move — [brilliant.py](https://github.com/galfrevn/brillant/blob/63aab94df94f83eb29a7fc668a721e92759cb864/core/brilliant.py)
- **lichess-detailed-moves**: a jump of 2.0 pawns in the evaluation, with no sacrifice test — [user script](https://github.com/sealldeveloper/lichess-detailed-moves/blob/28422a6df28d4dfbceaaa5e283317f47816c9800/lichess-detailed-moves.user.js)

#### open-brilly-finder ("Mute Exchange")

- **Offer test.** After the move, can the opponent capture a knight, bishop, rook or queen and come out at least 2 points ahead on that square? Fully legal captures, cheapest attacker first, either side may stop — [METHODS.md](https://github.com/Dash1971/open-brilly-finder/blob/2b9ce539d27187beb23a8a7f785713da0e1e903f/studies/brilliant-exchange-2026-11-22/METHODS.md)
  ```python
  def see_after(board, sq):          # best gain for the side to move on sq, may decline
      ...                            # picks the least valuable legal attacker
      return max(0, see_capture(board, best[1]))
  def see_capture(board, move):      # the first capture is forced
      gain = VAL[victim] if victim else (1 if board.is_en_passant(move) else 0)
      if move.promotion: gain += VAL[move.promotion] - 1
      board.push(move) ...
      return gain - see_after(board, move.to_square)
  ```
  Condensed from [extract_moves.py](https://github.com/Dash1971/open-brilly-finder/blob/2b9ce539d27187beb23a8a7f785713da0e1e903f/studies/brilliant-exchange-2026-11-22/code/extract_moves.py)
- Moves that pass are scored by 400 small trees on 91 features (offer, what can be won back after acceptance, whether the offer is old, the two best engine lines). Cut-off 0.8193 — [README](https://github.com/Dash1971/open-brilly-finder/blob/2b9ce539d27187beb23a8a7f785713da0e1e903f/studies/brilliant-exchange-2026-11-22/README.md)

### Inferences

Comparison of the main hand-written rules (condensed from the sources above):

| Question | freechess | WintrChess | wintrchess-lib | Chesskit | En Croissant | Chess-Review | Knight's Eye |
|---|---|---|---|---|---|---|---|
| Must be the first choice? | First, or small centipawn loss | First, or loss < 0.01 | First, or loss < 0.01 | No, loss up to 2 points | Yes | No, loss < 2 points; yes when already winning | No, loss up to 2.5 points |
| Lowest score after | 0 | 0 | 0 | 50% | None | -0.5 pawn | 40% |
| "Already winning" limit | Second line +7 | Second line +7 | Second line +7 **and** score after +7 | Second line 97% | Second line must be 10 points worse | Second line +5 | Best alternative 94% |
| In check before | Rejected | Rejected | Rejected | Allowed | Allowed | No such test seen | Rejected |
| Promotion | Rejected | Rejected | Queen promotion rejected | Allowed | Allowed | New piece cannot be the offer | Rejected |
| Smallest net sacrifice | Piece worth more than captured | Piece worth more than captured | 2 points | 1 point, but not a single pawn | More than 1 pawn | 1 pawn | Piece worth more than captured |
| Standing pieces | Yes | Yes | Yes | Only if lost in the line | Yes | Yes | Yes |
| Old offers | Counted | Number of unsafe pieces compared | Total value compared | Not checked | Counted | Rejected unless the move checks or the threat is new | Rejected |
| Mate in 1 after taking | Rejected below rook | Rejected below queen | Rejected | No veto | No veto; mates are not seen | No veto | No veto |

### Gaps

- I read the listed source files, not every caller. A setting elsewhere in an app could change a threshold.
- In wintrchess-lib's `trapped-pieces.ts` the escape loop seems to look for mate in the original position instead of the position after the escape. That may be a bug or intended; I found no issue about it.

## 3. How do they turn a score into winning chances, and what are the other cut-offs?

### Takeaway

Most projects use Lichess's published curve, `1 / (1 + exp(-0.00368208 * centipawns))`, with loss limits of about 2, 5, 10 and 20 points. Those limits match Chess.com's published table, but Chess.com's own curve is not public and depends on rating.

### Cited Findings

| Project | Score to win chance | Loss limits (upper bound of each class) |
|---|---|---|
| Chess.com (published) | Expected points; formula not given | Best 0, Excellent 0.02, Good 0.05, Inaccuracy 0.10, Mistake 0.20, then Blunder — [help article](https://support.chess.com/en/articles/8572705-how-are-moves-classified-what-is-a-blunder-or-brilliant-etc) |
| freechess | None, centipawn loss only | With x = size of the previous score: Best `0.0001x² + 0.0236x - 3.7143`, Excellent `0.0002x² + 0.1231x + 27.5455`, Good `0.0002x² + 0.2643x + 60.5455`, Inaccuracy `0.0002x² + 0.3624x + 108.0909`, Mistake `0.0003x² + 0.4027x + 225.8182` — [classification.ts](https://github.com/WintrCat/freechess/blob/c593326761ed30fd1adfd3349a60aa78953e5a1f/src/lib/classification.ts) |
| WintrChess | `1/(1+exp(-0.0035*cp))`, mate = 1 or 0 | 0.01, 0.045, 0.08, 0.12, 0.22 — [expectedPoints.ts](https://github.com/WintrCat/wintrchess/blob/d145b20968955ca955cafe3fc3b51305f3bf41f9/shared/src/lib/reporter/expectedPoints.ts), [pointLoss.ts](https://github.com/WintrCat/wintrchess/blob/d145b20968955ca955cafe3fc3b51305f3bf41f9/shared/src/lib/reporter/classification/pointLoss.ts) |
| wintrchess-lib | `1/(1+exp(-0.00368208*cp))`, mate = 1 or 0 | 0.01, 0.035, 0.07, 0.10, 0.20 — [analysis.ts](https://github.com/WintrCat/wintrchess-lib/blob/6b434a463e94579b751127ef55e8d2831d511911/src/engine/lib/analysis.ts), [wpl-classify.ts](https://github.com/WintrCat/wintrchess-lib/blob/6b434a463e94579b751127ef55e8d2831d511911/src/classify/lib/wpl-classify.ts) |
| Chesskit | Same curve, scores limited to ±1000, mate = 100 or 0 | Okay from 2, Inaccuracy from 5, Mistake from 10, Blunder from 20 — [moveClassification.ts](https://github.com/GuillaumeSD/Chesskit/blob/9622d502ab9fc84fc1486e22310a7df229a37e93/src/lib/engine/helpers/moveClassification.ts) |
| En Croissant | Same curve, limited to ±1000, mate = ±1000 | `?!` above 5, `?` above 10, `??` above 20 — [score.ts](https://github.com/franciscoBSalgueiro/en-croissant/blob/2da2fc53b38d4f969f68309bbc09f9fcf374040d/src/utils/score.ts#L86-L130) |
| Chess-Review | Same curve (0.368208 per pawn) | 2, 5, 10, 20 — [public-scoring.js](https://github.com/T-Julsgaard/Chess-Review/blob/0dce4d08dd90d84929ea50fa96e79357a128bdb9/lib/public-scoring.js) |
| chess-game-review | Same curve | 2, 5, 10, 20, plus centipawn limits 25, 60, 150 while the game is undecided — [classify.ts](https://github.com/FelixYUFENGSU/chess-game-review/blob/6a0ff9694a876847af21ef52aa00e79e261ae1ee/lib/chess/classify.ts#L1-L50) |
| Chess_analyzer | Same curve | Excellent below 0.02, Good 0.05, Inaccuracy 0.10, then Mistake; Blunder from 0.25 if the mover is then below 0.60, or from 0.20 if below 0.35 — [move_classifier.py](https://github.com/imutkarsht/Chess_analyzer/blob/7f6a103baeafbf1d88dced105d5e7d45f83c7534/src/backend/analysis/move_classifier.py#L400-L450) |
| Brilliant-Chess | None, pawns | Good from 0.4, Inaccuracy from 0.8, Blunder from 4.0; Mistake if at least 1.2 and the score crosses ±2 — [stockfish.ts](https://github.com/wdeloo/Brilliant-Chess/blob/56e8c48696d3df874f4f1e0f26cb47bedff3231c/src/engine/stockfish.ts#L276-L287) |
| chessYes | `100/(1+e^(-0.0019874*cp))`, fitted to 225 games with published Chess.com accuracies | 2, 5, 10, 20 — [CLASSIFICATION.md](https://github.com/fahad-96/chessYes/blob/f3941bbd4e42b780dcf4748c9e26cc717c9c76ca/docs/CLASSIFICATION.md) |
| chess-insights | Rating-dependent slope `min(0.0072, max(0.0025, 0.0045 + (rating-1400)*0.00275/1000))` | "Fitted on reviewed games rated 1300 to 3600" — [brilliant.py](https://github.com/grumpyboomer/chess-insights/blob/79a7509671b623e4f54d039fe850c1533d28c079/builder/brilliant.py) |

- **"Great" move.** freechess: second line at least 150 centipawns worse after the opponent's blunder. WintrChess: second move loses at least 0.10. wintrchess-lib: at least 0.085. Chesskit: more than 10 points. chess-game-review: 12 points. chessYes: 9 points — [freechess](https://github.com/WintrCat/freechess/blob/c593326761ed30fd1adfd3349a60aa78953e5a1f/src/lib/analysis.ts#L264-L290), [WintrChess critical.ts](https://github.com/WintrCat/wintrchess/blob/d145b20968955ca955cafe3fc3b51305f3bf41f9/shared/src/lib/reporter/classification/critical.ts), [lib critical-move.ts](https://github.com/WintrCat/wintrchess-lib/blob/6b434a463e94579b751127ef55e8d2831d511911/src/classify/lib/classifications/critical-move.ts), [Chesskit](https://github.com/GuillaumeSD/Chesskit/blob/9622d502ab9fc84fc1486e22310a7df229a37e93/src/lib/engine/helpers/moveClassification.ts), [classify.ts](https://github.com/FelixYUFENGSU/chess-game-review/blob/6a0ff9694a876847af21ef52aa00e79e261ae1ee/lib/chess/classify.ts), [chessYes](https://github.com/fahad-96/chessYes/blob/f3941bbd4e42b780dcf4748c9e26cc717c9c76ca/docs/CLASSIFICATION.md)
- Chess.com says the evaluation that counts as winning, equal or losing varies with the player's rating — [help article](https://support.chess.com/en/articles/8572705-how-are-moves-classified-what-is-a-blunder-or-brilliant-etc)
- Chess.com's review scores run about 1.7 times larger than Stockfish's for the same position, with a correlation of 0.97 — [open-brilly report](https://github.com/Dash1971/open-brilly-finder/blob/2b9ce539d27187beb23a8a7f785713da0e1e903f/studies/brilliant-exchange-2026-11-22/REPORT.md)

### Inferences

- The curve hardly matters for Brilliant itself, because the badge depends on the top move and on "not worse", not on a small loss.
- A limit such as "+700" means different things on the two scales. +700 on Chess.com's scale is only about +420 for Stockfish (700 / 1.68).
- En Croissant's 10-point gap contains a hidden "already winning" limit. With scores capped at ±1000, the second line must be below about +5.3 pawns for any move to be 10 points better (my calculation).

### Gaps

- Chess.com's curve and its rating dependence are not published. The two fitted slopes above (0.0019874 and the rating formula) disagree with each other and were fitted on small samples.

## 4. What do authors and users report about accuracy, bugs and fixes?

### Takeaway

The same four complaints return across projects: moves flagged although a tactic wins the material straight back, moves flagged when a piece was already lost, missed sacrifices because the move was not the local engine's first choice, and labels that change with the engine version.

### Cited Findings

- **freechess, issue 13 (2024-02-15, still open).** A promotion was called brilliant although Chess.com did not. The author pushed fixes on 2024-02-16; the code now rejects every promotion — [issue 13](https://github.com/WintrCat/freechess/issues/13), [current rule](https://github.com/WintrCat/freechess/blob/c593326761ed30fd1adfd3349a60aa78953e5a1f/src/lib/analysis.ts#L168)
- **freechess, pull request 9 (closed 2024-02-16).** 22...Bxh2+ is Brilliant on Chess.com but not in freechess. The author replied that simple tactics "are not considered brilliant by Game Report, because material worth more than that sacrificed is being won back on the next move", and that Chess.com may differ "because they have different brilliant move criteria depending on your ELO rating" — [pull request 9](https://github.com/WintrCat/freechess/pull/9)
- **WintrChess, issue 5 (2025-08-06, still open, filed by the author).** "Correct danger levels algorithm": a knight is shown as brilliant although taking it loses the black queen — [issue 5](https://github.com/WintrCat/wintrchess/issues/5)
- **wintrchess-lib, April 2026.** Several commits repaired the counter-threat rule and both false positives and false negatives of the trapped-piece test — [commit 07ce457](https://github.com/WintrCat/wintrchess-lib/commit/07ce457), [commit 5aa77cc](https://github.com/WintrCat/wintrchess-lib/commit/5aa77cc), [commit 2e9a908](https://github.com/WintrCat/wintrchess-lib/commit/2e9a908)
- **Chesskit, issue 46 (2025-06-10, still open).** A natural king move was called Splendid. The maintainers say their method differs from Chess.com's and that an improvement is planned — [issue 46](https://github.com/GuillaumeSD/Chesskit/issues/46)
- **En Croissant, issue 1160 (2026-12-08, still open).** The capture-only search cannot see the mate threat Qg7#, so 16.Bf6 is counted as a sacrifice when the opponent cannot really take. FEN `r1b2rk1/pp3p1p/2n3pQ/3pP1B1/3N4/2qB4/P4PPP/R4RK1 w - - 0 16` — [issue 1160](https://github.com/franciscoBSalgueiro/en-croissant/issues/1160)
- **En Croissant, issue 1209 (2026-12-22)** asks for annotation closer to Chess.com — [issue 1209](https://github.com/franciscoBSalgueiro/en-croissant/issues/1209)
- **Chess_analyzer, issue 70 and pull request 71 (merged 2026-10-13).** Brilliant "never (or almost never)" fired. The fix dropped the need for a second engine line and ignored pinned attackers. Agreement with Chess.com over all classes on 561 moves rose from 54.4% to 57.9% — [pull request 71](https://github.com/imutkarsht/Chess_analyzer/pull/71)
- **Knight's Eye, issue 7 (2026-10-13).** A rule based on the engine line changed its labels between Stockfish 18 and 19: 11.h4 lost the badge and 7...Nxd5 gained it. It was replaced by a board rule that ignores the engine line — [issue 7](https://github.com/knights-eye-chess/move-classifier/issues/7)
- **LiChess Tools, issue 1535.** The maintainer called the old detector "pretty weak" before the October 2026 rewrite — [issue 1535](https://github.com/Siderite/lichessTools/issues/1535)
- **chess-insights, pull request 6 (2026-12-20).** After an exact WintrChess port, most false brilliants were moves that did not mate although a mate was available. Rejecting them cut the count from 378 to 253 — [pull request 6](https://github.com/grumpyboomer/chess-insights/pull/6)
- **brilliancy, audit of 2026-09-11.** The advertised 75% precision and 90% recall were withdrawn. On the project's own test fixtures both were 25% — [detector-audit.md](https://github.com/louismcdade-alt/brilliancy/blob/1790c8903b9c27b26c032569a34f6c9fed3e1fda/docs/detector-audit.md)

### Inferences

- Rules that need one exact engine line, or an exact gap between lines, are fragile. Board rules for the offer plus a light engine check are more stable.
- The freechess author suspected rating as the reason for the 22...Bxh2+ difference. The data in section 5 suggests a simpler one: even for strong players, Chess.com awards the badge in about half of the cases in which the value can be won back elsewhere at once.

### Gaps

- Issue texts for Knight's Eye, LiChess Tools, chess-insights and Chess_analyzer were read through a summarising page reader. Apart from words in quotation marks, treat them as paraphrases.

## 5. Has anyone compared such an algorithm with Chess.com's own labels?

### Takeaway

Yes. open-brilly-finder (November and December 2026) published per-move Chess.com Game Review labels for 77,696 moves, and it is by far the best evidence. It shows a simple core rule, and it shows that the main limit is the local engine choosing a different top move from Chess.com's. Its trained model is the closest match in the open; among hand-written rules, Knight's Eye finds more and the WintrChess rules are more precise.

### Cited Findings

#### What the Chess.com labels show (open-brilly-finder)

- The offer test in section 2 covers 8,290 of 8,295 Brilliants from seven titled players' accounts, and only 32,584 of 262,215 moves pass it — [REPORT](https://github.com/Dash1971/open-brilly-finder/blob/2b9ce539d27187beb23a8a7f785713da0e1e903f/studies/brilliant-exchange-2026-11-22/REPORT.md)
- The same position and move get the same label 99% of the time (1,574 of 1,590 repeats), so the badge follows a rule — [REPORT](https://github.com/Dash1971/open-brilly-finder/blob/2b9ce539d27187beb23a8a7f785713da0e1e903f/studies/brilliant-exchange-2026-11-22/REPORT.md)
- In 1,005 games reviewed again on 2026-11-22, the accounts had 1,194 Brilliants. 1,189 pass the offer test. **All 1,189 were Chess.com's own top move; of 1,526 offers that were not its top move, none was Brilliant.** 1,187 gave up more than the move captured, none left the mover worse than -0.17, and 1,178 were not played in check — [REPORT](https://github.com/Dash1971/open-brilly-finder/blob/2b9ce539d27187beb23a8a7f785713da0e1e903f/studies/brilliant-exchange-2026-11-22/REPORT.md)
- Chess.com defines the badge as "when you find a good piece sacrifice" — [help article](https://support.chess.com/en/articles/8572705-how-are-moves-classified-what-is-a-blunder-or-brilliant-etc)
- The top-move finding conflicts with the same help page, which says "always the best or nearly best move in the position" — [help article](https://support.chess.com/en/articles/8572705-how-are-moves-classified-what-is-a-blunder-or-brilliant-etc). The study's accounts are all rated 2400 or higher and Chess.com says it is more generous to newer players, so "nearly best" may still apply to lower ratings.
- About one in four moves that meet all these conditions is still not Brilliant. A piece moved into danger that cannot be won straight back is Brilliant 93% of the time. A piece left hanging while the mover makes a threat at least as large is Brilliant 17% of the time — [REPORT](https://github.com/Dash1971/open-brilly-finder/blob/2b9ce539d27187beb23a8a7f785713da0e1e903f/studies/brilliant-exchange-2026-11-22/REPORT.md)
- Offers go stale: the share falls from 61% on the first move a piece is on offer to 3% after four moves — [REPORT](https://github.com/Dash1971/open-brilly-finder/blob/2b9ce539d27187beb23a8a7f785713da0e1e903f/studies/brilliant-exchange-2026-11-22/REPORT.md)
- **Engine limit.** Stockfish's first choice matches Chess.com's on 59% of Brilliants at depth 8, 67% at depth 12 and 79% at depth 22. With Chess.com's own numbers 398 of 416 test Brilliants meet the conditions; with Stockfish's numbers and first choice only 261 do — [REPORT](https://github.com/Dash1971/open-brilly-finder/blob/2b9ce539d27187beb23a8a7f785713da0e1e903f/studies/brilliant-exchange-2026-11-22/REPORT.md)
- Labels move over time: 60 of 1,170 gallery Brilliants are no longer Brilliant in today's review, and 84 of today's 1,194 are not in the gallery — [REPORT](https://github.com/Dash1971/open-brilly-finder/blob/2b9ce539d27187beb23a8a7f785713da0e1e903f/studies/brilliant-exchange-2026-11-22/REPORT.md)
- Opening theory is Book on Chess.com and never Brilliant. The model wrongly awards 6.Nxf7 in the Fried Liver and 4...Nxe4 in the Four Knights. The suggested fix is the CC0 [Lichess opening list](https://github.com/lichess-org/chess-openings) — [README](https://github.com/Dash1971/open-brilly-finder/blob/2b9ce539d27187beb23a8a7f785713da0e1e903f/studies/brilliant-exchange-2026-11-22/README.md)

#### Head-to-head numbers

| Sample | Detector | Brilliants found | False calls | Source |
|---|---|---|---|---|
| 337 games, 10,651 moves, 439 Brilliants | En Croissant | 99 (22.6%) | 21 | [benchmark](https://github.com/Dash1971/open-brilly-finder/blob/2b9ce539d27187beb23a8a7f785713da0e1e903f/docs/benchmarks/README.md) |
| Same | Mute Exchange v8 (trained) | 304 (69.2%) | 15 | [benchmark](https://github.com/Dash1971/open-brilly-finder/blob/2b9ce539d27187beb23a8a7f785713da0e1e903f/docs/benchmarks/README.md) |
| 150 other games | Mute Exchange v8 / v9 | 34 / 38 | 13 / 10 | [benchmark](https://github.com/Dash1971/open-brilly-finder/blob/2b9ce539d27187beb23a8a7f785713da0e1e903f/docs/benchmarks/README.md) |
| 3,724 selected moves, 917 Brilliants | wintrchess-lib | 287 (31.3%) | 20 | [comparisons](https://github.com/Dash1971/open-brilly-finder/blob/2b9ce539d27187beb23a8a7f785713da0e1e903f/studies/brilliant-selective-2026-11-06/COMPARISONS.md) |
| Same | Knight's Eye | 590 (64.3%) | 142 | [comparisons](https://github.com/Dash1971/open-brilly-finder/blob/2b9ce539d27187beb23a8a7f785713da0e1e903f/studies/brilliant-selective-2026-11-06/COMPARISONS.md) |
| Same | Earlier trained forest | 452 (49.3%) | 6 | [comparisons](https://github.com/Dash1971/open-brilly-finder/blob/2b9ce539d27187beb23a8a7f785713da0e1e903f/studies/brilliant-selective-2026-11-06/COMPARISONS.md) |
| 177 reviews, 96 Brilliants | WintrChess rule | 49 (51%) | 11 | [chess-insights PR 10](https://github.com/grumpyboomer/chess-insights/pull/10) |
| Same | chess-insights trained model | 71 (74%) | 7 | [chess-insights PR 10](https://github.com/grumpyboomer/chess-insights/pull/10) |
| 1,148 moves, 17 Brilliants (reported in an issue, not reproduced) | WintrChess rule | 9 (53%) | 0 | [Knight's Eye issue 10](https://github.com/knights-eye-chess/move-classifier/issues/10) |
| 100 games, 100 Brilliants (July 2026) | Chessigma / Chessiro / WintrChess / Chessitup / Chesskit | 93% / 90% / 45% / 41% / 23% | Precision 95% / 75% / 73% / 62% / 51% | [Chessigma benchmark](https://www.chessigma.com/benchmarks/brilliant) |

- The open-brilly authors warn that these samples use different settings and "do not establish that one project is best" — [comparisons](https://github.com/Dash1971/open-brilly-finder/blob/2b9ce539d27187beb23a8a7f785713da0e1e903f/studies/brilliant-selective-2026-11-06/COMPARISONS.md)
- The open-brilly numbers for its own model, and Chessigma's numbers for its own product, come from interested parties. Chessigma's algorithm is not published — [Chessigma benchmark](https://www.chessigma.com/benchmarks/brilliant)
- An academic study predicted which moves **human** annotators called brilliant (79% accuracy). A move was more likely to be called brilliant if a weak engine rated it lower. It did not use Chess.com's labels — [arXiv 2406.11895](https://arxiv.org/abs/2406.11895)

### Inferences

#### How good is the simple core rule? (My recount)

The two tables hold 8,480 candidate moves with a Chess.com review label, 1,249 of them Brilliant. All 1,005 games together have 1,254 Brilliants in 77,696 moves: 1.6% of moves, or about 1.25 per game for both sides. Each row below adds one condition to the row above.

| Condition | With Chess.com's top move and score | With Stockfish 18 at depth 12 |
|---|---|---|
| Offer of 2 or more | 1,249 of 8,480 flagged are right (14.7%) | same |
| Offer larger than captured value | 1,247 of 4,913 (25.4%) | same |
| Not in check, no promotion | 1,231 of 4,045 (30.4%) | same |
| Engine's first choice | 1,231 of 2,137 (57.6%) | 843 of 1,610 (52.4%) |
| Not worse afterwards (-0.20 on Chess.com's scale, -0.10 for Stockfish) | 1,231 of 1,714: **71.8% right, 98.6% found** | 823 of 1,216: **67.7% right, 65.9% found** |

Splitting the moves in the last row by the **type of offer** separates them well:

| Type | Description | Brilliant, Chess.com numbers | Brilliant, Stockfish first choice |
|---|---|---|---|
| T1 | The moved piece is on offer, and its full value cannot be won back on another square at once | 852 of 920 (93%) | 584 of 645 (91%) |
| T2 | The moved piece is on offer, but its full value can be won back on another square at once | 88 of 157 (56%) | 63 of 125 (50%) |
| T3 | Standing piece, new offer, own threat smaller than the offer, not won back elsewhere | 187 of 262 (71%) | 114 of 169 (67%) |
| T4 | As T3, but the piece was already on offer after the mover's previous move | 58 of 117 (50%) | 30 of 75 (40%) |
| T5 | Standing piece, and the mover's own threat is at least as large, or the value is won back elsewhere | 46 of 258 (18%) | 32 of 202 (16%) |

**A material lead lowers the chance.** Among moves that pass the core rule, 46% (78 of 168) are Brilliant when the mover was already 3 or more points ahead before the move, against 75% (1,153 of 1,546) otherwise. For T1 the figures are 63% and 95%. The study reports the same pattern (63 of 118, 53%) in [study-stats.json](https://github.com/Dash1971/open-brilly-finder/blob/2b9ce539d27187beb23a8a7f785713da0e1e903f/studies/brilliant-exchange-2026-11-22/data/study-stats.json).

Rules built from these types:

| Badge given to | Engine condition | Precision | Found |
|---|---|---|---|
| T1, T3 | Chess.com's top move | 87.9% (1,039 of 1,182) | 83.2% |
| T1, T2, T3 | Chess.com's top move | 84.2% (1,127 of 1,339) | 90.2% |
| T1, T3, lead below 3 | Chess.com's top move | 91.0% (977 of 1,074) | 78.2% |
| T1, T3 | Stockfish depth 12, first choice | 85.7% (698 of 814) | 55.9% |
| T1, T3, lead below 3 | Stockfish depth 12, first choice | 88.1% (669 of 759) | 53.6% |
| T1, T3 | Stockfish depth 12, loss up to 2 points | 81.3% (846 of 1,040) | 67.7% |
| **T1, T3, lead below 3** | **Stockfish depth 12, loss up to 2 points** | **87.3% (805 of 922)** | **64.5%** |

- On the 337 test games used above, the last rule finds 275 of 439 Brilliants (63%) with 34 false calls. En Croissant found 99 with 21 false, and the trained model 304 with 15 false. The comparison is close but not exact: the published rows used Stockfish 19 output, mine used the study's Stockfish 18 columns.
- **Caveat.** I chose the types and the lead limit after looking at all labelled rows, including the test games. The last rule is about equally precise on training rows (86.9%) and test rows (88.0%), but this is a stability check, not an independent test.

#### Which conditions in other projects hurt? (My recount, 1,249 Brilliants)

| Condition | Used by | Real Brilliants it rejects |
|---|---|---|
| Second line must be more than 10 points worse | En Croissant | 71%; only 29% are both Stockfish's first choice and more than 10 points clear |
| Net sacrifice of at least 3 | chess-game-review | 65% |
| Only the moved piece counts | Chess_analyzer, chess-game-review, brillant | 23% |
| Net sacrifice of at least 2 | wintrchess-lib, chessYes | 18% |
| Not a recapture | brillant | 15% |
| Win chance before at most 92% | chess-game-review | 12% |
| Score after below +700 | wintrchess-lib | 9% on Stockfish's scale; 48% if Chess.com's own scores were used |
| Second line below +700 | freechess, WintrChess, wintrchess-lib | 5% |
| Not in check before | freechess, WintrChess, Knight's Eye | 1.2% |
| No promotion | several | 0.1% |

- **The "mate in 1 after taking" veto is wrong for matching Chess.com.** 156 moves pass the core rule but would be refused by a wintrchess-lib style counter-threat rule only because taking allows mate in 1. 135 of them (87%) are Brilliant. A queen left for a mate (Legal's Mate) is the classic case, and the [open-brilly report](https://github.com/Dash1971/open-brilly-finder/blob/2b9ce539d27187beb23a8a7f785713da0e1e903f/studies/brilliant-exchange-2026-11-22/REPORT.md) lists it as Brilliant.
- **An "already winning" limit on the second line does not show in this data.** Among moves that pass the core rule, 71% are Brilliant when Stockfish's second line is below +500, 75% at +500 to +699, 75% at +700 or more, and 79% (22 of 28) when the second line is also a mate. This conflicts with the help page, which says the player should not be completely winning without the move ([help article](https://support.chess.com/en/articles/8572705-how-are-moves-classified-what-is-a-blunder-or-brilliant-etc)). The groups above +700 are small (79 moves). The material lead above may be how that idea shows up in practice.
- **"It was lost anyway" is too strong as a blanket veto.** T1 moves with a piece that was already on offer on its old square are Brilliant in 130 of 155 cases (84%), against 94% for other T1 moves.
- **Exchange sacrifices count.** A rook offered for a net loss of exactly 2 points was Brilliant in 242 of 314 cases (77%).

#### Which project is closest to Chess.com?

- **Overall: Mute Exchange** (open-brilly-finder), because it was trained on the labels. It needs 91 features and is AGPL-3.0.
- **Hand-written rules:** Knight's Eye found twice as many Brilliants as wintrchess-lib on the same selected moves, but with seven times as many false calls. Four separate measurements put the WintrChess rules at 31% to 53% found, with precision between 73% and 100%.
- En Croissant and Chesskit are the furthest away: both miss about three quarters.

### Gaps

- The seven studied accounts are all rated 2400 or higher. Their opponents' moves are in the tables too, but without ratings. I found no public data on how Chess.com's rule loosens for lower-rated players.
- No study measured Komodo, or any engine other than Stockfish, against Chess.com's top move.
- About one award in ten remains unexplained even with Chess.com's own numbers, according to the [open-brilly report](https://github.com/Dash1971/open-brilly-finder/blob/2b9ce539d27187beb23a8a7f785713da0e1e903f/studies/brilliant-exchange-2026-11-22/REPORT.md).

## 6. What is the cheapest reliable test for a sound piece sacrifice with a UCI engine?

### Takeaway

Use a legal static exchange evaluation on **all** own pieces after the move, minus what the move captured, and then one normal engine search with two lines. The exchange test costs almost nothing and covers practically every Brilliant; the engine only has to confirm that the move is first choice and not worse afterwards.

### Cited Findings

- **Exchange evaluation** resolves captures on one square, cheapest attacker first, and either side may stop when continuing would lose material. A variant forces the first capture — [Chess Programming Wiki](https://www.chessprogramming.org/Static_Exchange_Evaluation)
- One exchange question covers 8,290 of 8,295 Brilliants, and about one move in eight passes it — [open-brilly report](https://github.com/Dash1971/open-brilly-finder/blob/2b9ce539d27187beb23a8a7f785713da0e1e903f/studies/brilliant-exchange-2026-11-22/REPORT.md)
- Pinned attackers cannot really capture. Chess_analyzer had to restrict its test to legal captures — [move_classifier.py L70-L80](https://github.com/imutkarsht/Chess_analyzer/blob/7f6a103baeafbf1d88dced105d5e7d45f83c7534/src/backend/analysis/move_classifier.py#L70-L80)
- An exchange on one square does not see a fork or a pawn attack that wins the piece back elsewhere, as in 4...Nxe4 5.Nxe4 d5 — [open-brilly README](https://github.com/Dash1971/open-brilly-finder/blob/2b9ce539d27187beb23a8a7f785713da0e1e903f/studies/brilliant-exchange-2026-11-22/README.md)
- **Following the engine line** made Knight's Eye labels change between Stockfish 18 and 19 — [issue 7](https://github.com/knights-eye-chess/move-classifier/issues/7). It also produced Chesskit's false Splendid on a king move — [issue 46](https://github.com/GuillaumeSD/Chesskit/issues/46)
- **Capture-only search** does not see quiet replies or mates — [En Croissant issue 1160](https://github.com/franciscoBSalgueiro/en-croissant/issues/1160)
- **Passing the turn** shows what was already hanging before the move and what the mover threatens after it. It is only legal when the side that passes is not in check, and the en passant right must be cleared — [extract_moves.py](https://github.com/Dash1971/open-brilly-finder/blob/2b9ce539d27187beb23a8a7f785713da0e1e903f/studies/brilliant-exchange-2026-11-22/code/extract_moves.py), [features2.py](https://github.com/Dash1971/open-brilly-finder/blob/2b9ce539d27187beb23a8a7f785713da0e1e903f/studies/brilliant-exchange-2026-11-22/code/features2.py)
- **Restricting the search to chosen moves** is part of the UCI `go` command: `searchmoves` followed by the moves. In Stockfish it must be the last option on the line — [Stockfish uci.cpp](https://github.com/official-stockfish/Stockfish/blob/master/src/uci.cpp)
- Searching accepted and declined replies separately gave only a small gain: 311 to 324 found instead of 298, at about the same number of false calls — [open-brilly METHODS](https://github.com/Dash1971/open-brilly-finder/blob/2b9ce539d27187beb23a8a7f785713da0e1e903f/studies/brilliant-exchange-2026-11-22/METHODS.md)

### Inferences

| Method | Cost | What it is good for | Pitfalls |
|---|---|---|---|
| Legal exchange evaluation after the move | Negligible, no engine | Finding the offer | Must use legal captures, cover all own pieces and subtract the captured value. Blind to forks and mates |
| The same test on earlier positions | Same | Separating new offers from old ones and rescues | Needs the position after the mover's previous move |
| Pass the turn after the move | Same | Measuring the mover's own threat (T5) | Not possible when the move gives check |
| Best exchange after each acceptance | Same | Seeing whether the value comes straight back (T2, T5) | Material only; quiet follow-ups are missed |
| Material along the engine line | Free with any search | Explaining a move to a user | Depends on depth and version. **My recount:** the engine's best reply takes an offered piece in only 605 of 1,249 Brilliants (48%), so the line often shows no sacrifice at all |
| Capture-only search | Small | Offers on several squares at once | Counts illegal ideas as real when a mate threat forbids taking |
| Two engine lines from the root | One search | Confirming first choice | A required gap between lines destroys recall |
| `searchmoves` on the sacrifice and on the best quiet move | One or two extra searches | Comparing with and without the sacrifice | Little benefit for the badge; useful when the move is not in the first lines |
| Searching every acceptance | One search per capture | Extra safety at low depth | The score after the move already includes the opponent's best reply, so this is only a depth check |

- The score after the move is the safest soundness test. If the opponent's best reply still leaves the mover at 0 or better, then accepting the piece cannot be better for the opponent than that.
- The weak point is engine agreement, not the sacrifice test. In my recount, played candidates that were Stockfish's first choice at depth 12 were also Chess.com's top move 93% of the time (1,497 of 1,610). For candidates that were not first but lost less than 1 point it was 64%, and for a loss of 2 to 5 points 37%. These moves were chosen by strong players, so the figures will be lower for arbitrary legal moves. The 93% does not conflict with the 67% in section 5, which counts how often Stockfish finds the moves that did become Brilliant.

### Gaps

- I did not verify how Komodo handles `searchmoves` or multiple lines. Its documentation should be checked before relying on either.
- I ran no engine, so I have no timing figures.

## 7. Recommended algorithm

### Takeaway

Find offers by legal exchange evaluation, require a move at or very near the engine's first choice that leaves the mover no worse than equal, then let the type of offer and the material lead decide. On published Chess.com labels, 87% of its awards are right and it finds 64% of all Brilliants with Stockfish at depth 12; with Chess.com's own engine numbers it reaches 91% and 78% (my recount, mostly players rated 2400 or higher).

### Cited Findings

- The four core conditions (offer of 2 or more, top move, net material given up, not worse) come from Chess.com's own review labels — [open-brilly report](https://github.com/Dash1971/open-brilly-finder/blob/2b9ce539d27187beb23a8a7f785713da0e1e903f/studies/brilliant-exchange-2026-11-22/REPORT.md)
- The definitions of "old offer", "own threat" and "won back at once" follow the published feature code — [features2.py](https://github.com/Dash1971/open-brilly-finder/blob/2b9ce539d27187beb23a8a7f785713da0e1e903f/studies/brilliant-exchange-2026-11-22/code/features2.py), [v6ref.py](https://github.com/Dash1971/open-brilly-finder/blob/2b9ce539d27187beb23a8a7f785713da0e1e903f/studies/brilliant-exchange-2026-11-22/code/v6ref.py)
- The Book exclusion follows the study's recommended rule: everything up to the last named opening position of the game — [README](https://github.com/Dash1971/open-brilly-finder/blob/2b9ce539d27187beb23a8a7f785713da0e1e903f/studies/brilliant-exchange-2026-11-22/README.md)
- The rule "keep an available mate" follows the largest group of false calls found by chess-insights — [pull request 6](https://github.com/grumpyboomer/chess-insights/pull/6)

### Inferences

#### Pseudo-code

```
VALUE = {pawn:1, knight:3, bishop:3, rook:5, queen:9, king:100}

# ---------- exchange evaluation, legal captures only ----------
function capture_gain(pos, m):            # m is played for certain
    g = VALUE[piece captured by m]        # en passant = 1
    if m promotes: g += VALUE[new piece] - 1
    next = pos after m
    if next is checkmate: return g
    return g - best_gain_on(next, m.to)

function best_gain_on(pos, sq):           # side to move may also decline
    m = legal capture on sq by the least valuable piece
    if none: return 0
    return max(0, capture_gain(pos, m))

function offers(pos, me):                 # opponent is to move in pos
    best = {}
    for each legal capture m of my knight, bishop, rook or queen:
        best[m.to] = max(best[m.to], capture_gain(pos, m))
    return entries with a value > 0

function best_capture(pos):               # any victim, pawns included
    return (gain, square) of the legal capture with the highest capture_gain,
           or (0, none)

function pass_turn(pos):                  # same board, other side to move
    if side to move is in check: return none
    return pos with side to move flipped and en passant cleared

# ---------- step 1: board test, no engine ----------
function offer_type(earlier, before, move, me):
    # earlier = position after my previous move, opponent to move (may be none)
    if I am in check in before, or move promotes: return none
    if before has only one legal move: return none
    after = before + move
    if after ends the game: return none

    O = offers(after, me)
    if O is empty: return none
    (sq, offer) = entry of O with the highest value   # tie: more valuable piece
    if offer < 2: return none
    if VALUE[captured by move] - offer >= 0: return none      # a fair trade

    # What do I win at once if the piece is taken in the way that is worst for me?
    (back, back_sq) = the smallest best_capture(after + a)
                      over all legal captures a on sq with capture_gain > 0
                      that do not checkmate me
    won_back_elsewhere = (back >= offer and back_sq != sq)

    if sq == move.to:
        return won_back_elsewhere ? T2 : T1

    p = pass_turn(after)
    threat = p exists ? best_capture(p).gain : 0
    if threat >= offer or won_back_elsewhere: return T5
    old = earlier exists and the same piece stood on sq
          and sq is in offers(earlier, me)
    return old ? T4 : T3

# ---------- step 2: engine test ----------
TOLERANCE = 2                             # win-chance points, 0 to 100

function win_chance(score):               # my view
    if score is a mate: return 100 if I give it, else 0
    return 100 / (1 + exp(-0.00368208 * score.centipawns))

function engine_ok(before, move, lines, score_after):
    # lines       = one search of 'before' with at least 2 lines, best first
    # score_after = search of the position after the move, my view
    loss = win_chance(lines[1].score) - win_chance(score_after)
    if move is not lines[1].move and loss > TOLERANCE: return false
    if score_after < -10 centipawns or I get mated: return false
    if lines[1] is a mate for me and score_after is not: return false   # not measured
    return true

# ---------- step 3: decision ----------
# Share labelled Brilliant in the review table, Stockfish depth 12, loss up to 2 points
#              lead < 3   lead >= 3
CHANCE = { T1: 0.91       0.42
           T3: 0.72       0.21
           T2: 0.52       0.20      # only 5 moves in the second column
           T4: 0.45       0.17
           T5: 0.14       0.16 }

function brilliant(earlier, before, move, lines, score_after, in_book):
    if in_book: return NO
    t = offer_type(earlier, before, move, me)
    if t is none: return NO
    if not engine_ok(before, move, lines, score_after): return NO
    lead = my material - opponent's material in 'before'
    return ((t is T1 or T3) and lead < 3) ? YES : NO     # add T2 to find more
```

#### Settings

| Setting | Start value | Reason |
|---|---|---|
| Smallest offer | 2 points, before subtracting the capture | Covers 1,249 of 1,254 Brilliants in the review table |
| Smallest net loss | 1 point | Requiring 2 loses 18% of real Brilliants |
| Lowest score after | -10 centipawns | Lowest seen on Chess.com was -0.17, on a scale about 1.7 times larger |
| TOLERANCE | 2 win-chance points at low depth, 0 for the fewest false calls | From 0 to 2, precision goes from 88% to 87% and the share found from 54% to 64% |
| Material lead before the move | Below 3 points | Raises precision from 81% to 87% and costs 3 points of recall |
| Book | Reject | Only 3 of 1,714 moves that pass the core rule are labelled Book, but opening traps are common at lower ratings |
| Search depth | As deep as time allows, 18 or more | Agreement with Chess.com's top move rises from 59% at depth 8 to about 79% at depth 22 |

Conditions to leave out, although popular projects use them: a gap to the second line, a veto when taking allows mate in 1, an upper limit on the score after the move, a limit of about +700 on the second line, and "only the moved piece counts".

#### Using it to hunt for brilliant moves

1. For every legal move, run `offer_type`. This needs no engine. Drop moves without a type.
2. Search the position with several lines. Search the remaining candidates with `searchmoves` if they are not among the lines.
3. Among candidates that pass `engine_ok`, prefer the highest `CHANCE`: T1, then T3, then T2.
4. Check a close second choice with a deeper search instead of dropping it. In the table, T1 moves with a loss of 1 to 2 points at depth 12 were Brilliant in 26 of 30 cases. In the end the move must be Chess.com's top move: none of the study's 1,526 other offers earned the badge.
5. After a declined offer, do not count on a second badge for leaving the same piece there (T4). Moving that piece to another square where it can be taken is a new offer: 41 of 52 such T1 moves (79%) were Brilliant.

#### Test positions with Chess.com's own label

From the published review table ([candidates.csv.gz](https://github.com/Dash1971/open-brilly-finder/blob/2b9ce539d27187beb23a8a7f785713da0e1e903f/studies/brilliant-exchange-2026-11-22/data/candidates.csv.gz)). In all of them the move was the top move for both Chess.com and Stockfish.

| Type | Position before the move | Move | Offer / captured | Chess.com label |
|---|---|---|---|---|
| T1 | `r4rk1/1pqnbppp/2ppb3/p7/P3PB2/2NB1Q1P/1PP2PP1/R3R1K1 w - - 2 16` | Nd5 | 2 / 0 | Brilliant |
| T1 | `5rk1/p3Rp1p/3p1Qp1/2rN4/8/5P2/P1q2P1P/4R1K1 w - - 2 23` | Rxf7 | 5 / 1 | Brilliant |
| T1, taking allows mate in 1 | `r1bq1rk1/pp3p2/2p1p1p1/4BnNp/3P1Pn1/2PB4/PP2Q3/2KR3R w - - 1 17` | Qxg4 | 9 / 3 | Brilliant |
| T1 | `rnbqkbnr/pppp2pp/5p2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 3` | Nxe5 | 3 / 1 | Great |
| T2 | `6k1/p1p5/b5p1/3q4/3rP1pP/1P2R1P1/4Q1K1/5R2 b - - 0 37` | Rxe4 | 5 / 1 | Brilliant |
| T2 | `r1bq1rk1/p3bppp/1pn1p3/2ppP2n/3P4/2PB1NB1/PP1N1PPP/R2QK2R w KQ - 1 11` | Ng5 | 3 / 0 | Best |
| T3 | `rnbq1rk1/pp2bppp/4pn2/8/3p3Q/2NB1N2/PPP3PP/R1B2RK1 w - - 0 11` | Bg5 | 2 / 0 | Brilliant |
| T3, taking allows mate in 1 | `6k1/pp3ppp/8/2p1p3/1qP1P3/1P3PPB/P2rQ2P/1K5R w - - 3 23` | Rd1 | 9 / 0 | Brilliant |
| T3 | `3r2k1/1p3pp1/5n1p/1P2p3/p1b5/3RBPN1/P3K1P1/R7 w - - 0 29` | Rd1 | 2 / 0 | Great |
| T4 | `1r2k2r/1p2bp1p/pq1pp1pP/n1p3P1/b3PP2/P1PP1Q2/BP1BN3/2KR3R w k - 3 24` | Kb1 | 2 / 0 | Brilliant |
| T4 | `r1bq1rk1/ppp3pp/3b4/3pPp2/4n3/2PB1P2/PP4PP/RNBQR1K1 b - - 0 10` | Bxe5 | 2 / 1 | Best |
| T5 | `r3kb1r/p1q1nppp/1pb1p3/1B2P3/3P1BQ1/P4N2/5PPP/R4RK1 w kq - 3 16` | Rac1 | 3 / 0 | Best |

T4 positions also need the position after the mover's previous move, which a single FEN does not contain. The full table has 8,480 labelled positions and is the best public test set for an implementation.

### Gaps

- The pseudo-code has not been run. Its hit rates come from counting the study's published feature columns, not from an implementation.
- Lower-rated accounts, bot accounts and other engines are untested. Chess.com says it is more generous to newer players ([help article](https://support.chess.com/en/articles/8572705-how-are-moves-classified-what-is-a-blunder-or-brilliant-etc)), so real results at lower ratings could be better than these figures.
- The table contains moves that strong players chose. A program that looks for sacrifices on purpose will produce more unusual moves, so its hit rate may differ.
- The label table belongs to an AGPL-3.0 repository. Check the terms before shipping any of it.
