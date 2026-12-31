# How engines and bots are made to play for sacrifices, traps and Brilliant moves, with a focus on Komodo (state on 31 December 2026)

Evidence tags used in the findings:
- **[MEASURED]** a test with published numbers. Who ran it, when and how large it was is given where known.
- **[AUTHOR]** a statement by the maker of the engine or bot, without a test behind it on the page.
- **[CODE]** read from published source code, settings files or option lists.
- **[OPINION]** the view of a tester, player or writer.
- **[OWN COUNT]** my own counting or arithmetic on published data.
- **[LOCAL CHECK]** read from a file inside this project. Nothing was started or run.
- **[SUMMARY ONLY]** seen only in a search-result summary, because the page refused automated reading. Treat as unconfirmed.

Terms: "Elo" is a rating difference; 100 Elo means scoring about 64%. "Expected points" and "win chance" run from 0 to 1 (or 0 to 100%). "MultiPV" asks an engine for its best several moves instead of one. "MCTS" is a search mode that averages over many lines instead of assuming perfect replies. "NNUE" is a small neural network used as the evaluation. "Centipawn" (cp) is a hundredth of a pawn.

Reading limits: YouTube asked for a sign-in, so video contents are not used. Reddit searches returned nothing useful. Nothing was downloaded or run.

## 1. What do Komodo's and Komodo Dragon's options do, what is recommended for wild play, and what does it cost?

### Takeaway
Only the personalities have been tested for sacrifices: "Aggressive" gave the most big ones but was about 465 Elo weaker than the default (Dragon 2.5, November 2021), while Dynamism and King Safety have only makers' descriptions and hobby recipes behind them. The Komodo file in this project calls itself Dragon 3.3 and shows no trace of the MCTS mode, so advice that depends on MCTS probably cannot be used here.

### Cited Findings

#### Which Komodo is it?
- **[LOCAL CHECK, no web source]** The text inside `dist/bots/komodo.wasm` contains "Dragon3.3", "(C) 2023 Chess.com, LLC" and "id author Don Dailey, Larry Kaufman, Mark Lefler, Dmitry Pervov, and Dietrich Kappe".
  - Names found: Personality with all eight styles, King Safety, Dynamism, Contempt, White Contempt, Selectivity, Reduction, MultiPV, UCI Elo, UCI LimitStrength, Auto Skill, Armageddon, OwnBook, Book File, Best Book Line, and the `searchmoves` command.
  - Names not found: Use MCTS and every other MCTS option, Use Regular Eval, NNUE_Scale, and the Syzygy tablebase options. Variety and Skill could not be confirmed either way.
  - The project's own code (`src/bots.blood`) currently sets only Hash, MultiPV, Personality, UCI LimitStrength and UCI Elo. The "3400" there is the top of the rating slider, not a version clue.
- **[AUTHOR]** Komodo 14.1 (November 2020) was the last version without a network. Dragon 1 followed the same month. Lefler and Kaufman left the project in March 2023, and Dragon 3.3 (October 2023) was the last release — [Chess.com: Komodo](https://www.chess.com/terms/komodo-chess-engine)
- **[MEASURED]** Dragon 3.3 is rated 3722 and Dragon 3.2 is rated 3705 in Stefan Pohl's full list of 14 October 2026, where Stockfish 19 has 3954 — [Pohl, full list](https://www.sp-cc.de/files/uho_full_list.txt)

#### Personalities: what the makers say
- **[AUTHOR]** The official descriptions, quoted in September 2024 — [Lucas Chess issue 158](https://github.com/lukasmonk/lucaschessR2/issues/158):
  - Default: "the default and strongest personality. You have full control over Contempt settings. Most of the other personalities will play roughly one skill level weaker than Default."
  - Aggressive: "will attack relentlessly with no concern for their own safety. They prefer active pieces, and are biased toward playing with the Queen."
  - Defensive: "emphasizes king safety and a solid position above all else."
  - Active: "tends toward open positions and well-placed pieces."
  - Positional: "tends toward solid play, maneuvering, and more closed positions."
  - Endgame: "prefers playing through to the end to win by promoting a pawn."
  - Beginner: "is mostly looking to check and capture"; it drops "between one and two levels" in strength.
  - Human: "optimized to play like and to beat strong human players, playing aggressively, avoiding pointless simplification and repetition, aiming for open positions, and emphasizing static advantages."
- **[AUTHOR]** Kaufman, 16 October 2019: personalities work "with either MCTS or with the reduced skill levels, but not with both". Most play "a level or so weaker than normal against engines", but some, "especially 'human'", may be tougher for some human opponents than the default at the same level — [TalkChess, Komodo 13.2 release](https://talkchess.com/viewtopic.php?t=72096)
- **[AUTHOR]** Kaufman, 30 June 2021: "the personalities don't use NNUE", because they depend on parameters the network does not use. "Human" uses a high Contempt ("a conceited or cocky human"), so its scores are inflated for whichever side it plays — [TalkChess, Dragon Human Personality](https://talkchess.com/viewtopic.php?t=77579)
- **[AUTHOR]** Lefler, 3 November 2019: with White Contempt off, every personality except Default uses its own built-in Contempt. With White Contempt on, your Contempt value overrides it, seen from White's side. So use a negative number when Komodo is Black and should avoid trades and draws — [TalkChess](https://talkchess.com/viewtopic.php?t=72234)

#### The number settings

| Option | What the makers say it does | Dragon 3 default and range | Any recommendation |
|---|---|---|---|
| Dynamism | Weight of the dynamic part of the evaluation. Lower is more conservative, higher "will play riskier moves". Material and pawn structure are not changed. | 100 (0 to 400) | Single digits "will cause bizarre play". About 80 gives more realistic scores but costs 20 to 30 Elo. |
| King Safety | "The higher the value, the greater the effects of attacks on the king in Komodo's evaluation." | 83 (0 to 200) | None for attack |
| Contempt | Positive values discourage piece trades, blocked pawn structures and early repetitions | 16 (−250 to 250) | At least 25 against any human, 50 against grandmasters, 75 against masters, 100 against strong amateurs; or (3450 minus the opponent's rating) divided by 15 |
| White Contempt | Applies Contempt from White's side whoever is to move, and keeps it on in analysis mode | off | See Lefler above |
| Selectivity | Higher values prune more: deeper search "at an increasing risk of missing some moves" | 90 (10 to 250) | Default |
| Reduction | Higher values shorten more lines, "possibly missing some good lines" | −5 (−80 to 400) | Close to zero |
| Variety | 0 always plays the best move. Higher values change one evaluation term by a random amount per game. | 0 (0 to 100) | No measurable loss at 5 or 10, under 1 Elo at 20 (error margin 3) |

- Sources for the table: **[AUTHOR]** Dynamism, King Safety, Contempt and Selectivity — [ChessBase help for Komodo](https://help.chessbase.com/Komodo/15/Eng/000038.htm); Contempt for trades, blocked structures and repetitions, plus Reduction — [Komodo 11.01 readme](https://sewab.github.io/settings.html); Variety figures and the 0 to 400 range of Dynamism — [Komodo 11.2.2 manual](https://pastebin.com/hrpWXSiU); how Variety works (Lefler, March 2017) — [TalkChess](https://talkchess.com/viewtopic.php?t=63440). **[CODE]** Dragon 3 defaults and ranges, listed May 2024 — [Picochess group](https://groups.google.com/g/picochess/c/WIuYj6L4wq4)
- **[AUTHOR]** Kaufman, November 2020: Dynamism and King Safety "will have little effect in Dragon mode; they will only matter when regular eval is used, which in default mode is only in positions where it is unlikely to matter" — [TalkChess](https://talkchess.com/viewtopic.php?p=874346)
- **[AUTHOR]** Contempt distorts the score: "a setting of 10 will increase the score by ten centipawns", more in the opening and less in the endgame. In analysis mode it is set to zero unless White Contempt is on — [ChessBase help for Komodo](https://help.chessbase.com/Komodo/15/Eng/000038.htm)
- **[AUTHOR]** For odds games, set Contempt to one third of the starting deficit, for example 117 when a knight down (−3.5) — [ChessBase help for Komodo](https://help.chessbase.com/Komodo/15/Eng/000038.htm)
- **[AUTHOR]** Kaufman, May 2017, had no evidence that anything other than the defaults was better for strength in Komodo 11 — [TalkChess](https://talkchess.com/viewtopic.php?t=64048)

#### Strength limits and game-level switches
- **[AUTHOR]** Dragon 3.3 replaced Skill levels with UCI Elo, meant to match human rapid ratings: a 2000 player should be level with UCI Elo 2000 at 10 minutes plus 5 seconds. The 2600 setting was checked in games with a grandmaster — [Dragon 3.3 release, 4 October 2023](https://chessengines.blogspot.com/2023/10/dragon-33-by-komodo-chess-available-now.html)
- **[AUTHOR]** Older rule of thumb: Dragon 2 skill level times 114 gives a FIDE rating (Kaufman, August 2021) — [TalkChess](https://talkchess.com/viewtopic.php?p=902327)
- **[AUTHOR]** Auto Skill makes the level "go up or down based on the course of the game". Armageddon tells Komodo to count draws as losses for White or for Black — [Chess.com news, 11 November 2020](https://www.chess.com/news/view/komodo-releases-powerful-new-dragon-chess-engine)
- **[AUTHOR]** Auto Skill was broken in Dragon 2.6 (it switched the Elo settings off) and repaired in 2.6.1 — [Dragon 2.6.1 release text](https://www.chessengeria.eu/post/komodo-dragon-2-6-1-released)
- **[AUTHOR]** "MCTS mode is usually better at setting problems for human opponents as it does not assume perfect defense", and is stronger than standard mode when looking at several lines at once. The same text says standard-mode MultiPV was "dramatically improved from the initial Dragon release" — [Dragon 3.3 release](https://chessengines.blogspot.com/2023/10/dragon-33-by-komodo-chess-available-now.html)

#### Measured: what each personality costs, and how often it sacrifices
- **[MEASURED]** Pohl, 24 November 2021, Dragon 2.5 against itself, 2,200 games per setting, 2 minutes plus 1 second, one thread. Elo and draws — [Pohl, experiments page](https://www.sp-cc.de/experiments.htm). Sacrifice counts from the same games — [CSS forum thread](https://forum.computerschach.de/cgi-bin/mwf/topic_show.pl?tid=13115). The last column is **[OWN COUNT]** from the raw counts there.

| Dragon 2.5 setting | Elo against Default | Draws | Wins with any sacrifice | Wins with a sacrifice worth 3 or more pawns |
|---|---|---|---|---|
| Default | 0 | 20.8% | 11.42% | 31 of 3,211 (1.0%) |
| Default, MCTS | −96 | 29.6% | 11.76% | 18 of 1,479 (1.2%) |
| Defensive | −320 | 51.5% | 4.30% | 1 of 1,139 (0.1%) |
| Positional | −321 | 43.2% | 8.52% | 6 of 1,232 (0.5%) |
| Human | −329 | 26.7% | 10.82% | 8 of 1,524 (0.5%) |
| Active | −426 | 37.3% | 19.82% | 5 of 787 (0.6%) |
| **Aggressive** | **−465** | 41.3% | 19.51% | **13 of 574 (2.3%)** |
| Human, MCTS | −472 | 26.3% | 9.10% | 2 of 560 (0.4%) |
| Active, MCTS | −575 | 32.4% | 16.51% | 2 of 218 (0.9%) |
| Aggressive, MCTS | −600 | 32.2% | 17.61% | 1 of 159 (0.6%) |

- **[MEASURED]** Dragon 3 "Aggressive" over 7,000 rating-list games (Pohl, June 2022): about 3300 on his list. 560 of 1,890 wins (29.6%) had a sacrifice and 93 (4.9%) one worth 3 or more pawns (**[OWN COUNT]** of shares). It ranked third for aggressiveness, behind Velvet 3.3.0 and Danasah 9 — [CSS forum thread](https://forum.computerschach.de/cgi-bin/mwf/topic_show.pl?tid=13115)
- **[OPINION]** Walter Eigenmann, May 2022, after watching 3+2 games: Dragon 3 "Aggressive" is a classic gambit player that gives a pawn in almost every game. He found it spectacular, but prone to overreach and to losing endgames — [CSS forum thread](https://forum.computerschach.de/cgi-bin/mwf/topic_show.pl?tid=13115)
- **[MEASURED]** A small all-play-all of Dragon 1 personalities (36 games each) reported in March 2025: default 80.6%, endgame 58.3%, defensive 51.4%, positional 51.4%, human 45.8%, active 33.3%, aggressive 29.2% — [TalkChess, page 2](https://talkchess.com/viewtopic.php?t=84887&start=10)

#### Measured: what asking for several moves costs
- **[MEASURED]** Pohl, 9 October 2021, 10,500 games, 3 minutes plus 1 second, one thread. Loss against the same engine asked for one move (**[OWN COUNT]** from his table) — [Pohl, experiments page](https://www.sp-cc.de/experiments.htm)

| Engine | 2 moves | 3 moves | 5 moves | 7 moves |
|---|---|---|---|---|
| Dragon 2.5, normal mode | −29 | −69 | −138 | −215 |
| Dragon 2.5, MCTS mode | −4 | −4 | −6 | −9 |
| Stockfish (October 2021) | −24 | −49 | −90 | −112 |

- **[AUTHOR]** Kaufman, November 2020: "MultiPV cripples normal engines like Dragon AB and Stockfish" — [TalkChess](https://talkchess.com/viewtopic.php?p=874346). The Dragon 3.3 text above says this improved a lot later. No newer test was found.

#### What hobby testers use for wild play
- **[OPINION]** A TalkChess user in March 2025, for Dragon: no Personality (it "will overwrite the parameters I have changed"), Use Regular Eval on, King Safety 120, Dynamism 200, Variety 30, UCI Elo about 1800. Result: fun games "with sacrifices (sometimes it makes a strange sacrifice)" — [TalkChess, page 2](https://talkchess.com/viewtopic.php?t=84887&start=10)
- **[OPINION]** Another user there: push both values to the maximum first, then adjust. With the hand-written evaluation Dragon then "doesn't care about material" and "plays like an aggressive kid" — [TalkChess, page 2](https://talkchess.com/viewtopic.php?t=84887&start=10)

### Inferences
- **The 465 Elo are not all style.** Every personality lost at least 320 Elo, and Kaufman says they all play without the network. So about 320 looks like the price of leaving the network, and about 145 the price of "Aggressive" over the best hand-written style.
- **Even "Aggressive" rarely gives a piece.** Only 2 to 5% of its wins had a sacrifice worth 3 pawns or more, against engines. Switching the personality alone will not make a Brilliant hunter. It is a source of ideas.
- **In this build, changing Dynamism and King Safety alone may do nothing.** The switch that turns the network off was not found, and Kaufman says both values barely matter while the network is on. A personality turns the network off, but may overwrite both values. Cheap test: score 20 positions at a fixed depth with Dynamism 100 and 400. If the scores match, the setting is dead.
- **Do not use Komodo's score to decide whether a sacrifice is sound.** Contempt and the personalities shift it on purpose. Use a neutral engine as the judge.
- **MultiPV is affordable.** A loss of 100 to 200 Elo from far above human level does not matter against people. It matters only in how good the listed moves are at short thinking times.
- Starting points to test, none proven:

| Role | Settings | Reason |
|---|---|---|
| Proposes sacrifices | Personality Aggressive, MultiPV 6 to 10, UCI LimitStrength off | Highest share of big sacrifices in the measured set |
| Second opinion | Personality Active or Human | Active sacrifices as often but smaller; Human avoids simplification and drew least of the special styles |
| Keeps the tension | Default, Contempt by the makers' rule (130 against a 1500 player) | Discourages trades and repetitions |
| Judge | Not Komodo: a separate full-strength Stockfish | Scores without contempt or style |

### Gaps
- The engine's own answer to `uci` was not read, because running programs was ruled out. Option names that were "not found" may still exist, and the ranges in this build may differ from the listed Dragon 3 build.
- Whether this build evaluates with a network is unknown. About 8 MB of its data is compressed or encrypted and could be one.
- No published test of sacrifices, or of Elo cost, for raised Dynamism or King Safety in any version.
- No test of personalities or MultiPV with Dragon 3.3. All figures are for Dragon 1, 2.5 and 3.
- No test of Auto Skill's effect on how long games stay balanced.
- komodochess.com now redirects to Chess.com, so the original documentation could only be read through copies.

## 2. Which engines are known for sacrificial play, and how did they get there?

### Takeaway
The biggest gains came from retraining the network on games in which a sacrifice worked (Patricia, CSTal, Rebel, Jackal, Velvet), which is not possible with Komodo. What carries over is picking among near-best moves, searching each sacrifice separately and avoiding trades; the published price ranges from about 10 to over 200 Elo.

### Cited Findings

#### Published numbers
- **[MEASURED]** All rows except the last two are from one list, so they can be compared with each other: Pohl's full list of 14 October 2026. EAS is his aggressiveness score (see question 3). "Big" means worth 3 or more pawns, or a queen, and is **[OWN COUNT]** from his breakdown — [Pohl, full list](https://www.sp-cc.de/files/uho_full_list.txt)

| Engine | Rating | EAS | Wins with a sacrifice | Wins with a big one |
|---|---|---|---|---|
| CS Tal Extreme | 3266 | 818,536 | 55.3% | 18.9% |
| Patricia 5 xtremeEAS | 3396 | 750,655 | 57.3% | 19.7% |
| Rebel Extreme 1.1 | 3316 | 748,559 | 52.4% | not noted |
| CSTal 2.1 EAS | 3343 | 653,831 | 50.7% | not noted |
| Patricia 5.0 | 3466 | 643,722 | 50.8% | not noted |
| Patricia 5.1 | 3509 | 619,647 | 54.7% | 13.1% |
| Rodent V Tal | 3331 | 598,682 | 47.7% | not noted |
| Velvet 8.1.0 risky | 3575 | 381,300 | 32.5% | 6.8% |
| Velvet 8.1.0 normal | 3587 | 220,873 | 16.4% | 2.3% |
| Rebel EAS 2.0 | 3566 | 303,911 | 24.9% | 5.3% |
| Dragon 3.2 | 3705 | 268,359 | 17.2% | 1.9% |
| Jackal 2.0.0 | 3349 | 250,876 | 28.1% | 5.8% |
| Torch 4d | 3864 | 246,042 | 20.3% | 2.8% |
| Stockfish 19 | 3954 | 239,110 | 16.7% | 2.7% |
| Dragon 3.3 | 3722 | 174,489 | 15.0% | 1.3% |
| Jackal 2.0.0, its author's own test | 3485 | 403,350 | not noted | not noted |
| Patricia 4.0, its author's own test | about 3500 | 470,000 | not noted | not noted |

- Last two rows: **[AUTHOR]** [Jackal readme](https://github.com/TomaszJaworski777/Jackal) and [Patricia releases](https://github.com/Adam-Kulju/Patricia/releases). Do not compare them with the rows above: they come from other test games, and Patricia's from an older version of the scale. At the time Pohl measured about 300,000 for the same Patricia version, and its author blamed the opening books.

#### Method 1: retrain the network on sacrificial games
- **Patricia** (Adam Kulju). **[AUTHOR]** The network trained on filtered data is "the main source" of its aggression. Added on top: a penalty of about 30 cp for avoidable draws, a bonus for being down material compared with the start of the search, and an evaluation that rewards only its own sacrifices — [Patricia readme](https://github.com/Adam-Kulju/Patricia)
  - **[AUTHOR]** The filters keep positions where a side is down material but has compensation. A network first trained on 2.4 billion positions was retrained on about 50 million filtered ones — [Patricia wiki](https://github.com/Adam-Kulju/Patricia/wiki/Filtering,-converting,-and-retraining)
  - **[AUTHOR]** Progress by version: 1.0 (February 2024) 22% of wins with a sacrifice; 2.0 (April 2024) 36%; 3.0 (July 2024) 57%. Version 5 (July 2025) added 70 Elo and about 60,000 EAS by switching between three networks depending on material and score. The author said the method is "probably near its ceiling" — [Patricia releases](https://github.com/Adam-Kulju/Patricia/releases)
  - **[CODE]** Below −60 on its own score scale it uses its solid network, above +250 its most sacrificial one — [Patricia source](https://github.com/Adam-Kulju/Patricia/tree/main/engine/src)
  - **[MEASURED]** The "xtremeEAS" build uses that most sacrificial network all the time. It played 70 Elo weaker than Patricia 5 but raised EAS from 644,000 to 751,000 (Pohl, 31 August 2026). In the normal version that network is used all the time only against humans, at skill levels below 21 — [Pohl on Patricia](https://www.sp-cc.de/patricia_eas_engine.htm)
- **Rebel and CSTal** (Ed Schröder, Chris Whittington). **[AUTHOR]** Rebel EAS (August 2023) doubled the aggressiveness score of Rebel 16.2 from 80,258 to 160,569 after five months of changing the training data, and was 20 to 25 Elo stronger on balanced positions — [Rebel EAS release](https://chessengines.blogspot.com/2023/08/chess-engine-rebel-eas.html). Schröder turned to style because about 90% of top engine games end in draws — [ChessBase interview, 2 December 2025](https://en.chessbase.com/post/rebel-and-playing-style-in-chess)
- **Velvet** (Martin Honert). **[CODE]** Two built-in networks chosen by the option `Style` (Normal or Risky), since August 2024. **[AUTHOR]** Risky costs "around 25 Elo". Pohl's list shows 12 to 17. A separate option makes it more aggressive when it is told the opponent is much weaker. The risky network was "temporarily removed" in a version 9 preview (April 2025) — [Velvet readme](https://github.com/mhonert/velvet-chess), [Velvet releases](https://github.com/mhonert/velvet-chess/releases)
- **Jackal 2.0** (March 2026, uses MCTS). **[AUTHOR]** Seven networks retrained on positions "where sac allowed the engine to win", swapped by score. A flat bonus for sacrificing moves when the final move is chosen, growing with the piece given and with how well it stands. Extra search effort for sacrifices once its win chance passes 0.51, and more above 0.75. Its author still could not stop bad draws or shorten its games — [Jackal readme](https://github.com/TomaszJaworski777/Jackal)

#### Method 2: bonuses and separate searches in the engine
- **AggroChess** (first version June 2026, latest December 2026) publishes the most detailed trial and error of all these projects. Unless noted, its own tests are 50 to 500 very fast games:
  - **[AUTHOR]** Its working definition of a sacrifice: after the opponent's reply, the mover is at least 1.5 pawns down on the material he had before the move, unless he takes back on the same square at once. "Material won back any other way (a fork, a discovered attack, a mating net), however soon, leaves it a sacrifice." — [AggroChess releases](https://github.com/PhelRin/AggroChess/releases), 4.6.1
  - **[AUTHOR]** Its newest, stricter count wants two points or more given up on purpose, "and still missing three moves later or when the game is won" — [AggroChess readme](https://github.com/PhelRin/AggroChess)
  - **[MEASURED]** By the strict count, version 5.2.0 (25 December 2026) had a real sacrifice in 219 of 225 wins against version 5.1 and in 118 of 130 wins against Stockfish 19 limited to 1400 to 2600: about four games in five overall — [AggroChess readme](https://github.com/PhelRin/AggroChess)
  - **[MEASURED]** Its stronger sister engine, Engine Killer 1.0 (29 December 2026), had one in 71% of its games against Patricia 5.1 and in 35 of its 39 wins. It lost that match by about 57 Elo (error 35). Until a game has had a sacrifice, it takes a second look at every move for one — [AggroChess releases](https://github.com/PhelRin/AggroChess/releases), Engine Killer 1.0
  - **[AUTHOR]** A sacrifice aimed at the king gets a bonus of about 3 pawns if it "brings real attackers", and may be played when the line looks up to about a pawn worse. The bonus also applies to its next move, "so it steers towards positions where a sacrifice will be there" — [AggroChess readme](https://github.com/PhelRin/AggroChess)
  - **[AUTHOR]** Sacrifices "get a search of their own". Inside the normal search they are only compared with the best move so far, "so a deep sacrifice gets pruned away" — [AggroChess readme](https://github.com/PhelRin/AggroChess); [AggroChess releases](https://github.com/PhelRin/AggroChess/releases), 4.3
  - **[MEASURED]** Dropping one-pawn sacrifices (4.1) raised its lead over version 3.5 from about 70 to 153 Elo, and every game still had a real one — [AggroChess releases](https://github.com/PhelRin/AggroChess/releases), 4.1
  - **[MEASURED]** Version 3.2 (18 October) reached 2.0 sacrifices per game but scored only 22.5%, about 215 Elo down. Avoiding trades twice as strongly (3.4) gained about 100 Elo (range +13 to +201, 50 games) but lowered sacrifices from 2.14 to 1.64 per game — [AggroChess releases](https://github.com/PhelRin/AggroChess/releases), 3.2 and 3.4
  - **[AUTHOR]** The rule against trades must not punish sacrifices: "its own sacrifices were being taxed as trades" — [AggroChess releases](https://github.com/PhelRin/AggroChess/releases), 3.5
  - **[MEASURED]** Since 4.3 it forces only one sacrifice per game. About three per game "was costing it games at longer time controls" — [AggroChess releases](https://github.com/PhelRin/AggroChess/releases), 4.3
  - **[AUTHOR]** Version 2 "saw crushing attacks that weren't there and sacrificed into nothing", because attack bonuses were counted twice — [AggroChess releases](https://github.com/PhelRin/AggroChess/releases), 3.0
  - **[AUTHOR]** Version 5.1 "was too easy on itself": it counted pieces it won straight back and the second half of trades — [AggroChess releases](https://github.com/PhelRin/AggroChess/releases), 5.2
  - **[MEASURED]** Because of its bonus, the same quiet position scored +36 at move 10 and +447 at move 40 — [AggroChess audit file](https://github.com/PhelRin/AggroChess/blob/HEAD/AUDIT_REPORT.md)
- **An outside check of AggroChess 4.5** by another developer, 4 November 2026 — [ARIA audit, in French](https://github.com/cossonn-coder/aria/blob/main/docs/sprint49/audit_aggrochess.md):
  - **[MEASURED]** Its move was Stockfish's best move in 25 of 48 cases at half a second. 4 of 48 moves at half a second, and 7 of 48 at five seconds, lost more than 15 points of win chance — [ARIA audit](https://github.com/cossonn-coder/aria/blob/main/docs/sprint49/audit_aggrochess.md)
  - **[MEASURED]** As a second source of ideas it helped only a little. In 50 positions, the six sacrifices it added to the auditor's own list were all rejected, and were bad even against a simulated 1500 player (2.7 to 33.9 points of win chance lost). In another set of 58 positions it played ten sacrifices, six of them sound and three of those new — [ARIA audit](https://github.com/cossonn-coder/aria/blob/main/docs/sprint49/audit_aggrochess.md)
  - **[MEASURED]** Searching each offer alone cost about 4.8 extra seconds per position (9.5 offers at half a second). It helped on composed studies, but in real positions it changed the score by more than 5 points for only 18 of 547 moves, and brought one useful move back — [ARIA audit](https://github.com/cossonn-coder/aria/blob/main/docs/sprint49/audit_aggrochess.md)
- **Magic Chess** (Stockfish 19 plus a small attack bonus, November to December 2026). **[MEASURED]** Kept its strength (+6.7 Elo, range −61 to +75, 104 games) but offered material only 2% more often (8.56 to 8.71 offers per 100 moves) — [Magic Chess](https://github.com/AchillesHubTeam/magic-chess)
- **Rodent.** **[AUTHOR]** Making personalities costs Elo, "sometimes in hundreds", and automatic tuning removes style: "Rodent III lost a lot of style because of that" — [Rodent IV readme](https://github.com/nescitus/rodent-iv)
- **[MEASURED]** A style option can do nothing at all. Rebel 16.2's "Evalcorrect" made no difference to strength or aggressiveness (Pohl, 22 February 2023) — [Pohl, experiments page](https://www.sp-cc.de/experiments.htm)

#### Method 3: pick among a strong engine's moves (works with Komodo)
- **Patricia's human mode.** **[CODE]** It searches five moves, compares material before the move and three half-moves later in each line, and takes the biggest sacrifice that still scores above zero. The allowed loss grows with the piece given: under 50 cp for little, under 100 cp for 2 pawns or more, under 200 cp for 4 pawns or more. Without a sacrifice it spends a budget of small errors that builds up over the game — [Patricia human.h](https://github.com/Adam-Kulju/Patricia/blob/main/engine/src/human.h)
- **chess-aggressive** (November to December 2026). **[CODE]** Eight Stockfish moves plus up to ten extra checks, captures and sacrifices searched one by one, because "Stockfish's top-N rarely includes speculative sacrifices". A sacrifice may cost up to 200 cp, other moves 70 cp. Forced mates are always played. **[MEASURED]** Against full Stockfish 18 at depth 9 it scored no wins, 7 draws and 5 losses, with 23.0% sacrificial moves against Stockfish's 13.9%. Against Stockfish limited to 2400 it won 12 of 12 — [chess-aggressive](https://github.com/atulpatildbz/chess-aggressive)
- **TripleBrain experiment.** **[MEASURED]** Pohl, 3 July 2022, 16,000 games: a strong, solid engine choosing between the moves of two aggressive ones gained 60 to 95 Elo over them, but kept only about half of their aggressiveness. An aggressive engine choosing between two solid ones could not become aggressive — [Pohl, experiments page](https://www.sp-cc.de/experiments.htm)
- **Tactix** and **TAL-X** (30 and 31 December 2026) use the same idea: re-rank the top four to six moves with bonuses for sacrifices, king danger and "only move" traps. No results are published — [Tactix](https://github.com/musyokimaurice0-design/Tactix-chess-engine), [TAL-X](https://github.com/qsxcvbnmko1234567890-arch/tal-x-brilliancy-chess)
- **ShashChess** picks a playing style by win chance: "Tal" from about 76%, "Petrosian" below 25% — [ShashChess](https://github.com/amchess/ShashChess)

#### Method 4: Leela against weaker opponents
- **[AUTHOR]** Since July 2023, Leela can be told the rating difference, which shifts win, draw and loss chances inside the search. Higher settings raise aggression "gradually towards overplay" — [Lc0 blog, contempt](https://lczero.org/blog/2023/07/the-lc0-v0.30.0-wdl-rescale/contempt-implementation/)
- **[MEASURED]** With this Contempt method and knight odds on Lichess (February 2024, more than 1,800 games), Leela performed at about 2630 FIDE in rapid and 2700 in blitz — [Lc0 blog, February 2024](https://lczero.org/blog/2024/02/update-on-playing-with-piece-odds-against-lc0-on-lichess/)
- **[AUTHOR]** At larger odds Contempt alone was not good enough. A special network replaced it, aiming at "reasonable opening play and avoiding forced piece exchanges" — [Lc0 blog, December 2024](https://lczero.org/blog/2024/12/the-leela-piece-odds-challenge-what-does-it-take-you-to-win-against-leela/)
- **[AUTHOR]** The odds networks were trained on 100,000 to 500,000 games of Leela against human-like networks and are "much stronger than just Leela with Contempt" (Kaufman, December 2025) — [TalkChess](https://talkchess.com/viewtopic.php?p=986338)
- **[MEASURED]** Rook odds in Jerusalem (29 November 2025, humans had 90 minutes plus 30 seconds): Leela scored 18 wins, 8 draws, 5 losses, a performance of 2321. No human won with less than 97% accuracy. Kaufman: "Leela keeps the board so chaotic that humans eventually overlook something" — [Lc0 blog, Jerusalem](https://lczero.org/blog/2025/12/leela-odds-tournament-in-jerusalem/)

### Inferences
- **For Komodo only Method 3 is open**, with parts of Method 2 done from outside: search each sacrifice alone (`searchmoves`), avoid trades, and prefer lines with a sacrifice coming up.
- **The list of candidates decides the style.** TripleBrain shows that a chooser cannot create sacrifices that nobody proposes. The normal top moves of a strong engine contain few. So candidates must come from an aggressive source and from a direct scan for offers.
- **A solid judge halves the wildness and fixes the soundness.** For Brilliant hunting that is the right trade, because an unsound sacrifice does not get the label.
- **Small, safe tweaks add almost no sacrifices** (Magic Chess, +2%). Visible change needs an explicit rule that prefers a sacrifice when it is good enough.
- **Never let the style bonus leak into the score** used for thresholds or shown to the user. AggroChess and Komodo's Contempt both show the error.

### Gaps
- In Patricia 5's current source the sign test on material looked reversed on my reading. Take the idea, not the code, and define "material given up" yourself.
- No aggressive engine reports how many Chess.com Brilliants it gets.
- The claim that Rebel Extreme costs about 140 Elo appeared only in a search summary and is not used above.
- Results of AggroChess and Magic Chess come from their own authors, at very fast time controls.

## 3. What is Stefan Pohl's Engine Aggressiveness Score, and what do engines get?

### Takeaway
EAS adds points for won games in which the winner was down material for a while, for short wins, for early sacrifices, and for few dull draws. It only counts material and never checks soundness, so it measures style over thousands of games, not Brilliant moves.

### Cited Findings

#### How it is calculated (version 6.0)
- **[AUTHOR]** The rules — [Pohl, EAS scoring explanation](https://www.sp-cc.de/files/eas_scoring_explanation.txt). Every "percent" is multiplied by 100 first, so 5% counts as 500.
  1. **Sacrifices**, as a share of the engine's won games only: 1 pawn ×10, 2 pawns ×50, 3 pawns ×100, 4 pawns ×150, 5 or more ×200, queen ×250.
  2. **Short wins**, as a share of won games. The limits adapt to the average length of all wins. With the classic limits: 60 moves ×18, 55 ×27, 50 ×42, 45 ×68, 40 ×100.
  3. **Early sacrifices**: (share of its sacrifices that come early ÷ 18), squared. Early means before half the average length of a win. Plus 5,000 points for each move by which its wins are shorter than average.
  4. **Few bad draws**: (share of good draws)³ ÷ 3000, squared. A bad draw ends before the endgame, or came after leading by at least a pawn. Draws saved from a deficit are not bad.
- **[AUTHOR]** How a sacrifice is found (Pohl, 23 April 2025): "I use pgn-extract and just look for won games, where the winning color had less material for (at least) 8 consecutive plies. ... Very simple. But very fast and it works (most of the time) in enginegames, because engines do not blunder" — [TalkChess](https://talkchess.com/viewtopic.php?t=85022)
- **[AUTHOR]** Asked about pieces that hang but cannot be taken, Pohl answered: "I can not do this." — [TalkChess](https://talkchess.com/viewtopic.php?t=85022)
- **[CODE]** A C++ version made with Pohl's permission (21 December 2026) uses only material patterns: the deficit must last about 8 half-moves (12 for some pawn patterns), and the side that gave material must still have at least 3 pawns and, except in the queen patterns, its queen — [eas-tool-cpp](https://github.com/Torom/eas-tool-cpp)

#### Scores
- See the table in question 2 for engines. In the full list of October 2026 the highest is CS Tal Extreme with 818,536 and the lowest Viridithas 250712 with 70,675 (**[MEASURED]**) — [Pohl, full list](https://www.sp-cc.de/files/uho_full_list.txt)
- **[AUTHOR]** Patricia's author puts an average engine at 50,000 to 100,000 — [Patricia readme](https://github.com/Adam-Kulju/Patricia)
- **[MEASURED]** Komodo: Dragon 3.2 has 268,359, with 17.2% of wins showing a sacrifice and 33.3% short wins. Dragon 3.3 has 174,489, with 15.0% and 22.9% — [Pohl, full list](https://www.sp-cc.de/files/uho_full_list.txt)
- **[MEASURED]** The score depends on the opponents and the time per game. Stockfish 19 gets 239,110 in the full list, 243,106 in the top-15 list and 164,273 in the long-time-control test — [Pohl, EAS list](https://www.sp-cc.de/eas-ratinglist.htm), [Pohl, home page](https://www.sp-cc.de/)
- **[MEASURED]** Famous humans (21 September 2024): Alekhine 159,706 with a sacrifice in 7.6% of wins, Shirov 145,809 with 8.6%, Fischer 141,155, Tal 122,693 with 9.1% — [Pohl, experiments page](https://www.sp-cc.de/experiments.htm)

### Inferences
- **EAS and Chess.com's Brilliant overlap only partly:**

| Case | EAS | Chess.com Brilliant |
|---|---|---|
| Piece offered and declined | Not counted | Can count |
| Piece won back within a few moves | Not counted | Can count |
| One- or two-pawn sacrifice | Counted | Not a piece sacrifice |
| Unsound sacrifice that still won | Counted | Not Brilliant |
| Sacrifice in a drawn or lost game | Not counted | Can count |

- **Use EAS only as a style gauge** for comparing two settings of the bot against the same opponents, with thousands of games. For Brilliants, count the label directly.
- The human scores are low partly because the game sets and lengths differ. Do not rank humans against engines with it.

### Gaps
- No study compares EAS with Brilliant counts.
- The full readme of tool version 6.0 was not opened, because it comes inside a download.

## 4. Which methods pick tricky moves against an imperfect opponent, and do they work?

### Takeaway
The common idea is to score a move by what a human is likely to answer, but the evidence that this wins more games is thin: one early test on 30 games looked good, and the most careful recent test found no gain over plain Stockfish. Use it to choose between equally good sacrifices, not as a source of strength.

### Cited Findings

#### Overview

| Method | Result reported | Verdict |
|---|---|---|
| Trappy minimax (2006, about 2014) | +178 rating points over 30 games against humans; lost to its normal self | Promising, far too few games |
| Trap search inside Stockfish against Maia-3 (September 2026) | No trap version clearly beat plain Stockfish | Best controlled test, negative |
| Expected score over Maia replies (several bots, 2025 to 2026) | Traps appear; no proven gain in results | Works as style |
| Odds networks and search-contempt for Leela (2024 to 2025) | About +150 Elo against people; strong odds results | Proven, but needs Leela |
| Predicting human errors from the position (2016) | Position difficulty matters far more than rating or time | Solid research, endgames only |
| Sharpness from win-draw-loss numbers (2024 to 2025) | Good descriptions, no playing test | Useful as a filter |

#### Trap search
- **[MEASURED]** Trappy minimax looks for replies that seem good at low depth but are bad at full depth. In rated blitz against humans on ICC, 30 games each, normal Beowulf rated 2262 and Trappy Beowulf 2440. It played a non-best move about 25% of the time, and about 65% of its traps came between moves 10 and 35. It lost to normal Beowulf head to head, and some traps were false because its own search was too shallow — [Gordon, Vollmer, Frayn](https://athena.ecs.csus.edu/~gordonvs/papers/TMM.pdf)
- **[MEASURED]** In the original Othello test the gain was tiny: 1702 against 1680 — [Gordon and Reda, 2006](https://athena.ecs.csus.edu/~gordonvs/papers/trappy.pdf)
- **[MEASURED]** A Stockfish fork with several trap searches against Maia-3 at 1500 to 2800, 100 games per cell (29 to 30 September 2026): "No trap profile clearly beats plain against any Maia opponent at equal nodes or equal time." Plain Stockfish led by up to 0.80 points per game. Against engines the trap versions rated 2003 to 2881, plain 3708 — [Trappy Elo report](https://github.com/akulbector/chess-engine/blob/HEAD/experiments/trappy_elo/REPORT.md)
- **[MEASURED]** In the same project, a network trained on human replies scored 86 Elo better against human-like opponents than its strength against engines predicts (error 26). The author calls that evidence "suggestive rather than conclusive" — [same repository](https://github.com/akulbector/chess-engine)
- **[MEASURED]** AggroChess switched its trap ("swindle") code on and off: 31 Elo worse with it (range −95 to +30, 100 games). "Engines don't fall for traps" — [AggroChess releases](https://github.com/PhelRin/AggroChess/releases)

#### Expected score over likely human replies (expectimax with Maia)
- **[CODE]** The usual formula: expected value of a move = sum over the human's likely replies of (probability × value after the reply), with the rest of the probability given the engine's value. The project practical-chances adds safety limits: at most 0.04 expected points lost per move, at most 0.15 per game, only when the gain is at least 0.01 and the chance of an error at least 0.15, and only while the win chance is between 0.25 and 0.75. No results published — [practical-chances](https://github.com/pedropedruzzi/practical-chances)
- **[MEASURED]** The project vala (31 May 2026) shows that looking one human reply ahead is not enough. For the Blackburne Shilling trap against an 1100 player, the trap move scored −39.6 with one human reply modelled, +46.1 with two, and nothing with three. "Depth-1 expectimax cannot see real swindles." A cheap first check kept quiet moves at 0.3 seconds and trap moves at 1.0 to 1.6. It found about 4.4 baits per game, but the bot scored 100% with and without them, so a benefit was not shown — [vala findings](https://github.com/Avo-k/vala/blob/HEAD/docs/FINDINGS.md)
- **[MEASURED]** LatentBlunder (Lichess bot, autumn 2026) scored 140 wins, 38 draws and 24 losses, almost all against other bots. Steering into positions where Maia predicts errors "did not raise Maia's blunder rate": 11.98% before, 11.74% with the human profile. Limiting its own depth to 6 gave 13.48%. Trap bets "cost five won games against 2000+ engines" — [game review of all 202 games](https://github.com/AnvithPothula/LatentBlunder/blob/HEAD/docs/game_reviews/2026-10-06-all-202-games.md), [its research notes](https://github.com/AnvithPothula/LatentBlunder/blob/HEAD/docs/research/psychological-play.md)
- **[AUTHOR]** The maker of maia-expectimax (May 2025) says it "doesn't work as well as training against them with odds", meaning training a network against the Maia models — [maia-expectimax](https://github.com/UlisseMini/maia-expectimax)
- **[AUTHOR]** Two variants fit Brilliant hunting: rorschach plays, among near-best moves, the one Maia thinks a human would least expect — [rorschach](https://github.com/Avo-k/rorschach). HumanChess plays the trickiest move within one pawn of the best and assumes the best reply wherever Maia is unsure; it found 4 useful tricky moves in 16 positions — [HumanChess](https://github.com/Tommaiberone/HumanChess)

#### Modelling the opponent inside the search
- **[MEASURED]** Search-contempt (April 2025) fixes the opponent's choices after a small number of visits, so the engine does not assume perfect defence. Win rate at queen odds against a fixed opponent: 35.3% to 57.8% at 800 positions per move, and 25.4% to 81.7% at 20,000. The paper reports about +150 Elo against people online — [Joshi, arXiv 2504.07757](https://arxiv.org/pdf/2504.07757)
- **[AUTHOR]** Why more thinking can hurt: normal search sees "too many potential good moves for the odds-receiver" and stops trying (Kaufman, February 2025) — [TalkChess](https://talkchess.com/viewtopic.php?p=976849)
- **[MEASURED]** In a study of playing together with a weak partner (ICLR 2024), the version built around tricking a Maia-1100 opponent won 62.5%, against 57.0% for one built around helping its partner; a mix of both did best. The same engines lost badly to Leela without partners — [Hamade et al.](https://arxiv.org/pdf/2405.05066)

#### What makes people go wrong
- **[MEASURED]** Predicting a blunder from the position alone was right 73% of the time, from rating alone 55%, from time left alone 53% (guessing gives 50%). Based on endgames with known results — [Anderson, Kleinberg, Mullainathan, 2016](https://arxiv.org/pdf/1606.04956)
- **[MEASURED]** Among 1,661 opening positions that engines call equal, one side does repeatably better between humans, but usually by only about 2 percentage points (July 2026, not peer reviewed) — [Park, arXiv 2607.25655](https://arxiv.org/pdf/2607.25655)
- **[MEASURED]** Sharpness computed from Leela's win-draw-loss numbers fell from 0.31 to 0.16 when rooks and queens were removed. Sharpest openings: King's Gambit and Open Sicilian; against 1.d4 the Leningrad Dutch, King's Indian and Budapest — [jk_182, April 2024](https://lichess.org/@/jk_182/blog/evaluating-sharpness-using-lc0s-wdl/EXZ3pRoy)
- **[AUTHOR]** Swindles from lost positions are described best for humans in David Smerdon's "The Complete Chess Swindler" (2020) — [New in Chess](https://www.newinchess.com/the-complete-chess-swindler)

### Inferences
- **For a Brilliant hunter, tempting is not the goal.** The label needs a sound sacrifice whatever the opponent answers. Maia is useful for two smaller jobs: breaking ties between sound sacrifices, and judging how hard a move is to find.
- If Maia is used for traps, model at least two human replies. One is not enough.
- Bots tested against engines will not show trap gains. Test against Maia or people.
- The per-move and per-game loss limits of practical-chances are a sensible template for any "accept a slightly worse move" rule, though they are design choices and not tested.

### Gaps
- No published test against a large number of real people for any Maia-based trap bot.
- No measured study of engine swindles against humans was found.
- A November 2026 post by jk_182 on position complexity was not read.

## 5. Has anyone built a bot that hunts for Brilliant moves?

### Takeaway
Yes, several in late 2026, and one published a before and after: forcing every shallow sacrifice gave 7 sacrifices and no Brilliant in 4 games, while a deeper search that forces only what its own classifier calls Brilliant gave 2 and 6 in two runs of 4 games. The samples are tiny, and every count uses the project's own classifier instead of Chess.com's.

### Cited Findings

| Bot | How it chooses | How often | What went wrong |
|---|---|---|---|
| "Mr. Brilliant" in Schach-Analyse, first version | 16 moves at depth 9, forces any sacrifice | 7 sacrifices, 0 Brilliant, 1.5 of 4 points | Too shallow; sacrifices were unsound |
| Same, second version (11 December 2026) | 6 moves at depth 14, forces only what its classifier calls Brilliant, prefers lines with a sacrifice coming | 2 in 4 games against the same opponent as before (4 of 4 points); 6 in 4 games against an 1850 bot (2.5 of 4) | Only 4 games each, own classifier |
| "Mr. Brilliant" in Chess.com-app (5 November 2026) | 5 moves; the largest sacrifice of a pawn or more within 60 cp of the best | Not published | Unknown |
| Chessreps "Mr. Brilliant" | Runs AggroChess for 2.5 seconds a move, about 2400 | Not published | Unknown |
| AggroChess 5.2 | Engine built for sacrifices | A real sacrifice in 219 of 225 wins, not Brilliants | See question 2 |

- **[MEASURED]** Both Schach-Analyse versions — [pull request 245](https://github.com/TimBoenig/Schach-Analyse/pull/245)
- **[CODE]** Its final settings: 1.4 seconds or depth 14, six moves. A Brilliant is forced if it costs at most 0.05 win chance and leaves at least 0.40. Character scores: 1.0 for a Brilliant now, 0.6 for a sacrifice on its next move or the one after, 0.4 for a plain sacrifice. It also uses a gambit opening book. The comment in the code: "Sound sacrifices only show up with depth; a wide but shallow search found plenty of sacrifices and no brilliant one." — [pull request 245](https://github.com/TimBoenig/Schach-Analyse/pull/245)
- **[AUTHOR]** Two days earlier an even looser version, allowed to give up 50 points of win chance, sacrificed on 20 to 35% of its moves — [pull request 211](https://github.com/TimBoenig/Schach-Analyse/pull/211). The next day it got a limit of 6 to 10 points and at least 40 to 45% afterwards: "No more sacrifices that lose the game" — [pull request 212](https://github.com/TimBoenig/Schach-Analyse/pull/212)
- **[CODE]** The Chess.com-app bot prices material with a three-half-move search of captures, plays forced mates, and otherwise plays the best move — [pull request 280](https://github.com/Marcus-Mok-GH/Chess.com-app/pull/280)
- **[AUTHOR]** Chessreps describes its bot as one that "Sacrifices pieces and tells you so." — [Chessreps cursed bots](https://www.chessreps.com/cursed-bots). It runs AggroChess — [AggroChess pull request 15, 4 December 2026](https://github.com/PhelRin/AggroChess/pull/15)
- **[CODE]** A different rule for the same goal (21 December 2026): a real sacrifice, at most 1 point of win chance below the best, at least 55% afterwards, and at least 3 points better than the runner-up — [benren2 pull request 8](https://github.com/benren2/benren2.github.io/pull/8)
- Two YouTube videos carry fitting titles, but their contents could not be read: "This 3000 elo Chess Bot Will Sacrifice ALL its Pieces to Win the Game..." — [video 1](https://www.youtube.com/watch?v=lqzn4KEXiGE), and "Chess Bot Sacrifices EVERYTHING" — [video 2](https://www.youtube.com/watch?v=RuEoZWpA_y8)

### Inferences
- **Put the detector inside the move choice.** The bot should force a move only if the same detector that later counts success would call it Brilliant. This was the change that worked.
- **Depth beats width.** Six moves at depth 14 found Brilliants where 16 moves at depth 9 found none. The rule for forcing a sacrifice changed at the same time, so depth is not the only cause.
- **Reward the setup, not only the strike.** Preferring lines with a sacrifice one or two moves ahead is used by both Schach-Analyse and AggroChess.
- The published rates (0.5 to 1.5 per game) are far above human rates in question 6. Part of that is surely the projects' own, looser classifiers.

### Gaps
- No bot has published Brilliant counts confirmed by a real Chess.com Game Review.
- A Lichess bot called Boris-Trapsky, said to estimate the opponent's skill and then play tricky moves, was seen only in a search summary (**[SUMMARY ONLY]**, [Lichess bot list](https://lichess.org/player/bots)).
- Nothing useful was found on Reddit.

## 6. How often do Brilliant moves occur, what kinds are common, and why do strong engines get few?

### Takeaway
Between about 1.5% and 15% of human games contain one, depending on level and detector, and the typical one leaves a bishop or knight to be taken between moves 11 and 30. Strong engines probably get few because sound piece sacrifices are rare in balanced games and stop counting once the game is won.

### Cited Findings

#### Frequency

| Group | Rate | Labels by | Source |
|---|---|---|---|
| 20 youngest grandmasters, 8,032 games (published June 2025; only the abstract was seen, in a search listing) | 1,217 games (15%) had at least one; 9.8% to 22.7% per player | Chess.com | [DOAJ listing](https://doaj.org/article/922e2565abf545bc920afeb4dad2ab1e) |
| 1,523 reviewed games, 463 players (November 2026) | 6.8% of games for the reviewed side, 9.4% for either side; 1 in 413 moves | ChessDream's own | [ChessDream](https://chessdream.app/blogs/analysis/how-rare-is-a-brilliant-move) |
| About 40,000 rated Lichess games (September 2026) | Under 1000: 1.5%; 1000 to 1399: 2.0%; 1400 to 1799: 2.2%; 1800 to 2199: 4.5%; 2200 and up: 7.8% of games. **[SUMMARY ONLY]** | Chessage's own | [Chessage](https://www.chessage.com/game-review/brilliant-move) |
| About 41 billion Lichess moves (May 2026) | 22.6 million, about 1 in 1,800 moves | WintrCat's own | [brilliant-moves-search](https://github.com/WintrCat/brilliant-moves-search) |
| Ten famous games, 1,046 moves (November 2026) | 11, about 1 in 95 moves; four games had none | ChessGrader's own | [ChessGrader](https://chessgrader.com/blog/brilliant-moves-explained/) |

- **[MEASURED]** The share of games with a Brilliant by length: under 20 moves 3.5%, 20 to 29 moves 7.4%, 30 to 39 moves 9.1%, 40 to 49 moves 7.0%, longer 6.7% — [ChessDream](https://chessdream.app/blogs/analysis/how-rare-is-a-brilliant-move)
- **[MEASURED]** How the filter narrows: about 4% of moves offer real material, about 2% are also near best, about 1% should be refused, and fewer than 1 in 500 are Brilliant — [ChessRank, July 2026](https://chessrank.org/blog/how-we-detect-brilliant-moves)
- **[OPINION]** Players' own estimates vary from one per 8 to 15 games — [Duckfest, September 2023](https://www.chess.com/blog/Duckfest/dd18-breaking-down-brilliant-moves) — to one in 50 games — [Chess.com forum](https://www.chess.com/forum/view/general/how-rare-are-brilliant-moves-according-to-chess-coms-analysis?page=4)

#### What kinds
- **[OWN COUNT]** From 100 positions with a real Chess.com Brilliant badge, published on 31 July 2026 — [Chessigma benchmark](https://www.chessigma.com/benchmarks/brilliant). I used a simple exchange count that ignores pins. The sample is a collection, not random.

| Question | Count out of 100 |
|---|---|
| When | Moves 1 to 10: 16; 11 to 20: 45; 21 to 30: 27; 31 to 40: 9; later: 3 (middle value: move 19) |
| Biggest piece offered | Bishop 37, knight 31, queen 17, rook 15 |
| How it is offered | Moved piece captures and can be retaken 44; an attacked piece is left hanging 26; moved piece steps onto an attacked square 20; another piece becomes capturable 10 |
| Type of move | Capture 61; check 26 |
| Material before the move | Level 31; 1 to 2 ahead 34; 1 to 2 behind 24; 3 or more ahead 9; 3 or more behind 2 |
| Pieces and pawns on the board | 25 (middle value) |
| Opening families | Queen's Pawn 18, Caro-Kann 13, Scandinavian 9, French 7, Scotch 7, Vienna 6, Sicilian 6 |

- **[MEASURED]** Chessigma counts 11% as "indirect", where the piece given up is not the one that moved. These are the hardest to detect. Agreement of detectors with the 100 badges: Chessigma 93, Chessiro 90, WintrChess 45, Chessitup 41, Chesskit 23 — [Chessigma benchmark](https://www.chessigma.com/benchmarks/brilliant)
- **[AUTHOR]** Chess.com's own examples of common types: sacrifices with check, sacrifices of the king's cover, sacrifices that promote a pawn, the Greek gift, smothered and back-rank mates. In endgames the sacrifice usually has to be the only good move, and it must come "in competitive positions" — [Kane, Chess.com, updated February 2024](https://www.chess.com/article/view/how-to-play-a-brilliant-move)
- **[MEASURED]** What people call brilliant: a study of 820 moves marked by Lichess users predicted the mark with 79% accuracy. Moves that look bad to a quick search and good to a longer one were marked more often — [Zaidi and Guerzhoy, 2024](https://arxiv.org/pdf/2406.11895)

#### Engines
- **[AUTHOR]** The record in Chess.com's engine championship is 18 Brilliants in one game, Stoofvlees against Halogen, a Richter-Rauzer Sicilian. "The key is to repeatedly offer a sacrifice that your opponent just cannot accept" — [Sam Copeland, 16 March 2026](https://www.chess.com/blog/SamCopeland/the-most-brilliant-moves-ever-played-in-the-computer-chess-championship)
- **[MEASURED]** As a stand-in for a Brilliant rate: a sacrifice worth 3 or more pawns appears in 2.7% of Stockfish 19's wins and 1.3% of Dragon 3.3's, against engines (**[OWN COUNT]** of shares) — [Pohl, full list](https://www.sp-cc.de/files/uho_full_list.txt)
- **[MEASURED]** How many sound sacrifices are there to find? In 58 positions from real games, 11 had at least one sacrifice of 2 or more pawns that lost at most 10 points of win chance — [ARIA audit](https://github.com/cossonn-coder/aria/blob/main/docs/sprint49/audit_aggrochess.md)
- **[MEASURED]** The Immortal Game has no Brilliant in ChessGrader's review. Its famous 18.Bd6 is graded a Mistake, and the final queen sacrifice "comes when the game is already won" — [ChessGrader](https://chessgrader.com/blog/brilliant-moves-explained/)
- **[AUTHOR]** Chess.com is "more generous in defining a piece sacrifice for newer players compared to those who are higher-rated" — [Chess.com help](https://support.chess.com/en/articles/8572705-how-are-moves-classified-what-is-a-blunder-or-brilliant-and-more)

### Inferences
- **Why very strong engines get few:**
  1. Between equal engines, sound piece sacrifices in balanced positions are rare, and many games are quiet draws.
  2. Against weaker opponents they are winning within a few moves, and then nothing counts.
  3. If two moves win equally, they have no reason to choose the sacrifice.
  4. A high rating entered in the review probably makes the sacrifice test stricter.
- Under one fixed definition, frequency rises with strength (Chessage, and the grandmaster study). So the skill helps. What is missing is the preference.
- **There is room to gain.** If about one position in five offers a fairly sound sacrifice (11 of 58), a bot that looks for them has several chances per game. How many survive a strict limit of 2 points is unknown.
- **Look for quiet offers too.** A quarter of real Brilliants simply leave an attacked piece hanging and do something else. A bot that only examines captures and checks misses them.
- The opening list mostly shows what club players play, not which openings produce Brilliants.

### Gaps
- Chess.com publishes no rates by rating.
- Nobody publishes a typical number of Brilliants per game for engines.
- No source ranks openings by Brilliants.
- The rates in the first table cannot be compared directly, because each detector is different.

## 7. How do you keep a game in the range where a sacrifice counts, what are the risks, and how do you measure success?

### Takeaway
Keep queens and tension on the board, choose opponents or strength so that the bot stays between about 50% and 80% win chance, and strike before the game is decided. The main risks are unsound sacrifices from shallow search, scores bent by style bonuses, and a counting method that flatters the bot.

### Cited Findings

#### Where a sacrifice still counts
- **[AUTHOR]** Chess.com: "You should not be in a bad position after a Brilliant move" and "You should not be completely winning even if you hadn't found the move." No numbers are given — [Chess.com help](https://support.chess.com/en/articles/8572705-how-are-moves-classified-what-is-a-blunder-or-brilliant-and-more)
- **[AUTHOR]** Loss in expected points: Best 0, Excellent up to 0.02, Good up to 0.05, Inaccuracy up to 0.10, Mistake up to 0.20 — [Chess.com help](https://support.chess.com/en/articles/8572705-how-are-moves-classified-what-is-a-blunder-or-brilliant-and-more)
- **[AUTHOR]** The newer label Tricky (!?) covers "a Good move or an Inaccuracy that puts your opponent in a hard spot", such as a sacrifice or threat most players of that rating would not play — [Chess.com help](https://support.chess.com/en/articles/8572705-how-are-moves-classified-what-is-a-blunder-or-brilliant-and-more). One site dates it to December 2026 — [Chessigma](https://www.chessigma.com/blog/tricky-move-chess). A forum thread shows it around October 2026 — [Chess.com forum](https://www.chess.com/forum/view/general/chess-com-new-move-classification-tricky)
- **[CODE]** Limits other detectors chose, each with its source:
  - LiChess Tools (October 2026): at most 1 point of win chance lost, win chance at most 80% before and at least 48% after, 2 pawns or more given up once captures are resolved — [LiChess Tools](https://lichess.org/@/TotalNoob69/blog/brilliant-move-detection-in-lichess-tools/6IJiZ3jv)
  - WintrChess: not below equal afterwards, and the second-best move under +7.00 — [WintrChess source](https://github.com/WintrCat/wintrchess-lib/blob/HEAD/src/classify/lib/classifications/brilliant-move.ts)

#### What keeps the game open
- **Keep pieces on.** **[AUTHOR]** Positive Contempt discourages trades, blocked structures and repetitions — [Komodo 11.01 readme](https://sewab.github.io/settings.html). **[MEASURED]** Trading less gained AggroChess about 100 Elo in 50 games — [AggroChess releases](https://github.com/PhelRin/AggroChess/releases). **[MEASURED]** Sharpness halves without rooks and queens — [jk_182](https://lichess.org/@/jk_182/blog/evaluating-sharpness-using-lc0s-wdl/EXZ3pRoy)
- **Choose gambits.** **[AUTHOR]** AggroChess plays the King's, Evans, Danish, Göring, Smith-Morra, Vienna and Blackmar-Diemer gambits and the Fried Liver with White, and the Stafford, Traxler, Schliemann, Latvian, Albin, Englund, Benko and Budapest with Black, screened to remove real blunders — [AggroChess readme](https://github.com/PhelRin/AggroChess). **[LOCAL CHECK, no web source]** This project already has opening books named `tal.bin` and `gambit.bin`
- **Change style with the score.** **[CODE]** Patricia uses a solid network when worse and its wildest when clearly better — [Patricia source](https://github.com/Adam-Kulju/Patricia/tree/main/engine/src). practical-chances only looks for tricks between 0.25 and 0.75 — [practical-chances](https://github.com/pedropedruzzi/practical-chances)
- **Adjust the strength.** **[AUTHOR]** Komodo's Auto Skill moves the level with the course of the game — [Chess.com news](https://www.chess.com/news/view/komodo-releases-powerful-new-dragon-chess-engine). Starting a piece down is another way to give the opponent a game. Even with a knight more at 3+2, "no one scores much better than 15 percent" against Leela — [Kaufman, updated November 2026](https://www.chess.com/article/view/how-strong-are-the-leela-odds-bots)

#### Repeating an offer that cannot be accepted
- **[AUTHOR]** With a rook that must not be taken because of stalemate, one game can collect many: 5 in a Janowski game, 9 in the author's own, 18 by a teenager rated 1485. "The only catch is that you don't get to win the game" — [Kane, "The Brilliant Moves Cheat Code", updated September 2025](https://www.chess.com/article/view/the-brilliant-moves-cheat-code)
- **[OPINION]** The count for the same old game changed from 29 to 26 over the years, so the label drifts with Chess.com's updates — [Chess.com blog, April 2024](https://www.chess.com/blog/improveTheEducationSystem/upper-limit-on-brilliant-moves)

#### Sacrifices after the game is won
- **[AUTHOR]** To get a sacrifice into more games, AggroChess 5.0 plays one even with a forced mate in hand. An offer that can be declined is made at most three times, then it mates. It also turns down draws from slightly worse positions. That raised games with a sacrifice from 387 to 393 of 400 — [AggroChess releases](https://github.com/PhelRin/AggroChess/releases), 5.0. These are for show: by Chess.com's rule above they come too late to be Brilliant.

#### Risks seen in practice

| Risk | Evidence |
|---|---|
| Sacrificing too often loses games | AggroChess 3.2: 2.0 per game, about −215 Elo — [releases](https://github.com/PhelRin/AggroChess/releases) |
| Shallow search finds unsound sacrifices | 7 sacrifices, 0 Brilliant — [Schach-Analyse](https://github.com/TimBoenig/Schach-Analyse/pull/245) |
| Unsound sacrifices also fail against club players | 6 of 6 lost win chance against a simulated 1500 — [ARIA audit](https://github.com/cossonn-coder/aria/blob/main/docs/sprint49/audit_aggrochess.md) |
| Style bonus bends the score | +36 became +447 in the same position — [AggroChess audit file](https://github.com/PhelRin/AggroChess/blob/HEAD/AUDIT_REPORT.md) |
| Own king forgotten | Lost 14 of 18 with Black until the bonus also weighed the opponent's attack — [Magic Chess](https://github.com/AchillesHubTeam/magic-chess) |
| Trap bets throw away won games | Cost five won games — [LatentBlunder](https://github.com/AnvithPothula/LatentBlunder/blob/HEAD/docs/research/psychological-play.md) |
| Counting flatters the bot | Pieces won straight back were counted — [AggroChess releases](https://github.com/PhelRin/AggroChess/releases) |

#### Checking against Chess.com's own classifier
- **[LOCAL CHECK, no web source]** Both `dist/bots/komodo.wasm` (2023) and `dist/bots/torch.wasm` (2025) contain Chess.com's "Explanation Engine", not just a chess engine. Their text includes "classification_brilliant", "ClassificationV3", "DirectSacrificeEnPrise", "DirectSacrificeCapture", "IndirectSacrifice", "White elo", "Black elo" and "Threshold for using forgiving classifications". The wrapper `komodo.js` exposes calls such as `_CEE_Init`, `_CEE_Play`, `_CEE_NewFeature` and `_CEE_Run`, but the project uses only its chess commands.
- **[CODE]** One developer read the code of the current version of that component (1.130.508, December 2026). Its Brilliant list knows five types: knight, bishop, rook and queen sacrifice, and underpromotion. There is no pawn type. The exact conditions were not recovered — [oh-my-chess, brilliant.md](https://github.com/tri2820/oh-my-chess/blob/HEAD/docs/brilliant.md)
- **[MEASURED]** The same developer fed it one position with his own Stockfish numbers and got a label back ("best"), where his home-made rule had said Brilliant — [oh-my-chess, brilliant.md](https://github.com/tri2820/oh-my-chess/blob/HEAD/docs/brilliant.md)
- **[CODE]** The Brilliant count shown right after a game is provisional. The page sends those moves to a server for checking and may change the count — [chesscom-research, finding 18922](https://github.com/adamElkasabi/chesscom-research/blob/HEAD/history/prior-audit/findings/api_network-001.md)
- **[CODE]** The same collection reports that the full review runs on Chess.com's servers with Stockfish 16.1 or a human-like Torch, at depth 18, 22, 24 or 26 depending on the chosen strength (11 November 2026, read from page code) — [chesscom-research, premium analysis](https://github.com/adamElkasabi/chesscom-research/blob/HEAD/original-documentation/SRC-2047-PREMIUM-ANALYSIS.md)

### Inferences

#### A decision rule that follows from the evidence (my synthesis, untested)
1. **Collect candidates.** Komodo's top 6 to 10 moves with an aggressive personality, plus every legal move that leaves a knight, bishop, rook or queen to be taken at a loss. Include moves that ignore an attacked piece.
2. **Judge each one** with a neutral, full-strength Stockfish at depth 14 or more, using the same detector that later counts success. Never use Komodo's own score.
3. **Play a forced mate** if there is one.
4. **Play a Brilliant if the detector finds one** and all of these hold:
   - It loses at most 0.02 expected points against the best move.
   - The win chance afterwards is at least 0.48 to 0.50.
   - Without the move the win chance is at most about 0.80.
5. **If there are several,** prefer an offer the opponent cannot accept, then the bigger piece, then the one Maia-3 finds least likely.
6. **If there is none,** prefer, within 0.02 to 0.03 of the best, a line in which such a sacrifice comes on the next move or the one after. Then prefer moves that keep queens and attackers on.
7. **Limit the total cost** to about 0.10 to 0.15 expected points per game.
8. **Once above about 0.80 without a sacrifice, stop hunting and win.**

- Where the numbers come from: 0.02 is Chess.com's Excellent band; 0.48 and 0.80 are LiChess Tools' choices; the per-game limit is from practical-chances. None is an official Brilliant threshold. LiChess Tools and one bot use a stricter 0.01.
- **When to accept a slightly worse move.** Up to 0.02 for a Brilliant. Between 0.02 and 0.10 a sacrifice probably earns Tricky at best. Beyond that it is a mistake whatever it looks like.
- **Hold the game in range by playing quiet moves weaker, not by blundering.** One option: choose quiet moves at a limited rating near the opponent's, but look for sacrifices at full strength. This would keep the balance longer than a full-strength Komodo. It is untested.
- **Repeated offers are the jackpot, not the plan.** Take them when they win or when the game is a draw anyway.
- Opponents should be close in strength. Much weaker ones are lost too soon, and strong engines avoid the positions.

#### How to measure success
- **Main number: Brilliants per game**, counted by one fixed detector. Record for each: piece offered, move number, accepted or declined, expected points lost, win chance before and after, and the result.
- **Always compare with plain Komodo** on the same openings, colours, opponents and thinking time. Telling 0.15 from 0.30 per game takes about 160 games on each side; 0.10 from 0.20 takes about 235 (**[OWN COUNT]**, 95% confidence, 80% power).
- **Watch the price:** score, average expected points lost, and sacrifices that failed the check.
- **Test the detector first** on the 100 published Chess.com Brilliants, and on ordinary sound moves to see false alarms.
- **Check a sample of games in a real Chess.com review.** Use the review's count, not the one shown right after the game, and note the ratings entered, because they may change the label.
- EAS is a useful second number for style, but only over thousands of games.
- **The most promising lead** for a faithful detector is the classifier already inside the project's Komodo and Torch files. It would have to be shown to work, it is an older version than today's, and it is Chess.com's own closed software, so its terms should be checked before building on it.

### Gaps
- Chess.com's exact limits for "bad" and "completely winning" are not public.
- Whether the Explanation Engine calls in the project's files work outside Chess.com, and what message format the older versions expect, was not tested.
- No test shows how long a bot stays in the 50 to 80% range under any of these strategies.
- No test shows how the entered rating changes the number of Brilliants.
