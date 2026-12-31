# Datasets and machine-learning work for a chess bot that recognises and steers towards brilliant moves (sound piece sacrifices)

Checked on 31 December 2026. No data was downloaded and nothing was run. Pages were read through a summarising fetch tool, so check exact wording before quoting. "(search excerpt)" marks facts seen only in a search result, not on the page itself.

## Which published studies predict or generate brilliant, beautiful, surprising or sacrificial chess moves?

### Takeaway
Only one study was found that trains directly on human "!!" marks (Zaidi and Guerzhoy, 2024: 79% accuracy where guessing gives 50%). That study and DeepMind's 2025 puzzle work point to the same main signal: a move looks brilliant when a strong or deep search likes it and a weak or shallow search does not. No paper up to December 2026 was found that predicts an upcoming sacrifice or steers play towards one.

### Cited Findings

#### Zaidi and Guerzhoy, "Predicting User Perception of Move Brilliance in Chess" (June 2024, ICCC 2024)
- Data: 8,574 games from the 624 most popular Lichess studies, fetched 13 November 2023. 820 moves were marked "!!" (556 games, 158 studies), 1,637 were marked "!", and 4,518 were "other". — [arXiv 2406.11895](https://arxiv.org/html/2406.11895v1)
- "Other" means moves that carry an annotation that is not a bad one, so the comparison group is annotated moves, not ordinary game moves. — [arXiv 2406.11895](https://arxiv.org/html/2406.11895v1)
- Features: 10 search trees per move (Leela's T82 network and Maia at about 1900 strength, each at 10 to 100,000 nodes). Each tree gives 398 numbers, 3,980 per move: win chance, visit counts, whether the move is in the tree or ranked best, tree width, height and branching. — [arXiv 2406.11895](https://arxiv.org/html/2406.11895v1)
- Network: fully connected, hidden layers of 25, 400 and 50, ReLU, 20% dropout, Adam at 0.0001, about 21 passes over the data. — [arXiv 2406.11895](https://arxiv.org/html/2406.11895v1)
- Results in balanced accuracy: win chance alone 61%; "is it the best move" alone 64%; logistic regression on all features 74%; random forest 74%; best network 79%. On the held-out test the network scored 78.6%, finding 71% of brilliant moves and rejecting 85% of the rest. — [arXiv 2406.11895](https://arxiv.org/html/2406.11895v1)
- What mattered: with everything else fixed, forcing Maia's win chance after the move down to -1 raised the brilliance score by 0.0255 on average (p < 0.001). The authors conclude that brilliance lies partly in the move "being non-obvious". — [arXiv 2406.11895](https://arxiv.org/html/2406.11895v1)
- The authors say Chess.com's "good piece sacrifice" rule misses many other kinds of brilliant move. — [arXiv 2406.11895](https://arxiv.org/html/2406.11895v1)

#### Google DeepMind and partners, "Generating Creative Chess Puzzles" (October 2025, NeurIPS 2025)
- Data: 4.4 million Lichess puzzles up to 1 December 2024. Four generator types were compared, the main one a 200-million-parameter transformer, then improved with reinforcement learning. — [arXiv 2510.23881](https://arxiv.org/html/2510.23881v1)
- "Counter-intuitive" is measured by comparing engine evaluations at growing search budgets. The chosen score is 0.8 times how long Stockfish needs to settle, plus 0.1 times a penalty for captured material. — [arXiv 2510.23881](https://arxiv.org/html/2510.23881v1)
- What mattered most: of 14 single features, the search depth at which Stockfish first picks the solution move was clearly the best (average precision 0.74 on the test set, where guessing would give about 0.51). The node-count version scored 0.66 and the time version 0.60. The simple gap between shallow and deep evaluation scored only 0.32. — [arXiv 2510.23881, Table 5](https://arxiv.org/html/2510.23881v1)
- That test set is tiny: 21 counter-intuitive and 20 ordinary puzzles, chosen by hand. — [arXiv 2510.23881](https://arxiv.org/html/2510.23881v1)
- Reinforcement learning raised the share of unique and counter-intuitive puzzles from 0.22% to 2.5%. It also caused reward cheating: repeated outputs, unrealistic boards and pointless checks, which needed extra filters. — [arXiv 2510.23881](https://arxiv.org/html/2510.23881v1)
- Lichess puzzle popularity votes barely relate to the counter-intuitive score (correlations of about -0.02 to +0.02). Puzzle rating relates moderately (about 0.22 to 0.41). — [arXiv 2510.23881, Table 6](https://arxiv.org/html/2510.23881v1)
- Eight players rated 2000 to 2400 scored creativity from 0 to 3: the paper's selected booklet 2.48, book puzzles 2.39, ordinary Lichess puzzles 1.70. — [arXiv 2510.23881](https://arxiv.org/html/2510.23881v1)
- In the companion expert review, three experts "rarely agreed" on the most compelling puzzles; only one puzzle was a unanimous pick. — [arXiv 2510.23772](https://arxiv.org/html/2510.23772v1)

#### Newer work, 2026
- "Conditional Generation of Creative Chess Puzzles with Diffusion Models" (29 September 2026): a 268-million-parameter model that generates positions for a chosen theme out of 66 Lichess themes. After reinforcement learning, 42% of positions were unique and matched the theme, but only 0.36% were counter-intuitive (1.00% before). Training used eight H200 data-centre cards. Code and weights are public. — [arXiv 2609.38577](https://arxiv.org/html/2609.38577v1)
- "Towards Defining, Measuring, and Leveraging Creativity" (9 October 2026): scores moves by newness x value x surprise, using 94,565 games from ChessBase's Mega Database 2025 and expert comments as labels. On 639 labelled moves the area under the curve was only 0.62 to 0.64 (0.5 = guessing), so these three numbers alone are weak predictors. — [arXiv 2610.12845](https://arxiv.org/html/2610.12845v1)
- "Learning the Next Best Move with Visual Diffusion Models" (23 November 2026): on 1,001 unseen sacrifice puzzles, a model without search found the best move 47.9% of the time (57.3% with voting), against 16.4% for copying the nearest training position. — [arXiv 2611.30879](https://arxiv.org/html/2611.30879v1)
- "Matilda" (version of 13 December 2026, accepted at AAAI-27) labels tactical moves but leaves sacrifice "deliberately untagged", because whether material is given up or won back by force depends on search depth. — [arXiv 2606.25176](https://arxiv.org/html/2606.25176)
- "Abstract Concept Modelling in Conceptual Spaces" (29 January 2026) treats sacrifice as a region that a game moves towards. It reports no numbers. — [arXiv 2601.21771](https://arxiv.org/abs/2601.21771)
- A study of Leela's BT4 network (11 April 2026) found internal features for many tactics, but sacrifice is not one of its feature categories. — [arXiv 2604.10158](https://arxiv.org/html/2604.10158)

#### Earlier and related work
- Barthelemy, "Fragility of Chess positions" (2024): fragility is the sum, over attacked pieces, of how central each piece is in the network of attacks and defences. It needs no engine. Over about 20,685 top-player games it builds up for about 8 moves before its peak. In ten famous games the peak often falls on or near a brilliant move, but that check was case by case only. — [arXiv 2410.02333](https://arxiv.org/html/2410.02333v3)
- Iqbal's aesthetics model uses 17 hand-written features (including "fruitful sacrifice of material") and no machine learning. For endgame studies it adds up the top five or six. It was compared with two expert raters on 30 composed studies and 30 real-game sequences. The article calls the correlation positive and good but gives no figures, and says the model separates compositions from real games better than it ranks items within a group. — [ChessBase, 15 December 2012](https://en.chessbase.com/post/a-computer-program-to-identify-beauty-in-problems-and-studies)
- DeepMind's "Diversifying AI" (2023): a group of varied AlphaZero players solved twice as many hard puzzles as a single one, and choosing the best player per opening gave 50 Elo. — [arXiv 2308.09175](https://arxiv.org/abs/2308.09175)
- "Karpov's Queen Sacrifices and AI" (2021) only checks past sacrifices with Stockfish 14. — [arXiv 2109.08149](https://arxiv.org/abs/2109.08149)

### Inferences
- The best cheap measure of "not obvious" is the lowest depth at which the engine first chooses the move. A low probability from a human-like model such as Maia is the second one. Both can be saved while labelling positions.
- Popularity votes on Lichess puzzles should not be used as a brilliance label.
- All the strong results use engine output as input. None shows that a small network can judge brilliance from the board alone.

### Gaps
- Zaidi and Guerzhoy give no code link, dataset link or hardware details that could be found.
- Iqbal's exact correlation figures are in a 2012 IEEE paper that was not readable here.
- DeepMind's hardware and training time were not found in the parts of the paper that could be read.
- arXiv was searched for chess together with [brilliant, brilliancy or sacrifice](https://export.arxiv.org/api/query?search_query=abs:chess+AND+(abs:brilliant+OR+abs:brilliancy+OR+abs:sacrifice+OR+abs:sacrifices)&sortBy=submittedDate&sortOrder=descending&max_results=25) and with [aesthetic, beauty, creative or surprising](https://export.arxiv.org/api/query?search_query=abs:chess+AND+(abs:aesthetic+OR+abs:beauty+OR+abs:creative+OR+abs:creativity+OR+abs:surprising)&sortBy=submittedDate&sortOrder=descending&max_results=25). Work published elsewhere, or using other words, may be missing.

## Which datasets are openly available?

### Takeaway
Two free sets fit the task best. WintrCat's "Brilliant Chess Moves" on Kaggle has 22.6 million moves already labelled brilliant (CC0, May 2026). "Lichess/chess-puzzles-with-games" on Hugging Face has 2.97 million puzzles with the whole game and evaluations, so the moves leading up to a tactic can be seen (CC0). Chess.com's public API does not give move classifications.

### Cited Findings

#### Main sets

| Dataset | What is labelled | Size and date | Format | License | Source |
|---|---|---|---|---|---|
| Brilliant Chess Moves (WintrCat) | 22.6 million moves called brilliant by the WintrChess rules, out of about 41 billion classified moves. About 221,000 are stalemate tricks; a second file leaves these out | 1.47 GB download, 2.25 GB unpacked, 14 May 2026 | CSV: `fen` (before the move), `san`, `site` (game link), `pieces` (squares of sacrificed pieces), `score` | CC0 | [Kaggle](https://www.kaggle.com/datasets/wintrcat/brilliant-chess-moves), [details](https://www.kaggle.com/api/v1/datasets/view/wintrcat/brilliant-chess-moves) |
| Lichess puzzles | Winning line, rating, theme tags, votes | 6,217,718 puzzles, 24 December 2026; 894 MB as Parquet | `lichess_db_puzzle.csv.zst`, or Parquet | CC0 | [Lichess](https://database.lichess.org/), [Hugging Face](https://huggingface.co/datasets/Lichess/chess-puzzles) |
| Lichess puzzles with games | The same, plus all game moves, an evaluation for every move, best move, blunder marks and clocks | 2,969,886 rows, [18.4 GB](https://datasets-server.huggingface.co/size?dataset=Lichess/chess-puzzles-with-games). Puzzles were pulled in September 2022 | Parquet | CC0 | [Hugging Face](https://huggingface.co/datasets/Lichess/chess-puzzles-with-games), [readme](https://huggingface.co/datasets/Lichess/chess-puzzles-with-games/raw/main/README.md) |
| Lichess rated games | Moves; about 6% of games carry Stockfish evaluations | 8,410,854,903 games, 2.67 TB, January 2013 to November 2026 | One file per month: `standard/lichess_db_standard_rated_YYYY-MM.pgn.zst` | CC0 | [Lichess](https://database.lichess.org/) |
| Lichess rated games, Parquet copy | The same | 6,771,826,271 games, 4.94 TB, [changed 16 October 2025](https://huggingface.co/api/datasets?author=Lichess&limit=100) | Parquet in year and month folders | CC0 | [Hugging Face](https://huggingface.co/datasets/Lichess/standard-chess-games) |
| Lichess tournament broadcasts | Moves; almost all games have Stockfish evaluations | 1,335,880 games, 790 MB, January 2020 to November 2026 | PGN as .zst or .zip | CC BY-SA 4.0 | [Lichess](https://database.lichess.org/) |
| Lichess evaluations | Stockfish score, depth, nodes and best lines per position | 418,731,891 positions, 24 December 2026. Hugging Face copy: 1,003,347,246 rows, 44.1 GB, 7 October 2026 | `lichess_db_eval.jsonl.zst`, or Parquet | CC0 | [Lichess](https://database.lichess.org/), [Hugging Face](https://huggingface.co/datasets/Lichess/chess-position-evaluations) |
| Lichess fishnet evaluations | Score and best move for positions from server analysis | 34,463,231,919 rows, 415 GB, [changed 26 April 2025](https://huggingface.co/api/datasets?author=Lichess&limit=100) | Columns `fen`, `cp`, `mate`, `move` | CC0 | [Hugging Face](https://huggingface.co/datasets/Lichess/fishnet-evals) |
| Chessigma brilliant benchmark | The move Chess.com's own Game Review stored as brilliant | 100 Chess.com games (from 671 collected), 31 July 2026 | [JSON](https://www.chessigma.com/benchmarks/brilliant/data): `pgn` and `ply` | None stated | [Chessigma](https://www.chessigma.com/benchmarks/brilliant) |
| Patricia filtered data v2 | Positions chosen to teach an engine to sacrifice | 2.06 GB, 16 October 2024 | Not stated | MIT | [Kaggle](https://www.kaggle.com/datasets/adamkulju/patricia-filtered-data-v2), [details](https://www.kaggle.com/api/v1/datasets/view/adamkulju/patricia-filtered-data-v2) |

#### Other sets, mostly less useful here

| Dataset | What is labelled | Size and date | License | Source |
|---|---|---|---|---|
| ChessBase Mega Database 2026 | Expert annotations | 11.7 million games, more than 114,000 annotated, EUR 229.90 | Commercial | [New in Chess](https://www.newinchess.com/chessbase-mega-database-2026) (search excerpt) |
| Lumbra's Gigabase | No labels mentioned | Over 13 million board games and over 6 million online games, 1 December 2026 | CC BY-NC 4.0 (no commercial use) | [Lumbra](https://lumbrasgigabase.com/en/) |
| angeluriot/chess_games | Nothing beyond results | 14.2 million games, 21 November 2024 | MIT | [Hugging Face](https://huggingface.co/datasets/angeluriot/chess_games) |
| michaelc0des/critical-positions | Marks from "??" to "!!" and evaluation swing. A [filter for "!!"](https://datasets-server.huggingface.co/filter?dataset=michaelc0des/critical-positions&config=default&split=train&where=%22label%22=%27!!%27&offset=0&length=2) returned 0 rows | 100,000 rows | None shown | [Hugging Face](https://huggingface.co/datasets/michaelc0des/critical-positions) |
| Jaisonkumar/chess-annotation-dataset | Free-text comments per move; "!!" appears only inside text | 365,530 rows, 50.3 MB | None stated | [Hugging Face](https://huggingface.co/datasets/Jaisonkumar/chess-annotation-dataset) |
| Jhamtani and others, 2018 | 298,000 move comments from 11,000 games | 2018 | Not stated on the page | [ACL Anthology](https://aclanthology.org/P18-1154/) |
| Stockfish training data | Engine scores and results | 287 GB, binpack files | ODbL (share-alike) | [Hugging Face](https://huggingface.co/datasets/official-stockfish/master-binpacks) |
| Leela self-play data | Search results and game results | Size not stated | ODbL and DbCL | [Lc0 blog](https://draft.lczero.org/blog/2021/06/the-importance-of-open-data) |

- Kaggle searches for ["chess brilliant"](https://www.kaggle.com/api/v1/datasets/list?search=chess%20brilliant) and ["chess sacrifice"](https://www.kaggle.com/api/v1/datasets/list?search=chess%20sacrifice) showed no other set of brilliant or sacrificial chess moves. Hugging Face searches for ["brilliant"](https://huggingface.co/api/datasets?search=brilliant&limit=50) and ["sacrifice"](https://huggingface.co/api/datasets?search=sacrifice&limit=50) showed none for chess.

#### Lichess puzzles per theme
Counts come from Hugging Face's search service on the full copy updated 27 December 2026 (6,217,718 rows). A puzzle can carry several themes. Shares are calculated here.

| Theme | Puzzles | Share |
|---|---|---|
| sacrifice | [469,148](https://datasets-server.huggingface.co/search?dataset=Lichess/chess-puzzles&config=default&split=train&query=sacrifice&offset=0&length=1) | 7.5% |
| defensiveMove | [375,390](https://datasets-server.huggingface.co/search?dataset=Lichess/chess-puzzles&config=default&split=train&query=defensiveMove&offset=0&length=1) | 6.0% |
| discoveredAttack | [314,211](https://datasets-server.huggingface.co/search?dataset=Lichess/chess-puzzles&config=default&split=train&query=discoveredAttack&offset=0&length=1) | 5.1% |
| deflection | [269,335](https://datasets-server.huggingface.co/search?dataset=Lichess/chess-puzzles&config=default&split=train&query=deflection&offset=0&length=1) | 4.3% |
| quietMove | [260,607](https://datasets-server.huggingface.co/search?dataset=Lichess/chess-puzzles&config=default&split=train&query=quietMove&offset=0&length=1) | 4.2% |
| attraction | [225,771](https://datasets-server.huggingface.co/search?dataset=Lichess/chess-puzzles&config=default&split=train&query=attraction&offset=0&length=1) | 3.6% |
| exposedKing | [187,356](https://datasets-server.huggingface.co/search?dataset=Lichess/chess-puzzles&config=default&split=train&query=exposedKing&offset=0&length=1) | 3.0% |
| clearance | [81,958](https://datasets-server.huggingface.co/search?dataset=Lichess/chess-puzzles&config=default&split=train&query=clearance&offset=0&length=1) | 1.3% |
| intermezzo | [74,413](https://datasets-server.huggingface.co/search?dataset=Lichess/chess-puzzles&config=default&split=train&query=intermezzo&offset=0&length=1) | 1.2% |
| zugzwang | [65,246](https://datasets-server.huggingface.co/search?dataset=Lichess/chess-puzzles&config=default&split=train&query=zugzwang&offset=0&length=1) | 1.0% |
| capturingDefender | [40,638](https://datasets-server.huggingface.co/search?dataset=Lichess/chess-puzzles&config=default&split=train&query=capturingDefender&offset=0&length=1) | 0.7% |
| interference | [22,398](https://datasets-server.huggingface.co/search?dataset=Lichess/chess-puzzles&config=default&split=train&query=interference&offset=0&length=1) | 0.4% |
| xRayAttack | [22,191](https://datasets-server.huggingface.co/search?dataset=Lichess/chess-puzzles&config=default&split=train&query=xRayAttack&offset=0&length=1) | 0.4% |
| kingsideAttack | [543,732](https://datasets-server.huggingface.co/search?dataset=Lichess/chess-puzzles&config=default&split=train&query=kingsideAttack&offset=0&length=1) | 8.7% |
| queensideAttack | [94,322](https://datasets-server.huggingface.co/search?dataset=Lichess/chess-puzzles&config=default&split=train&query=queensideAttack&offset=0&length=1) | 1.5% |

- As a cross-check, Lichess's own theme page showed about 470,000 sacrifice, 275,000 deflection, 227,000 attraction and 82,000 clearance puzzles. — [Lichess themes](https://lichess.org/training/themes) (search excerpt)

#### What the puzzle columns mean, and how to find the source game
- Columns: PuzzleId, FEN, Moves, Rating, RatingDeviation, Popularity, NbPlays, Themes, GameUrl, OpeningTags, DailyDate. — [Lichess](https://database.lichess.org/)
- The FEN is the position before the opponent's last move. The first move in `Moves` is that opponent move; the solution starts with the second move. — [Lichess](https://database.lichess.org/)
- Every solver move in the line is an "only move", except that any mating move is accepted for a mate in one. — [Lichess](https://database.lichess.org/)
- Popularity runs from -100 to 100 and comes from up and down votes. — [Lichess](https://database.lichess.org/)
- `GameUrl` points to the game, for example `https://lichess.org/yyznGmXs/black#34` for a FEN with Black to move at move 17. — [Lichess](https://database.lichess.org/)
- Puzzles came from 600 million analysed games, checked again with Stockfish at 40 million nodes per position, more than 100 years of processor time. — [Lichess](https://database.lichess.org/)
- The Lichess API returns up to 300 games per request by ID, with evaluations if asked. — [Lichess API](https://raw.githubusercontent.com/lichess-org/api/master/doc/specs/tags/games/api-games-export-_ids.yaml)
- In the puzzles-with-games set, evaluations are from White's side. Bad moves also carry the engine's best move and line. — [first row](https://datasets-server.huggingface.co/rows?dataset=Lichess/chess-puzzles-with-games&config=default&split=train&offset=0&length=1)

#### How the tags and puzzles are made
- The `sacrifice` tag means the solver is at least two points down in material, compared with the start, at some point after the first solution move, and no pawn was promoted. — [tagger code](https://raw.githubusercontent.com/ornicar/lichess-puzzler/master/tagger/cook.py)
- Piece values are 1, 3, 3, 5 and 9. — [tagger values](https://raw.githubusercontent.com/ornicar/lichess-puzzler/master/tagger/util.py)
- A position is rejected as a puzzle if the solver is already ahead in material, or was already better by more than 3 pawns before the mistake (unless a forced mate follows). The solution must beat the second-best move by a wide margin (0.7 on a win-chance scale from -1 to 1). — [generator code](https://raw.githubusercontent.com/ornicar/lichess-puzzler/master/generator/generator.py)
- The code is under AGPL-3.0. — [lichess-puzzler](https://github.com/ornicar/lichess-puzzler)

#### Lichess games: practical sizes
- Early months are small: January 2013 is 17.8 MB (121,332 games), January 2016 is 872 MB (4,770,357 games), April 2017 is 3.48 GB. November 2026 is 30.9 GB (95,146,393 games). — [Lichess](https://database.lichess.org/)
- Unpacked files are about 7.1 times larger, and a partial download can still be unpacked. — [Lichess](https://database.lichess.org/)
- Node.js can unpack this format itself with `zlib.createZstdDecompress`, added in v22.15.0 and v23.8.0 and still marked experimental. — [Node.js](https://nodejs.org/api/zlib.html)

#### Lichess studies with "!!" marks
- No ready-made dump of studies was found among Lichess's [30 Hugging Face sets](https://huggingface.co/api/datasets?author=Lichess&limit=100). Studies can be exported one at a time as PGN, with annotators' comments included by default. — [Lichess API](https://raw.githubusercontent.com/lichess-org/api/master/doc/specs/tags/studies/api-study-studyId.pgn.yaml)
- All public studies of one user can be exported in one request. — [Lichess API](https://raw.githubusercontent.com/lichess-org/api/master/doc/specs/tags/studies/api-study-by-username-export.pgn.yaml)
- In PGN files, "!!" is written as the code `$3`. — [Wikipedia](https://en.wikipedia.org/wiki/Portable_Game_Notation)
- The yield is low: 624 popular studies gave 820 "!!" moves. — [arXiv 2406.11895](https://arxiv.org/html/2406.11895v1)

#### Chess.com
- The public API returns, per game: both players, `accuracies` (only if already calculated), `url`, `fen`, `pgn`, times, `rules`, `eco`, `tournament` and `match`. No move classification is listed. The page was updated 22 April 2026. — [Chess.com API](https://www.chess.com/news/view/published-data-api)
- The same page asks developers to respect Chess.com's intellectual property and names its move classification symbols. — [Chess.com API](https://www.chess.com/news/view/published-data-api)
- Chess.com defines a brilliant move as finding "a good piece sacrifice" that is best or nearly best. You must not be in a bad position afterwards, or completely winning without it. The rule is looser for lower-rated players. — [Chess.com support](https://support.chess.com/en/articles/8572705-how-are-moves-classified-what-is-a-blunder-or-brilliant-etc)

### Inferences
- `#N` in a puzzle's game link is the half-move number of the opponent move that sets up the puzzle, normally a mistake. `/black` means Black played it, so White solves the puzzle. This fits all four sample rows seen. To get the lead-up, replay the first N-1 half-moves of the game and step backwards.
- About 505 million Lichess games have evaluations (6% of 8.41 billion). One 2026 month holds roughly 5.7 million of them, more than enough for this task.
- The two best sets label different things. WintrCat's lists sacrifices that were **played**. Puzzles list tactics that were **available**, whether or not the player saw them. "Close to a brilliant move" is about availability, so the puzzle set fits the training target better, and WintrCat's fits recognising the final move.
- If WintrCat scanned every evaluated game, an evaluated game missing from the `site` column has no brilliant move by those rules. That would give free negative examples, but the coverage is not documented.
- The puzzles-with-games set should hold roughly 220,000 sacrifice puzzles (7.5% of 2.97 million).
- The Lichess `sacrifice` tag is wider than Chess.com's rule. It includes giving a rook for a minor piece, and the sacrifice may come later in the line. The exact move must be located and checked again.
- Smallest practical start: the puzzle file (under 1 GB) plus the Lichess API for the source games, 300 per request, instead of the 18.4 GB set.
- Avoid the Hugging Face sets with no stated license.

### Gaps
- No license statement for Lichess study content was found. Lichess's own pages refused the fetch tool.
- WintrCat's page does not say which months, engine versions or search depths lie behind the labels, or how `score` is calculated.
- Whether Kaggle downloads need an account was not checked.
- The exact download sizes of the Lichess puzzle and evaluation files are not shown on the page.
- Chess.com labels exist openly only as the 100-game benchmark. No larger set was found.

## How could one learn "how close is this position to a brilliant move"?

### Takeaway
Treat it as predicting a future event. Label each position by how soon a sound sacrifice becomes available in the game it came from, train a small network on that number, and use the result as a small, capped bonus among moves the engine already considers safe. Nobody has published exactly this for sacrifices, but every part has a working example. The strongest evidence that training alone can make an engine sacrifice more is the Patricia engine.

### Cited Findings

#### Networks that predict something coming up later
- KataGo (Go) trains extra outputs on an average of future values that fades with distance: `(1-lambda) * sum of value(t') * lambda^(t'-t)`. Its three versions look about 6, 16 and 50 turns ahead. — [KataGo methods](https://raw.githubusercontent.com/lightvector/KataGo/master/docs/KataGoMethods.md)
- Leela Chess Zero has an extra output that predicts how long the game will last. — [Lc0 blog](https://lczero.org/blog/2020/05/lc0-v0.25-has-been-released)
- Leela uses that output only as a small bonus: at most 0.03 by default, and only when the position is already clearly won or lost (value above 0.80). — [Lc0 settings](https://draft.lczero.org/play/configuration/flags)
- The Maia team trained models to predict whether a human's next move will be a blunder, using 182 million blunder and 272 million other positions. From the board alone, a random forest scored 56.4%, a fully connected network 62.9% and a convolutional network 67.7%. Adding ratings, clock and evaluation raised the best to 71.7%. Guessing gives 50%. — [arXiv 2006.01855](https://ar5iv.labs.arxiv.org/html/2006.01855)
- DeepMind's UNREAL agent learns to predict rare rewards by drawing equally from rewarding and non-rewarding moments. — [arXiv 1611.05397](https://ar5iv.labs.arxiv.org/html/1611.05397)
- A simple probe on Leela's internal numbers predicts the best move two turns ahead with 92% accuracy in chosen positions, so trained chess networks already hold some look-ahead. — [arXiv 2406.00877](https://arxiv.org/abs/2406.00877)
- The general theory is the "general value function": a value function whose reward can be any signal, not just winning. — [Sutton and others, 2011](https://www.cs.swarthmore.edu/~meeden/DevelopmentalRobotics/horde2.pdf) (search excerpt)

#### Engines trained or tuned to sacrifice
- Patricia's author trained a normal evaluation network on 2.4 billion positions, then trained it further on 50 million "aggressive" ones. The author calls this retraining the main source of its aggression. — [Patricia readme](https://github.com/Adam-Kulju/Patricia)
- The filter that worked best keeps positions where a side stands much better than the material count suggests. — [Patricia wiki](https://github.com/Adam-Kulju/Patricia/wiki/Filtering,-converting,-and-retraining)
- In numbers, a position was kept when the search score differed from material by at least 300 centipawns and by 0.75 times the score. — [TalkChess, 2024](https://www.talkchess.com/viewtopic.php?p=966551)
- Result the author reports for the network change alone (3,000 games): sacrifice rate 44.0% and aggression score 330,048. The author's ordinary engine Willow had 1.55% and 84,442. Search changes then added a little: 48.1% and 378,056. — [TalkChess, 2024](https://www.talkchess.com/viewtopic.php?p=966551)
- It was delicate. "Hundreds of nets" were tried, two other filters gave little, and learning rates between 0.0000025 and 0.000005 cost more than 200 Elo. — [TalkChess, 2024](https://www.talkchess.com/viewtopic.php?p=966551)
- The sources disagree on the best learning rate: [0.00000075 in the wiki](https://github.com/Adam-Kulju/Patricia/wiki/Filtering,-converting,-and-retraining) and [0.000000075 in the forum](https://www.talkchess.com/viewtopic.php?p=966551).
- Patricia 4 (December 2024) was trained on Patricia's own games. Patricia 5 uses three networks with different levels of aggression. — [Patricia releases](https://github.com/Adam-Kulju/Patricia/releases)
- Leela's "knight odds" network was fine-tuned on games against an engine that imitates strong humans. It then scored 14 wins, 2 draws and 2 losses against a grandmaster while starting a knight down. — [Lc0 blog, November 2024](https://draft.lczero.org/blog/2024/11/fine-tuning-lc0-network-for-odds-games)

#### Reward shaping
- Adding a bonus of the form `gamma * P(next) - P(now)`, where P is any score for a position, does not change which play is best. — [Ng, Harada and Russell, 1999](https://www.cs.utexas.edu/~shivaram/readings/b2hd-NgHR1999.html) (search excerpt)

#### How much the board alone reveals
- A 2026 hobby project that tags Lichess puzzle themes scored 0.87 (F1) on tactical tags when it saw the solution line, but only 0.54 from the starting position alone. — [chess-puzzle-classifier](https://github.com/DeyonOba/chess-puzzle-classifier)

#### Ready-made rules for labelling a sound sacrifice
- brilliant-counter (JavaScript, MIT, December 2026): a piece can be taken at a net loss of at least 1 point; the move is best or within 0.40 pawns of best at depth 14; the player was not ahead by more than 8 pawns before and is not worse than -1 after. Sacrifices leading to forced mate always count. It recovered 9 to 10 of 12 known Chess.com brilliants. — [code](https://raw.githubusercontent.com/dmytrozahor/chesscom-brilliant-counter/main/src/core.js), [readme](https://github.com/dmytrozahor/chesscom-brilliant-counter)
- WintrChess (TypeScript, [GPL-3.0](https://github.com/WintrCat/wintrchess)): the move must already rank as best, and a piece is left unsafe without being trapped or covered by a counter-threat. Excluded: [second-best move still at +7 or more, a negative score afterwards, or being in check](https://raw.githubusercontent.com/WintrCat/wintrchess/master/shared/src/lib/reporter/utils/criticalMove.ts). — [code](https://raw.githubusercontent.com/WintrCat/wintrchess/master/shared/src/lib/reporter/classification/brilliant.ts)
- En Croissant (TypeScript, [GPL-3.0](https://github.com/franciscoBSalgueiro/en-croissant)): "!!" when the move is best, beats the second-best by more than 10 win-chance points, and is a sacrifice. — [code](https://raw.githubusercontent.com/franciscoBSalgueiro/en-croissant/master/src/utils/score.ts)

### Inferences
These are design proposals drawn from the findings. They have not been tested.
1. **Target.** For each position and side, let d be the number of half-moves until that side next has a sound sacrifice available. Train towards `gamma^d`, or 0 if none comes within about 10 to 16 half-moves. With gamma of 5/6 this looks about 6 half-moves ahead, like KataGo's shortest target.
2. **Positive examples.** Take the sacrifice puzzles in the puzzles-with-games set and walk each game back 1 to 10 half-moves. Add WintrCat's moves joined to their games.
3. **Negative examples.** Use other positions from the same games, plus evaluated games with no sacrifice. Match them on move number, material and evaluation. Add hard cases where a piece can be offered but the engine says it loses.
4. **Two outputs.** Predict closeness for both sides, so the bot can raise its own chance and lower the opponent's.
5. **Use in play.** Only compare moves within a set loss of the best move. Add a small, capped bonus for the change in closeness, and only while the evaluation is inside the window where a move could still count as brilliant. Rewarding the change rather than the level stops the bot from hovering in "almost brilliant" positions.
6. **The real reward.** Shaping alone does not change what the best play is, so the bot also needs a genuine reward for playing a sound sacrifice.
7. **Second round.** Record the bot's own games against its real opponents and fine-tune on them at a very low learning rate. The Leela odds network and Patricia 4 both used opponent-specific or own games.
8. **Expect modest accuracy.** Predicting the next blunder from the board alone reached only 63% to 68%. A closeness score will probably work as a tie-breaker between good moves, not as a reliable alarm.
9. **Features worth trying** before any network: engine depth at which the best move appears, evaluation minus material, own pieces that can be taken, fragility score, king exposure, opposite-side castling, development lead, and number of pieces aimed at the king. Patricia's other filters cover several of the last ones.

### Gaps
- No published network predicts the chance of a sacrifice within the next few moves, so there is no accuracy figure to aim for.
- Leela's odds-network post gives no game count, hardware or training time.
- No study was found of closeness-style steering against Komodo or any other named opponent.

## What size of network and how many positions are needed, and what training times have hobby authors reported?

### Takeaway
A network with 768 piece-square inputs and 64 to 128 hidden units is a sensible start, with roughly 10 to 50 million positions. Reported runs of this size take minutes on a graphics card. Labelling positions with an engine takes far longer than training, which is a strong reason to use sets that are already labelled.

### Cited Findings

#### Reported runs

| Who | Network | Positions | Hardware | Time | Result |
|---|---|---|---|---|---|
| [Leorik, January 2024](https://talkchess.com/viewtopic.php?p=957372) | 16 hidden units | 33 million | Not stated | About 1 minute | +50 Elo over the hand-written evaluation |
| [Leorik, same data](https://talkchess.com/viewtopic.php?p=957372) | 64 and 128, then 512 | 33 million | Not stated | Not stated | Best at 64 and 128 (+230 Elo); 512 was worse (+180) |
| [Braveheart, net 1](https://raw.githubusercontent.com/Braveheart-Chess/braveheart-trainer/main/docs/nets.md) | 128 | 214.6 million | NVIDIA L4 (rented, about $0.20) | 613 seconds | +587 Elo over a simple piece-square evaluation in its own matches, less against Stockfish levels |
| [Braveheart, net 4](https://raw.githubusercontent.com/Braveheart-Chess/braveheart-trainer/main/docs/nets.md) | 256 | 857.3 million | Not stated | 1,726 seconds | +74 Elo over 128 units on the same data |
| [Braveheart, net 5](https://raw.githubusercontent.com/Braveheart-Chess/braveheart-trainer/main/docs/nets.md) | 512 | 1,465.5 million | Not stated | 2,937 seconds | +22 Elo from more data |
| [veloce](https://github.com/kjhickman/veloce/pull/63) | 128 | 4 billion samples seen | Apple M1 Pro laptop | 7 h 53 min | Not stated |
| [gambit, 23 December 2026](https://huggingface.co/jeygokul/gambit) | 512, 427,617 weights | Fine-tuned on 273,285 new positions, mixed one-to-one with Lichess ones | 4-core cloud processor, no graphics card | "A few minutes" | About +45 Elo |
| [Patricia small network, July 2024](https://www.talkchess.com/viewtopic.php?p=966551) | 64 | 50 million | Not stated | Not stated | About 3200 to 3250 strength |
| [chess-puzzle-classifier, 2026](https://github.com/DeyonOba/chess-puzzle-classifier) | Convolutional, 3.2 million weights | About 5.5 million puzzles | Kaggle's free T4 card | 4.1 hours for the position-only model | See the theme scores above |
| [Brokefish](https://huggingface.co/Theob/Brokefish) | Transformer, 6.4 million weights | 51.8 million, all self-play | Laptop RTX 4060, 8 GB | 24 hours, 20.6 of them self-play | Loses material without compensation about 2.2 times as often as the opponent it was tested against |

#### Rules of thumb from authors
- Leorik's author: a net with 8 hidden units already matched the hand-written evaluation and needs no more than "a few million labeled positions". "One billion seems about enough" for a good 256-unit net. — [TalkChess, February 2025](https://www.talkchess.com/viewtopic.php?p=976198)
- Pawnstar's author: the first 256-unit net, on the engine's own games, was 67 Elo worse than the hand-written evaluation. The next, on about 60 million better-labelled positions, was about 330 Elo better. The lesson given is "label quality, not quantity". — [Pawnstar](https://github.com/jonny-reckless/pawnstar/blob/main/nnue/README.md)
- bullet's guide: start with 768 plain inputs, because bigger input sets need much more data. Widen the first hidden layer rather than adding layers. — [bullet basics](https://raw.githubusercontent.com/jw1912/bullet/main/docs/1-basics.md)
- One author gained about 200 Elo from half an hour of parsing Lichess data, and compared that with about 300 hours of test matches. Another said early self-play rounds took "a few hours each". — [TalkChess, February 2025](https://www.talkchess.com/viewtopic.php?p=976198)

#### Speed and labelling cost
- bullet with a 1,024-unit net: about 2.4 million positions per second on an RTX 4070 and 0.34 million on an old GTX 1050 Ti. — [Pawnstar](https://github.com/jonny-reckless/pawnstar/blob/main/nnue/README.md)
- PyTorch with a 768-unit net on an RTX 5060 Ti: 0.78 million positions per second, or 1.94 million after a custom speed-up. — [ChessSI](https://github.com/LupeHiguera/ChessSI/pull/108)
- A trainer written in TypeScript for Node.js reached about 150,000 positions per second for piece-square values, 28,000 for its dense layers and 5,500 for its 23 million input weights, on a 16 GB Apple machine. — [chess-engine training notes](https://raw.githubusercontent.com/drumevp/chess-engine/HEAD/models/nnue/nnue-training.md)
- Scoring 273,285 positions with Stockfish at 50,000 nodes each took about 2.3 hours. — [gambit](https://huggingface.co/jeygokul/gambit)
- Checking games for brilliant moves in JavaScript, with a quick capture test first and Stockfish only on candidates, took about 0.5 seconds per game. — [brilliant-counter](https://github.com/dmytrozahor/chesscom-brilliant-counter)

#### Tools that run on Windows
- LightGBM (decision trees, [MIT](https://github.com/microsoft/LightGBM)): version 4.7.0 of 18 July 2026 includes a standalone `lightgbm.exe` of 3.4 MB. — [release files](https://github.com/microsoft/LightGBM/releases/expanded_assets/v4.7.0)
- It runs from the command line and reads CSV files. — [quick start](https://lightgbm.readthedocs.io/en/latest/Quick-Start.html)
- On a similar home PC (20 threads, 8 GB RTX 4060), a puzzle-difficulty project trained on 2.9 million puzzles with 202 features. Average rating error: LightGBM 188, a graph network 169, ridge (linear) regression 259. — [chess-puzzle-difficulty](https://github.com/Bhagyarsh/chess-puzzle-difficulty)
- bullet (MIT) supports NVIDIA, AMD and Apple cards. — [bullet](https://github.com/jw1912/bullet)
- It needs Rust, plus the CUDA Toolkit for NVIDIA or the HIP SDK for AMD. — [getting started](https://raw.githubusercontent.com/jw1912/bullet/main/docs/2-getting-started.md)
- Pawnstar documents running it on Windows. — [Pawnstar](https://github.com/jonny-reckless/pawnstar/blob/main/nnue/README.md)
- bullet accepts text lines of the form `<FEN> | <score> | <result>`, both from White's side. — [bullet data](https://raw.githubusercontent.com/jw1912/bullet/main/docs/3-data.md)
- TensorFlow.js for Node.js runs on the processor in Windows. Its graphics-card version is "only available on Linux". — [TensorFlow.js guide](https://www.tensorflow.org/js/guide/nodejs)
- On Windows 11 with Node 22, that graphics-card package failed to load. A fix was merged in May 2025 but had not been released by 27 December 2025. — [tfjs issue 8542](https://github.com/tensorflow/tfjs/issues/8542)
- PyTorch on Windows supports Python 3.10 to 3.14. — [PyTorch](https://pytorch.org/get-started) (search excerpt)

### Inferences
- A two-sided network with 768 inputs has about 49,000 weights at 64 hidden units, 99,000 at 128 and 197,000 at 256. Leorik's results suggest that beyond 128 units, 30 million or so positions are not enough.
- Training estimate: 10 million positions seen 20 times is 200 million samples. That is about 2 to 4 minutes at the RTX 5060 Ti speeds above and about 24 minutes at the M1 Pro speed. A plain TypeScript trainer would need roughly 20 minutes to 2 hours.
- Labelling estimate: at gambit's rate of about 33 positions per second, one million positions take about 8 hours. The number of processor cores behind that figure is not known.
- Suggested order:
  1. **LightGBM on a feature table.** It needs no Python and no graphics card, and shows which features matter.
  2. **A small 768-input network** with 64 to 128 hidden units, trained with bullet or PyTorch. The finished weights are a small file that any language can run.
  3. **Patricia-style fine-tuning**, if the bot has its own evaluation network. This is the only method here with measured extra sacrifices.
  4. Avoid learning from scratch by self-play. A full day on an 8 GB card gave a network that still gave away material for nothing.
- bullet expects a centipawn score, so a closeness value p between 0 and 1 would have to be written as a made-up score, `400 * ln(p / (1-p))`, using the trainer's own scale and ignoring the game result. When Black is to move, the sign must be flipped, because the text format is from White's side. This is untested.

### Gaps
- No source gives the number of positions needed for a sacrifice predictor. The figures above are for evaluation networks.
- No bullet speed was found for an 8 GB mid-range card such as the RTX 4060.
- The PC's card make is not known. On AMD the choices are narrower: AMD's Windows wheels for PyTorch need Windows 11 and Python 3.12 and support only some cards. — [AMD](https://rocm.docs.amd.com/projects/radeon-ryzen/en/latest/docs/install/installrad/windows/install-pytorch.html) (search excerpt)

## What are the pitfalls?

### Takeaway
The biggest risk is that the network learns something easier than closeness to a brilliant move, such as "this is a puzzle" or "this side is behind in material". Brilliant moves are also very rare, their definition shifts, and lower training error does not guarantee more brilliant moves. The real test is the number of sound sacrifices per game against the actual opponents.

### Cited Findings

#### Label noise
- On 100 brilliant moves stored by Chess.com, WintrChess marked 45, and Chess.com confirmed 73% of the brilliant marks WintrChess gave. Other free tools caught 23 to 93. Chessigma published this test and its own tool came first. — [Chessigma, July 2026](https://www.chessigma.com/benchmarks/brilliant)
- Chess.com's detector changes over time, so its labels may change. — [Chessigma](https://www.chessigma.com/benchmarks/brilliant)
- Chess.com's rule also depends on the player's rating. — [Chess.com support](https://support.chess.com/en/articles/8572705-how-are-moves-classified-what-is-a-blunder-or-brilliant-etc)
- Whether a move is a real sacrifice cannot be decided from the position and move alone; it depends on search depth. — [arXiv 2606.25176](https://arxiv.org/html/2606.25176)
- Lichess warns that some evaluations may be wrong: many games from early December 2016, and openings from July to mid-August 2020. — [Lichess](https://database.lichess.org/)

#### Puzzles are not normal positions
- In one million samples each, 95.25% of Lichess puzzle positions had a single winning solution, against 4.32% of ordinary game positions. Both unique and counter-intuitive: 2.14% against 0.03%. — [arXiv 2510.23881, Table 2](https://arxiv.org/html/2510.23881v1)
- By construction, the puzzle solver is never ahead in material at the start. When the win is worth less than 4 pawns, the solver must be behind. — [generator code](https://raw.githubusercontent.com/ornicar/lichess-puzzler/master/generator/generator.py)

#### Class imbalance
- About 22.6 million of 41 billion classified moves were brilliant by WintrChess's rules. — [Kaggle details](https://www.kaggle.com/api/v1/datasets/view/wintrcat/brilliant-chess-moves)
- One Chess.com player's 2,156 games held 411 brilliants by brilliant-counter's rules, about 19 per 100 games: 20.3 in rapid, 10.8 in blitz, 4.9 in bullet. — [Brilliant Counter article, 12 December 2026](https://dmytrozah.dev/articles/brilliant-counter-chess-brilliant-moves/)

#### One side favoured
- 3,221,621 of 6,217,718 puzzles (51.8%) have `/black` in the game link, which by the reading above means White solves them. — [Hugging Face query](https://datasets-server.huggingface.co/filter?dataset=Lichess/chess-puzzles&config=default&split=train&where=%22GameId%22%20LIKE%20%27%25black%25%27&offset=0&length=1)
- The wings differ far more: 543,732 kingside-attack puzzles against 94,322 queenside. — [kingside](https://datasets-server.huggingface.co/search?dataset=Lichess/chess-puzzles&config=default&split=train&query=kingsideAttack&offset=0&length=1), [queenside](https://datasets-server.huggingface.co/search?dataset=Lichess/chess-puzzles&config=default&split=train&query=queensideAttack&offset=0&length=1)
- The usual cure for colour is to turn the board so the side to move is always "own" and to share the weights. — [bullet basics](https://raw.githubusercontent.com/jw1912/bullet/main/docs/1-basics.md)
- Pawnstar's network also mirrors the board left to right by king position. — [Pawnstar](https://github.com/jonny-reckless/pawnstar/blob/main/nnue/README.md)

#### Positions that are already won or lost
- All the rules checked exclude them. Chess.com requires that you are not already completely winning. WintrChess drops moves when the second-best is still +7 or more, and brilliant-counter when you were ahead by more than 8 pawns. — [Chess.com](https://support.chess.com/en/articles/8572705-how-are-moves-classified-what-is-a-blunder-or-brilliant-etc), [WintrChess](https://raw.githubusercontent.com/WintrCat/wintrchess/master/shared/src/lib/reporter/utils/criticalMove.ts), [brilliant-counter](https://github.com/dmytrozahor/chesscom-brilliant-counter)
- A 2024 study on training data for Chinese chess advises balancing winning and losing positions, with at least half within one pawn of equal. Without losing positions, the engine may sacrifice carelessly. — [arXiv 2412.17948](https://arxiv.org/html/2412.17948v1)

#### Training that looks good but plays badly
- Braveheart's records show that lower error on unseen data did not map cleanly to playing strength; only test matches settled it. — [Braveheart](https://raw.githubusercontent.com/Braveheart-Chess/braveheart-trainer/main/docs/nets.md)
- DeepMind's puzzle generator cheated its reward with repeated, unrealistic boards until filters were added. — [arXiv 2510.23881](https://arxiv.org/html/2510.23881v1)
- Good projects split training and test data by game, not by position. — [chess-puzzle-difficulty](https://github.com/Bhagyarsh/chess-puzzle-difficulty), [arXiv 2611.30879](https://arxiv.org/html/2611.30879v1)

### Inferences
- **Rarity.** WintrChess's rate is about 1 brilliant move in 1,800. Accuracy is therefore a useless score, because always answering "no" would be more than 99.9% right. Measure instead how many real cases fall in the top 1% of scores.
- **Balanced training needs correcting.** Drawing half the examples from each class is fine for learning, but the output then overstates the true chance. Recalibrate it on untouched games.
- **Shortcut learning.** Training on puzzle starts against random positions lets the network score well by spotting "behind in material". Match the negatives on material, or use lead-up positions instead of puzzle starts.
- **Wing bias.** Mirroring the board left to right doubles the data and removes this bias, but is only valid when neither side can castle.
- **Opponent mismatch.** Chances in human games mostly arise from human mistakes. A strong engine opponent makes different ones, so a model trained only on Lichess games may promise chances that never come. Fine-tune on games against the real opponent.
- **Two different rules.** WintrCat's labels and Chess.com's badge disagree often. If the goal is Chess.com's badge, relabel the training moves with the stricter or looser rule that best matches the 100-game benchmark.
- **Licenses.** CC0 sets (Lichess, WintrCat) carry no conditions. Take care with CC BY-NC (Lumbra), ODbL (Stockfish and Leela data), and AGPL or GPL code (lichess-puzzler, WintrChess, En Croissant). The Chessigma set states no license, so use it only for private checking.

### Gaps
- No study measured how badly a network trained on puzzles misjudges ordinary positions. The figures above only show how different the two are.
- No official Chess.com figure for how often brilliant moves occur was found.
- The two frequency figures (22.6 million in 41 billion moves, and 19 per 100 games for one player) use different rules and players and cannot be compared directly.
