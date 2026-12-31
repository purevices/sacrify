# Measurements made on this PC while building the bot (31 December 2026)

These numbers come from running the engines in the project's own `dist/bots` folder. They were measured, not read somewhere. Sample sizes are given, because some are small.

## Chess.com's review engine is inside the bot files, and it works offline
- `torch.js` and `komodo.js` contain Chess.com's "Explanation Engine 1.112.43 (C) 2025 Chess.com". It answers `fetch analysis` with the same kind of report as Game Review: a class for every move (book, best, excellent, good, inaccuracy, mistake, blunder, miss, great, forced, brilliant), and the class the best next move would get.
- It needs `UseDeclarativePositionCommand`, `HandleContinuations`, `HandleContinuationsDepth`, `ServeCommandV2`, `ClassificationV3` and `UseRatingRanges`. They must be set before the first `ucinewgame` and again after each one, because a new game resets them.
- It must see at least the move before. With one earlier move or more, 14 of 15 labels matched a full review. From a bare position only 9 of 15 did.
- Labels hardly change between depth 8 and depth 18. Ratings of 2500 and 3400 gave the same labels. A rating of 1000 was slightly more generous.
- Speed: 0.2 to 0.3 s for a new position at depth 12, 60 to 110 ms for each further move from the same position, 60 to 70 ms per move for whole games. Memory: 224 MB per copy of Torch, 143 MB per copy of Komodo.

## How well it agrees with Chess.com itself
Compared with labels of real Chess.com reviews (games of players rated 2400 and more, from a public research data set):

| Judge | Finds this share of the real brilliants | This share of its own brilliants is real |
|---|---|---|
| Torch, depth 12 | 82 to 86% | 88 to 93% |
| Torch, depth 15 | 90% | 94% (97% when it is also its first choice) |
| Komodo, depth 12 | 81% | 91% |

Chess.com changes about 5% of its own labels when it reviews the same game again, so this is close to the best possible.

## Where brilliants come from
- In public Lichess games of players around 1500, a brilliant was there to be played in about 0.5% of positions (0.34 per game for both sides together). People played 0.146 per game, both sides together.
- 17% of positions offer a sound sacrifice. Of 2,692 sound sacrifices, 162 were brilliant (6%).
- When the second best move was already worth about +7 or more on Torch's scale, none of 35 first-choice sacrifices was brilliant. A bot that wins too fast gets no brilliants.
- Of 8,295 real brilliants, 8,290 let the other side win at least 2 points by capturing a knight, bishop, rook or queen on one square, and all were the engine's first choice.

## What plain Komodo gets
Komodo at full strength (3400) against Maia 1500, a network that plays like a person of that rating, reviewed afterwards at depth 12:
- without an opening book: 0.27 brilliants per game (26 games, standard error 0.12)
- with a gambit opening book: 0.27 per game (30 games, standard error 0.08)
- it won all 56 games.

This is the number the brilliant hunter has to beat.

## How many brilliants are still to come
From 1,422 training games of Komodo against Maia: how many brilliants its side was still offered in the rest of the game, by the score of its best move.

| Score | Moves 5 to 15 | Moves 16 to 30 | Moves 31 to 50 |
|---|---|---|---|
| -1 to 0 | 0.24 | 0.13 | 0.04 |
| 0 to +1 | 0.23 | 0.15 | 0.02 |
| +1 to +3 | 0.24 | 0.14 | 0.05 |
| +3 to +4 | 0.16 | 0.13 | 0.02 |
| +4 to +6 | 0.14 | 0.06 | 0.02 |
| +6 to +8 | 0.10 | 0.04 | 0.01 |

So a lead costs nothing up to about +3. Komodo's scores and the referee's are close together (260 positions, medians within 0.5 of each other up to +5).

## The scouts
Stockfish 19 looked at 42,343 labelled positions in which a piece could be offered, 1,059 of them with a brilliant.

| Look | Time for each, ten at once | Brilliants it passes on | Sorting on unseen games |
|---|---|---|---|
| depth 6, 3 moves | 5 ms | 65% | 0.80 |
| depth 7, 3 moves | 8 ms | 70% | 0.83 |
| depth 8, 2 moves | 10 ms | 73% | 0.83 |
| depth 8, 3 moves | 14 ms | 78% | 0.85 |

At depth 8 with 3 moves it passes on 3% of all positions, so the referees have about 30 times less to check. A small formula with 29 clues (what is offered, what comes back, how good the second best move is) then says how likely a brilliant is. On games it hadn't seen, 64% were brilliants where it said 61%, 52% where it said 50%, and 36% where it said 36%.

One Maia answer takes 25 to 60 ms, nearly all of it inside the network, and the network takes one position at a time. With 3 referees, 4 Maias and 5 scouts the hunter looks at 1,000 to 1,600 positions in 4 seconds on this PC (12 threads), and thinks 50 to 80 replies through to its next turn.

## What the hunter gets
Every version played Maia 1500 with alternating colours. After each match, the referee reviewed the finished games from the first move, and a brilliant only counted when it was also the first choice or cost at most 0.02 of the winning chance.

| Version | Seconds a move | Games | Brilliants per game (standard error) | Games with at least one | Result |
|---|---|---|---|---|---|
| Plain Komodo | 0.12 | 60 | 0.27 (0.07) | 23% | won all |
| Plain Komodo | 1 | 64 | 0.25 (0.07) | 20% | won all |
| Hunter, one turn ahead | 1.5 | 15 | 0.73 (0.15) | 67% | won all |
| Hunter, one turn ahead | 4 | 24 | 0.67 (0.14) | 54% | won all |
| Hunter, first version two turns ahead | 4 | 11 | 0.73 (0.19) | 64% | won all |
| Hunter, finished, first match | 4 | 24 | 1.25 (0.27) | 63% | won all |
| Hunter, finished, second match | 4 | 15 | 1.07 (0.25) | 73% | won all |
| **Hunter, finished, both matches** | 4 | 39 | **1.18 (0.19)** | 67% | won all |

More thinking time does nothing for plain Komodo. It was offered 36 brilliants in its 124 games and played 32 of them. The finished hunter was offered 46 in 39 games and played 45. Its accuracy, as the referee counts it, was 83 instead of 98. Between its two matches only its recovery from a crashed helper changed. Reviewing the same 39 games once more gave 47 brilliants instead of 46.

The match of the first version two turns ahead was stopped after 11 games to make room for the better version. Three games ran at the same time, with 2 referees, 3 Maias and 4 scouts each, so the bot looked at about 400 positions a move instead of the 1,000 to 1,600 it manages alone.

Do its hopes come true? Where it saw a chance of 25 to 50% for the next turn, it said 34% on average and a brilliant came in 33% of 42 cases. Above 50%, it said 67% and one came in 73% of 37 cases. Below 1%, one came in 0.3% of 1,220 cases. For the turns after that, it is still too modest: in the first match, where it said 18%, one came in 35% of 278 cases.

It pays less than 0.02 of its winning chance per turn on average. 43 of the 49 brilliants it recognised had been given a chance of at least 10% the turn before.

## What didn't help
All with the version that thought one turn ahead, 1.5 seconds a move, 15 games each, so the differences are rough:
- the normal settings: 0.73 per game (standard error 0.15)
- more greed (a brilliant worth 1.5 wins instead of 0.5, and up to 0.20 of the winning chance for a set-up move): 0.40 (0.19)
- never wanting to be more than +3 ahead: 0.33 (0.13)
- the same with an opening book made of the openings that led to the most brilliants: 0.27 (0.15)
- letting only the radar choose the moves, in training games: 0.23, against 0.27 without it.
