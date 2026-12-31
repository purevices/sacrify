# How Chess.com decides that a move is "Brilliant" (!!) in Game Review (state on 31 December 2026)

Evidence tags used in every finding:
- **[OFFICIAL]** Chess.com help page, news post, changelog or article.
- **[STAFF]** a named Chess.com employee speaking.
- **[MODERATOR]** a Chess.com forum moderator. The role is unpaid ([moderator application post](https://www.chess.com/forum/view/community/the-chess-community-needs-you)), so treat it as well informed, not as a company statement.
- **[MEASURED]** a third-party project that compared its rules with real Chess.com labels. I read the reports and code; I did not re-run anything.
- **[PLAYER]** a player's report or guess.

Reading limits: pages were read through a fetch tool that returns quotes in short pieces, so long quotes below are joined from consecutive pieces. Check the live page before printing a quote verbatim. web.archive.org, reddit.com and YouTube transcripts could not be opened.

## 1. What do Chess.com's own pages say a Brilliant move is today?

### Takeaway
A Brilliant is the best or nearly best move that is also "a good piece sacrifice", does not leave you in a bad position, and was not played when you were completely winning anyway. Sacrifice is defined more loosely for newer players. Chess.com publishes no number for any of these conditions.

### Cited Findings
Main help page, "How are moves classified?", marked "Updated over 2 weeks ago" when read on 31 Dec 2026. All of these are **[OFFICIAL]** — [Help page](https://support.chess.com/en/articles/8572705-how-are-moves-classified-what-is-a-blunder-or-brilliant-etc):
- **Move quality:** "Brilliant Moves are always the best or nearly best move in the position, but they are also special in some way."
- **Sacrifice:** "We replaced the old Brilliant algorithm with a simpler definition: a Brilliant move is when you find a good piece sacrifice."
- **Not bad afterwards:** "You should not be in a bad position after a Brilliant move"
- **Not already won:** "You should not be completely winning even if you hadn't found the move."
- **Rating:** "We are also more generous in defining a piece sacrifice for newer players compared to those who are higher-rated."
- **What "winning" means:** "The engine evaluation required to determine a winning, equal, or losing position varies according to the player's rating, similar to expected points."

Other official pages:
- **[OFFICIAL]** The Game Review help page describes Brilliant as "The best move - and tricky to find too!" It does not say "nearly best" there — [Game Review help page](https://support.chess.com/en/articles/8584089-how-does-game-review-work)
- **[OFFICIAL]** The announcement (page shows "Updated: Nov 9, 2022") uses the wider word "material": "Brilliant Moves must now sacrifice material in some way and must be the best, or nearly the best, move in a position." It adds that they "will also be a bit more generously awarded for newer players" — [Chess.com news](https://www.chess.com/news/view/chesscom-releases-new-game-review)
- **[OFFICIAL]** An instructional article by NM Jeremy Kane (updated 7 Feb 2024) adds conditions found nowhere on the help page — [Chess.com article](https://www.chess.com/article/view/how-to-play-a-brilliant-move):
  - "A brilliant move is usually a strong sacrifice of a piece or an exchange (a rook for a knight or bishop)."
  - "In the endgame, a brilliant sacrifice must be the only good move."
  - "In the opening or middlegame, a brilliant move must be strong, but it's OK if it's one of several good options."
  - "If you were winning in several ways before the sacrifice, then the move may be best, but it won't be brilliant."
- **[OFFICIAL]** The label is not final. The game-over summary runs "a quick version of Game Review on your device"; the full review "is processed on our servers" and "can sometimes update or change the data" (page dated 25 Jul 2025) — [Help page on changed labels](https://support.chess.com/en/articles/11845102-why-did-my-move-classification-change-in-game-review)

### Inferences
- The page was last edited around 15 Dec 2026, because it contains the Tricky label released that day. The Brilliant paragraph itself did not change then: a moderator quoted the same sentences on 3 Aug 2026 ([thread](https://www.chess.com/forum/view/site-feedback/sometimes-game-review-doesnt-accept-brilliant-moves)).
- "Even if you hadn't found the move" points at the best *other* move, not the evaluation before the move. The best-documented imitation tests it that way (section 7).
- "Nearly best" now most likely means at most 0.02 expected points lost (Best or Excellent). A sacrifice that is only a Good move or an Inaccuracy can now be labelled Tricky (section 4).

### Gaps
The official wording leaves these open:
- How far below the best move "nearly best" reaches.
- What evaluation counts as a "bad position" or "completely winning", at any rating.
- What counts as a sacrifice: pawns, a piece left hanging, temporary sacrifices, doomed pieces, repeated offers.
- Who is a "newer player" and what exactly is loosened for them.
- Which label wins when several fit. The page does not mention Forced at all.
- Whether the "only good move in the endgame" condition is really in the code. It appears only in the 2024 article, and no project I found has tested it.

## 2. What exactly counts as a "piece sacrifice"?

### Takeaway
Chess.com has never defined it. The best evidence is a simple test that almost every real Brilliant passes: after the move, the opponent can capture one of your knights, bishops, rooks or queens and come out at least 2 points ahead on that one square. That test is necessary but not sufficient.

### Cited Findings
**The core test**
- **[MEASURED]** 8,290 of 8,295 real Brilliants from seven accounts rated 2400+ pass the test above. Only about one move in eight passes it — [open-brilly-finder report, 22 Nov 2026](https://github.com/Dash1971/open-brilly-finder/blob/main/studies/brilliant-exchange-2026-11-22/REPORT.md)
- **[MEASURED]** Where Chess.com names the piece ("Rook Sacrifice"), it is the piece this test picks in 3,794 of 3,795 cases — [same report](https://github.com/Dash1971/open-brilly-finder/blob/main/studies/brilliant-exchange-2026-11-22/REPORT.md)
- **[MEASURED]** How it is computed: pawn 1, knight 3, bishop 3, rook 5, queen 9. Only legal captures on a single square count, each side takes with its least valuable attacker, and either side may stop — [methods](https://github.com/Dash1971/open-brilly-finder/blob/main/studies/brilliant-exchange-2026-11-22/METHODS.md), [code](https://github.com/Dash1971/open-brilly-finder/blob/main/studies/brilliant-exchange-2026-11-22/code/extract_moves.py)

**Case by case**
- **Pawns: no, as the thing offered.** The official word is "piece", and the test above skips pawns as victims yet still covers 99.9% of Brilliants — [methods](https://github.com/Dash1971/open-brilly-finder/blob/main/studies/brilliant-exchange-2026-11-22/METHODS.md)
- **A pawn move can still be Brilliant if it leaves a piece hanging.** **[PLAYER]** A pawn capture on e4 that left a bishop on g4 to be taken was marked Brilliant (Feb 2023) — [thread](https://www.chess.com/forum/view/game-analysis/how-is-this-move-a-brilliant-move)
- **Exchange sacrifice: yes.** **[OFFICIAL]** "a piece or an exchange (a rook for a knight or bishop)" — [Chess.com article](https://www.chess.com/article/view/how-to-play-a-brilliant-move). **[MEASURED]** It is also one of the five types in a set of 100 real Chess.com Brilliants — [Chessigma benchmark](https://www.chessigma.com/benchmarks/brilliant)
- **Piece moved to an attacked square: the standard case.** **[MEASURED]** "A piece you move into danger and cannot immediately win back is Brilliant 93% of the time" (once the other conditions in section 7 hold) — [report](https://github.com/Dash1971/open-brilly-finder/blob/main/studies/brilliant-exchange-2026-11-22/REPORT.md)
- **Another piece left hanging, or not saved: sometimes.**
  - **[MEASURED]** The rate falls "down to 17% when the mover's own threat is at least as big" — [report](https://github.com/Dash1971/open-brilly-finder/blob/main/studies/brilliant-exchange-2026-11-22/REPORT.md)
  - **[MEASURED]** Such "indirect" sacrifices are 11% of the 100-move set — [Chessigma](https://www.chessigma.com/benchmarks/brilliant)
- **Material won straight back: usually no.** **[MEASURED]** When the piece on offer is not the one that moved and can be won back at once, "only about one such offer in five is a chess.com brilliant" — [eloholic PR 50](https://github.com/isharghura/eloholic/pull/50)
- **Material won back later in the line: still counts in some cases.** **[MEASURED]** One analyzer began requiring that the sacrifice hold in Stockfish's best line. Its matches with real Chess.com Brilliants fell from 61 to 52 of 100, so some real Brilliants are only temporary sacrifices — [chess-analyzer](https://github.com/skullbyte/chess-analyzer)
- **Offer repeated from the previous turn: fades fast.** **[MEASURED]** The share marked Brilliant drops from 61% on the first move a piece is on offer to 3% after four moves — [report](https://github.com/Dash1971/open-brilly-finder/blob/main/studies/brilliant-exchange-2026-11-22/REPORT.md)
- **Recaptures and even trades: no.** **[MEASURED]** 1,187 of 1,189 Brilliants gave up more material than the move itself captured — [report](https://github.com/Dash1971/open-brilly-finder/blob/main/studies/brilliant-exchange-2026-11-22/REPORT.md)
- **Capturing sacrifices: yes, if you end up behind.** **[MEASURED]** Examples Chess.com marked: `Rxf6 gxf6`, and `Qxb8+ Bxb8 Bxb8` (queen for rook and bishop) — [eloholic PR 43](https://github.com/isharghura/eloholic/pull/43)
- **Played while in check: almost never.** **[MEASURED]** 1,178 of 1,189 were played when not in check — [report](https://github.com/Dash1971/open-brilly-finder/blob/main/studies/brilliant-exchange-2026-11-22/REPORT.md)
- **Only legal move: no.** It is labelled Forced (section 4).
- **Promotions: mixed.**
  - **[OFFICIAL]** "When there's a sacrifice that leads to promotion, there's a great chance that it will be a brilliant move." — [Chess.com article](https://www.chess.com/article/view/how-to-play-a-brilliant-move)
  - **[MEASURED]** A quiet move (such as pushing a passed pawn) that lets a piece be taken because the mover's own pawn then queens at a profit was Brilliant in 0 of 22 cases. When the move was a capture it was 3 of 5 — [eloholic sacrifice code](https://github.com/isharghura/eloholic/blob/main/src/analysis/sacrifice.ts)
- **The opponent need not accept.** **[OFFICIAL]** Repeated rook offers score "many, many brilliant moves" even when "your opponent keeps refusing to take it" — [Chess.com article](https://www.chess.com/article/view/how-to-play-a-brilliant-move)
- **Doomed piece: can count.** **[MODERATOR]** On a bishop move that abandoned a knight on a1 which could not be saved: "It's _technically_ a sacrifice of the knight and since the bishop move is best or good, depending on depth, that's how the classification works currently." (16 Dec 2022) — [thread](https://www.chess.com/forum/view/game-analysis/can-sombody-explain-me-why-this-is-a-brillant-move)

### Inferences
- The test looks static and local (one square, one exchange). That explains why it accepts temporary sacrifices and doomed pieces, and why it nets out a defended piece attacked by an equal one.
- A defended piece attacked by a cheaper one does pass: a defended knight that a pawn can take nets 2, and a defended rook that a minor piece can take nets 2.

### Gaps
- No percentage is reported for a *moved* piece that can be won back at once.
- No source shows a pure pawn sacrifice marked Brilliant, and Chess.com never says outright that pawns are excluded.
- Chess.com's Brilliant Moves page has filters for "specific types of brilliant moves", but only rook sacrifices are named ([15 Jun 2026 article](https://www.chess.com/news/view/announcing-advanced-stats)). The full type list would settle the pawn and exchange questions; it needs a Diamond login.

## 3. What is the Expected Points Model?

### Takeaway
A move is graded by how much it lowers your expected score (0 to 1), which is computed from the engine evaluation and your rating. The cut-offs are public and have been the same since at least August 2022. The curve that turns evaluation and rating into expected points is not public.

### Cited Findings
**[OFFICIAL]** Published cut-offs — [Help page](https://support.chess.com/en/articles/8572705-how-are-moves-classified-what-is-a-blunder-or-brilliant-etc)

| Label | Expected points lost |
|---|---|
| Best | 0.00 |
| Excellent | 0.00 to 0.02 |
| Good | 0.02 to 0.05 |
| Inaccuracy | 0.05 to 0.10 |
| Mistake | 0.10 to 0.20 |
| Blunder | 0.20 to 1.00 |

- **[OFFICIAL]** The model "uses data science to determine a player's winning chances based on their rating and the engine evaluation": "1.00 is always winning", "0.00 is always losing", "0.50 is even" — [Help page](https://support.chess.com/en/articles/8572705-how-are-moves-classified-what-is-a-blunder-or-brilliant-etc)
- **[MODERATOR]** The identical table was reposted from the help page on 26 Aug 2022 — [thread](https://www.chess.com/forum/view/general/move-evaluation-descriptions)
- **[OFFICIAL]** The Blunder row is not the whole rule. Since Game Review v2 (17 Mar 2023) a blunder must "not only drop the position's evaluation significantly but also lose material or allow checkmate" — [Chess.com news](https://www.chess.com/news/view/chesscom-launches-game-review-v2)
- **[MEASURED]** A fitted substitute for the hidden curve, tuned on games rated 200 to 3400 — [eloholic win-chance code](https://github.com/isharghura/eloholic/blob/main/src/analysis/winChance.ts):
  - `win% = 50 + 50 * (2 / (1 + exp(-0.00368208 * scale * cp)) - 1)`
  - `scale = clamp(0.5 + rating / 2000, 0.6, 2.2)`, or 1 if the rating is unknown
- **[MEASURED]** With that curve, the best-fitting bands differ slightly from the published ones: Excellent up to 0.025, Good 0.05, Inaccuracy 0.10 — [eloholic thresholds](https://github.com/isharghura/eloholic/blob/main/src/analysis/thresholds.ts)

### Inferences
- The same centipawn loss costs a strong player more expected points. On the fitted curve, starting from an equal position (my arithmetic, not Chess.com's):

| Loss | Rated 400 | Rated 1000 | Rated 2500 |
|---|---|---|---|
| 0.02 | 31 cp | 22 cp | 12 cp |
| 0.05 | 78 cp | 54 cp | 31 cp |
| 0.10 | 157 cp | 110 cp | 63 cp |
| 0.20 | 329 cp | 230 cp | 131 cp |

- Rating therefore affects Brilliant twice: through this curve ("nearly best", "bad", "completely winning") and through the separate, unexplained looser definition of a sacrifice.

### Gaps
- Chess.com's real curve is unpublished.
- It is not stated whether the player's own rating or both ratings are used. The wording ("the player's rating") suggests the mover's.

## 4. How do Great, Miss, Book, Forced (and Tricky) differ, and which one wins?

### Takeaway
Brilliant needs a sound sacrifice. Great needs a move critical to the result. Miss is an unpunished error. Book and Forced ignore quality altogether. Chess.com publishes no order of precedence, but measured labels show Book and Forced beating Brilliant, and the best open imitation checks Brilliant before Great.

### Cited Findings
**Definitions**
- **Great [OFFICIAL]:** moves "critical to the outcome of the game", such as "turning a losing position into an equal one, an equal position into a winning one" or "finding the only good move in a position". Also more generous for new players. No sacrifice is mentioned — [Help page](https://support.chess.com/en/articles/8572705-how-are-moves-classified-what-is-a-blunder-or-brilliant-etc)
- **Miss [OFFICIAL]:** "when you fail to capitalize on your opponent's mistake and miss the opportunity to gain a winning position, often resulting in an equal or worse outcome." — [Help page](https://support.chess.com/en/articles/8572705-how-are-moves-classified-what-is-a-blunder-or-brilliant-etc)
- **Book [OFFICIAL]:** "A conventional opening move" — [Game Review help page](https://support.chess.com/en/articles/8584089-how-does-game-review-work)
- **Tricky [OFFICIAL], new on 15 Dec 2026:** "a Good move or an Inaccuracy that puts your opponent in a hard spot. It's a sacrifice or tactical threat, like a fork or checkmate threat, that most players at your rating wouldn't play, and the best move isn't the same kind of threat. Retreats and simple recaptures don't count." — [Help page](https://support.chess.com/en/articles/8572705-how-are-moves-classified-what-is-a-blunder-or-brilliant-etc), [changelog](https://www.chess.com/blog/Product/whats-new-on-chess-com)
- **Forced:** neither help page defines it. **[PLAYER]** A member's guide says it appears "when you only have one legal move" — [member blog, 26 Dec 2026](https://www.chess.com/blog/gunvy-15/every-chess-com-game-review-move-icon-explained-from-brilliant-to-blunder). **[MEASURED]** "The only legal move" reproduces Chess.com's Forced label 100% both ways — [eloholic labels](https://github.com/isharghura/eloholic/blob/main/docs/labels.md)

**Who wins**
- **Book beats Brilliant [MEASURED]:** "a Book move is never Brilliant" ([study README](https://github.com/Dash1971/open-brilly-finder/blob/main/studies/brilliant-exchange-2026-11-22/README.md)). The Fried Liver's 6.Nxf7 is Book ([report](https://github.com/Dash1971/open-brilly-finder/blob/main/studies/brilliant-exchange-2026-11-22/REPORT.md)).
- **Exception [MEASURED]:** "Theory, but not on the way to a named line: a sacrifice there can still be brilliant, as on chess.com." — [eloholic classifier](https://github.com/isharghura/eloholic/blob/main/src/analysis/classify.ts)
- **Working order in the best-documented imitation [MEASURED]:** Book, Forced, Brilliant, Great, Best, Miss, then the loss bands — [eloholic classifier](https://github.com/isharghura/eloholic/blob/main/src/analysis/classify.ts)
- **Checkmate [MEASURED]:** "chess.com calls checkmate Best, even when it was the only good move." — [eloholic classifier](https://github.com/isharghura/eloholic/blob/main/src/analysis/classify.ts). A player did report a checkmate marked Brilliant in Feb 2023 ([thread](https://www.chess.com/forum/view/game-analysis/how-rare-are-brilliant-moves-in-computer-analysis?page=12)), so this is not fully settled.

**Fitted rules for Great and Miss [MEASURED]** — [eloholic thresholds](https://github.com/isharghura/eloholic/blob/main/src/analysis/thresholds.ts)
- Great: the engine's first choice, with the next move at least 0.10 worse and not itself winning.
- Miss: the opponent's last move lost at least 0.10, and yours lost at least 0.10 but no more than the opponent's loss plus 0.15.

### Inferences
- Tricky and Brilliant should not collide: Tricky is limited to Good and Inaccuracy, Brilliant to best or nearly best.
- A sacrifice that is also the only good move should be shown as Brilliant, not Great. This rests on the fitted order above; Chess.com does not say it.

### Gaps
- No official statement on precedence.
- The measured data predates Tricky or ignores it, so how Tricky changed borderline sacrifices is untested.

## 5. How has the rule changed between about 2020 and 2026?

### Takeaway
There was one real change to the Brilliant rule, in October 2021: from "a move the engine did not expect" to "a good piece sacrifice". Everything since has been new neighbouring labels, new engines and better checking, not a new definition.

### Cited Findings

| Date | Change | Source |
|---|---|---|
| By Feb 2019 | Brilliant already appears in the computer game report | [PLAYER] [thread of 21 Feb 2019](https://www.chess.com/forum/view/game-analysis/brilliant-moves-in-new-game-analysis-report) |
| **OLD RULE, until Oct 2021** | "a little bit about what the engine didn't expect and found later... as it parsed through the line" | [STAFF] Erik, [30 Mar 2021](https://www.chess.com/forum/view/game-analysis/erik-confirms-what-makes-a-move-brilliant) |
| **Oct 2021: CURRENT RULE starts** | Help page of 28 Oct 2021 brings in Classification V2 (expected points), "a good piece sacrifice", the new Great label and Missed Win | [OFFICIAL], quoted in [thread](https://www.chess.com/forum/view/game-analysis/erik-confirms-what-makes-a-move-brilliant); month confirmed by a [MODERATOR](https://www.chess.com/forum/view/general/has-it-become-easier-to-make-brilliant-moves) |
| Nov 2022 | Announcement to all members, because Brilliants were "too rare and sometimes not that brilliant" | [OFFICIAL] [news](https://www.chess.com/news/view/chesscom-releases-new-game-review) |
| Feb to Mar 2023 | Game Review v2: Miss added, Blunder must lose material or allow mate, book database "completely overhauled" | [OFFICIAL] [news, 17 Mar 2023](https://www.chess.com/news/view/chesscom-launches-game-review-v2). Users already saw Miss on [6 Feb 2023](https://www.chess.com/forum/view/game-analysis/new-miss-move). "Misses replaced Missed Wins": [MODERATOR](https://www.chess.com/forum/view/site-feedback/misses-vs-missed-wins) |
| 15 Jun 2026 | Brilliant Moves page collects every !! from rated games, with filters by type | [OFFICIAL] [news](https://www.chess.com/news/view/announcing-advanced-stats) |
| 16 Oct 2026 | "Improved how brilliant moves are verified on the game-over screen, so they are flagged more accurately." | [OFFICIAL] [changelog](https://www.chess.com/blog/Product/whats-new-on-chess-com) |
| 15 Dec 2026 | Tricky label added | [OFFICIAL] [changelog](https://www.chess.com/blog/Product/whats-new-on-chess-com) |

**CAPS and CAPS2**
- **[OFFICIAL]** These concern the accuracy score, not the !! label. CAPS2 is "an improved version of the original" CAPS (page dated 21 Jun 2025) — [Accuracy help page](https://support.chess.com/en/articles/8708970-how-is-accuracy-in-analysis-determined)

**Engine behind Game Review (sources conflict)**
- **[MODERATOR]** Oct 2022: "it's either Komodo or Dragon", hedged as "pretty sure" — [thread](https://www.chess.com/forum/view/game-analysis/what-is-chess-coms-current-engine-for-game-reviews-and-the-3200-bot)
- **[OFFICIAL]** 16 May 2025: Stockfish "powers all of Chess.com's analysis and Game Review" — [Chess.com article](https://www.chess.com/article/view/how-to-use-chess-engine)
- **[OFFICIAL]** 2 Dec 2026: "server-side analysis and Game Review run on Stockfish", Torch only local — [Komodo page](https://www.chess.com/terms/komodo-chess-engine)
- **[OFFICIAL]** 29 Dec 2026: "Torch, which powers Game Review and bots on Chess.com" and "If you've run a Game Review recently, you've already used Torch yourself." — [Chess.com news](https://www.chess.com/news/view/torch-wins-computer-chess-championship-over-stockfish)

### Inferences
- Torch is the more likely current engine. It is the newest and most explicit statement, and measured behaviour differs from Stockfish: evaluations about 1.7 times larger, and a different first choice on 21% of Brilliants even at depth 22 (section 7).
- Some third-party sites date the current definition to 9 Feb 2026 ([example](https://chessdrive.io/blog/chess-brilliant-move)) or to 2022. Both are wrong: the same definition was quoted in April 2022 from a page dated 28 Oct 2021.

### Gaps
- The old algorithm was never published. **[MODERATOR]** It "was never revealed" — [thread, 14 Apr 2023](https://www.chess.com/forum/view/general/what-classifies-as-a-brilliant-move)
- No date was found for the switch to Torch.
- No archived copies of the help page could be opened, so small wording edits between 2021 and 2026 may be missed.

## 6. What have staff said beyond the help page?

### Takeaway
Very little. One 2021 statement by Erik explains the intent, and the 2024 article adds the endgame and "several good options" conditions. Most detailed explanations come from volunteer moderators, not staff.

### Cited Findings
**Staff and company**
- **[STAFF]** Erik (Chess.com co-founder and CEO at the time; role from background knowledge, not the thread), 30 Mar 2021, on the old rule: "Engines and humans don't think the same. And so, that's just not a great definition for that. It tends to pull out some really weird stuff." — [transcribed in thread](https://www.chess.com/forum/view/game-analysis/erik-confirms-what-makes-a-move-brilliant)
- **[STAFF]** Same talk, on the goal of the new rule: "finding a move that seems counterintuitive at first but ends up being a winning move." — [same thread](https://www.chess.com/forum/view/game-analysis/erik-confirms-what-makes-a-move-brilliant)
- **[OFFICIAL]** "Brilliant moves only occur in competitive positions." (7 Feb 2024) — [Chess.com article](https://www.chess.com/article/view/how-to-play-a-brilliant-move)

**Moderators**
- **[MODERATOR]** 7 Mar 2023: "Brilliant moves are just ones that sacrifice material or allow material to be captured and are best or good." — [thread](https://www.chess.com/forum/view/general/has-it-become-easier-to-make-brilliant-moves)
- **[MODERATOR]** 16 Dec 2022: "Stockfish doesn't make the decision on what moves are classified; the review code used the evaluation though to decide." — [thread](https://www.chess.com/forum/view/game-analysis/can-sombody-explain-me-why-this-is-a-brillant-move)
- **[MODERATOR]** 12 Apr 2023: "It's really hard to program obviousness, or hard to see." On 23 Oct 2023: "Rating plays into the definition as well." — [thread](https://www.chess.com/forum/view/site-feedback/brilliant-moves-arent-all-that-brilliant)
- **[MODERATOR]** 3 Aug 2026: "Usually, the difference in move classification depends on the depth of the computer searches that were run." — [thread](https://www.chess.com/forum/view/site-feedback/sometimes-game-review-doesnt-accept-brilliant-moves)

### Inferences
- How hard a move is to find is the goal, but nothing suggests it is measured for Brilliant. The rule uses "sacrifice" as a stand-in. Tricky is the first label whose official text refers to what "most players at your rating wouldn't play".

### Gaps
- Reddit was blocked and YouTube transcripts did not load, so staff replies there are not covered. No developer interview about the classifier was found.

## 7. What oddities have players documented, and what do they reveal?

### Takeaway
The label rewards a sound, fresh, net-losing piece offer on the engine's first choice, whether or not the move is hard to find. Two open projects that tested this against real labels give usable numbers, and simple hand-written rules reach about 80% agreement on titled players' games.

### Cited Findings
**Trivial moves that were marked**
- **Doomed knight (Dec 2022):** **[PLAYER]**, confirmed as normal behaviour by a **[MODERATOR]**: a bishop move that left a lost knight on a1 was Brilliant — [thread](https://www.chess.com/forum/view/game-analysis/can-sombody-explain-me-why-this-is-a-brillant-move)
- **Seven in a row (Apr 2023):** **[PLAYER]** one combination produced seven Brilliants, six of them described as forced and obvious — [thread](https://www.chess.com/forum/view/site-feedback/brilliant-moves-arent-all-that-brilliant)
- **Stalemate rook trick:** **[OFFICIAL]** offering the same rook with check again and again, aiming for a stalemate draw, scored 12 and 13 Brilliants — [Chess.com article](https://www.chess.com/article/view/how-to-play-a-brilliant-move)
- **Offer already declined:** **[MEASURED]** `23...Rxg2+` was Brilliant, and after `24.Kh1` so was the quiet `24...Bd6`, which left the rook hanging — [open-brilly-finder](https://github.com/Dash1971/open-brilly-finder)
- **Other piece hanging:** **[MEASURED]** `33.Qf5` was Brilliant although the piece on offer was a different one, a rook that Black took with `33...Qxa7` — [open-brilly-finder](https://github.com/Dash1971/open-brilly-finder)
- **Already a piece up:** **[MEASURED]** Chess.com "rarely awards Brilliant in that situation, yet it awarded this one to a 1500-rated player" (a Greek Gift) — [report](https://github.com/Dash1971/open-brilly-finder/blob/main/studies/brilliant-exchange-2026-11-22/REPORT.md)

**Sacrifices that were not marked**
- **[MODERATOR]** Rook sacrifice in a daily game, 25 Mar 2025: not Brilliant "because you were already 'completely winning' without it", at +6 — [thread](https://www.chess.com/forum/view/general/i-sacrificed-the-rooooooooook-but-didnt-get-brilliant-why)
- **[MODERATOR]** Knight sacrifice labelled Good, 24 Mar 2025: "completely winning without it" and it "wasn't the best move" — [thread](https://www.chess.com/forum/view/community/chess-com-has-to-fix-this-major-issue)
- Known opening sacrifices (Book), only legal moves (Forced) and quiet passed-pawn pushes: see sections 2 and 4.

**Labels that change**
- **[PLAYER]** From Sep 2025 to Jun 2026, users reported Brilliants in the game-over summary that vanished in the full review — [thread](https://www.chess.com/forum/view/game-analysis/fake-review-summary-showing-brilliant-moves)
- **[PLAYER]** 3 Aug 2026: the site's trainer called a knight sacrifice brilliant and Game Review called the same move a mistake — [thread](https://www.chess.com/forum/view/site-feedback/sometimes-game-review-doesnt-accept-brilliant-moves)
- **[MEASURED]** 60 of 1,170 saved Brilliants were no longer Brilliant when Chess.com reviewed the games again — [report](https://github.com/Dash1971/open-brilly-finder/blob/main/studies/brilliant-exchange-2026-11-22/REPORT.md)
- **[MEASURED]** In 11 games reviewed twice, at least 10% of all labels differed — [eloholic labels](https://github.com/isharghura/eloholic/blob/main/docs/labels.md)

**What 1,194 Brilliants have in common [MEASURED]** — 1,005 games re-reviewed by Chess.com on 22 Nov 2026, players 2400+, typical depth 18 — [report](https://github.com/Dash1971/open-brilly-finder/blob/main/studies/brilliant-exchange-2026-11-22/REPORT.md), [methods](https://github.com/Dash1971/open-brilly-finder/blob/main/studies/brilliant-exchange-2026-11-22/METHODS.md)
- 1,189 passed the 2-point offer test. All 1,189 were Chess.com's own first choice.
- Of 1,526 offers that were not its first choice, none was Brilliant: "'Nearly best' does not count."
- "None left the mover worse than −0.17 by Chess.com's evaluation."
- "About one in four moves that meet all of them is still not Brilliant."
- Chess.com's evaluations run "about 1.7 times larger than Stockfish's" (correlation 0.97). Stockfish's first choice matched on 59% of Brilliants at depth 8, 67% at depth 12 and 79% at depth 22.

**A tested hand-written rule [MEASURED]** — [eloholic labels, 28 Dec 2026](https://github.com/isharghura/eloholic/blob/main/docs/labels.md), [thresholds](https://github.com/isharghura/eloholic/blob/main/src/analysis/thresholds.ts)
- Offer of at least 2 points; loses at most 0.05; mover keeps at least 0.45 expected points; no other move already ahead by 8 pawns (800 centipawns) unless the sacrifice forces mate.
- An earlier version of the same rule set that last limit at 5 pawns — [PR 50](https://github.com/isharghura/eloholic/pull/50)
- "With a forced mate already on the board, a sacrifice is only brilliant if it keeps the quickest one." — [classifier](https://github.com/isharghura/eloholic/blob/main/src/analysis/classify.ts)
- It uses 0.05 rather than 0.02 because its engine "often ranks chess.com's brilliant sacrifices just below best".
- Result on 500 held-out titled games: found 81% of Chess.com's Brilliants, and 78% of its own Brilliants were right. It found 86 of the 100 in the Chessigma set.

**Other results against real labels [MEASURED]**
- En Croissant needs a gap of more than 10 win-chance points to the second-best move. It found 99 of 439; 171 were out of reach because Stockfish preferred another move — [benchmark](https://github.com/Dash1971/open-brilly-finder/blob/main/docs/benchmarks/README.md)
- open-brilly-finder's 400-tree model found 304 of 439 with 15 false positives — [benchmark](https://github.com/Dash1971/open-brilly-finder/blob/main/docs/benchmarks/README.md)
- Chessigma reports 93 of 100 for its own closed-source detector, on its own benchmark — [Chessigma](https://www.chessigma.com/benchmarks/brilliant)

**How often it happens [MEASURED]** — [counts](https://github.com/isharghura/eloholic/pull/50), [games and ratings](https://github.com/isharghura/eloholic/pull/48)
- Titled Tuesday, 15 Dec 2026: 92 Brilliants in 282 games (about 1 in 3 games).
- PogChamps 6, rated 190 to 1350: 3 in 90 games. The same project gave 15 there and only 1 was right.

### Inferences
**What the oddities suggest**
- The rule does not ask whether the piece could have been saved (doomed knight).
- There is no limit per combination, and moving the same piece to a new square counts as a fresh offer (seven in a row, rook trick).
- A drawn result is good enough, so "not in a bad position" does not mean "winning" (rook trick).
- Obviousness is not checked, so forced-looking follow-ups still earn the label.

**Reconstructed rule.** This is my synthesis, not Chess.com's code. "Offer" is the one-square exchange test from section 2.

```
1. Named opening theory                          -> Book
2. Exactly one legal move                        -> Forced
3. The move is checkmate                         -> Best
4. Brilliant if ALL of these hold:
   a. engine's first choice, or loses <= 0.02 expected points
      (allow up to 0.05 if your engine is not Chess.com's)
   b. offer >= 2 points, on a knight, bishop, rook or queen
   c. offer > material the move itself won (captures + promotion)
   d. the offered piece is the one that moved, OR it is another piece
      that cannot be won back at once and was not already on offer
   e. mover was not in check
   f. expected points after the move >= about 0.45
   g. the best OTHER move was not already decisive (+5 to +8 pawns tried)
   h. if a forced mate exists, the move keeps the quickest one
5. Otherwise Great, Best, Miss or the loss bands; a sacrifice that is only
   Good or an Inaccuracy may be Tricky (since 15 Dec 2026)
```

- **Confidence:** strong for 1, 2, b and c. Strong for a at 2400+ only. Fair for d, e and f. Weak for g and h.
- **d is a simplification.** `24...Bd6` above breaks it, and roughly one in five won-back offers is Brilliant anyway.
- **g is the least certain number.** The fitted limit is 8 pawns for mostly titled games (it was 5 earlier), yet a moderator used "+6" to explain a refusal. The limit should rise for weaker players, because Chess.com says "winning" depends on rating.
- **Scale matters.** Chess.com's −0.17 floor is about −0.10 on Stockfish's scale (0.17 / 1.7). Any other engine, Komodo included, needs its own calibration.
- **A big gap to the second-best move is not required.** En Croissant's low score fits the official line that "one of several good options" is fine before the endgame.
- **"More generous" does not mean common.** Low-rated players still got very few Brilliants in the only samples available, though event-page labels may use different settings from a normal review.
- **Realistic ceiling:** Chess.com changes about 5% of its own Brilliants on re-review, so perfect agreement is impossible.

### Gaps
- **How the rule loosens for weaker players is unknown.** The largest study says "we have no data on how". Keep it as an adjustable setting rather than inventing a number.
- Club-level evidence is thin. For players rated 1000 to 2000 the tested rule had only 91 games, with only some labels visible ([eloholic labels](https://github.com/isharghura/eloholic/blob/main/docs/labels.md)).
- The two projects are not fully independent: eloholic took its 250 fully labelled titled games from open-brilly-finder ([PR 48](https://github.com/isharghura/eloholic/pull/48)). Those games also appear to come from players' saved Brilliant galleries ([data guide](https://github.com/Dash1971/open-brilly-finder/blob/main/docs/DATA.md)), so they cannot show how often Brilliants occur in ordinary games.
- No study covers the endgame "only good move" condition or the effect of Tricky.
- **Public label sets for calibration, with licence caveats:**
  - [Chessigma JSON](https://www.chessigma.com/benchmarks/brilliant/data): 100 games, keys `pgn` and `ply`. eloholic notes it "carries no license" ([PR 42](https://github.com/isharghura/eloholic/pull/42)).
  - [open-brilly-finder review table](https://github.com/Dash1971/open-brilly-finder/blob/main/data/README.md): 77,696 moves in 1,005 games. The repository is AGPL-3.0.
