<p align="center">
  <picture>
    <source media="(max-width: 620px)" srcset="https://raw.githubusercontent.com/purevices/sacrify/main/assets/banner-mobile.webp">
    <img src="assets/banner.webp" width="100%" alt="Sacrify — サクリファイ — a chess arena for Windows">
  </picture>
</p>

A free chess app for Windows. Play a friend on the same PC, play nine bots, or move both sides yourself and see the best moves. One of the bots only wants brilliant moves, even if they cost its queen. Written in [Blood](https://blood-lang.org).

[Download](https://github.com/purevices/sacrify/releases/latest) &nbsp; · &nbsp; [All versions](https://github.com/purevices/sacrify/releases) &nbsp; · &nbsp; [Issues](https://github.com/purevices/sacrify/issues)

<br>

<p align="center">
  <img src="assets/screenshot.png" width="100%" alt="Sacrify in a game against Brilliant Komodo: the bots on the left, the board with a brilliant move just played, and on the right the best moves, the game so far and a wave that shows who is better">
  <br><sub>Brilliant Komodo's best test game: its fifth brilliant move, and mate in two. About one a game is normal.</sub>
</p>

<h3>What it does &nbsp; <sub>機能</sub></h3>

**Play a friend on the same PC.** With names, clocks and a score that carries over from game to game. The board can turn after each move, and the best moves stay hidden until the game is over.

**See the best moves.** Up to five arrows show them on the board. The number is a move's place in the order, and the color says how good it really is: blue is the best move, green is almost as good, yellow is a bit worse and red is a real mistake. Choose a personality or a rating, and the arrows show what such a player would do.

**Play both sides.** Move White and Black yourself. Click a suggested move to play it, and go back at any point to try something else.

**The whole game in one line.** The wave under the moves goes up where White is better and down where Black is. Click it to jump there, or press play to watch the game again.

<img src="assets/screenshot-light.png" width="100%" alt="The light look: one person plays both sides, and five numbered arrows in blue, green and yellow show the best moves">

<h3>The bots &nbsp; <sub>対戦相手</sub></h3>

| Bot | Elo | How it plays |
|:---|:---|:---|
| **[Brilliant Komodo](#brilliant-komodo--妙手)** | Komodo at 3400 | Gives up pieces for brilliant moves |
| **Komodo** | 400 to 3400, or full strength | Has seven personalities, from aggressive to defensive |
| **Maia 3** | 600 to 2600 | Like people of that rating, mistakes included |
| **Stockfish 19** | 1400 to 3000, or full strength | The strongest engine there is |
| **Torch** | Full strength | Chess.com's own engine |
| **Stockfish 11** | Full strength | The last Stockfish without a neural network |
| **Stockfish 6** | Full strength | Stockfish from 2015 |
| **Lozza** | Full strength | A small engine made for browsers |
| **Wukong** | Full strength | A hobby engine, and the weakest one here at full strength |

They can start from the opening books of Tal, Kasparov, Fischer, Karpov and others. Stockfish 19 comes with the app, and the other bots are downloaded when you ask for them.

<h3>Brilliant Komodo &nbsp; <sub>妙手</sub></h3>

妙手, *myōshu*, is Japanese for a brilliant move. This bot wants nothing else: the sacrifices that Chess.com marks with `!!`. When there is one, it plays it. When there is none, it plays the move that brings one closest, even if that isn't the best move, and pays for it with a bit of its lead. **Your Elo** tells it which mistakes to expect from you. The board marks every brilliant in teal, yours too, and counts them beside the names.

<p align="center">
  <img src="assets/replay.webp" width="100%" alt="The end of a game with Brilliant Komodo as Black: it castles and leaves its bishop to be taken, then gives up its queen on f1 and mates with the rook">
  <br><sub>The end of another test game. It castles and leaves its bishop hanging, then gives up its queen and mates.</sub>
</p>

In 39 test games against Maia 1500, which plays like a person of that rating, it made **1.18 brilliants per game** and won all 39. Plain Komodo made 0.26. Every game was reviewed again from the first move afterwards, and only sacrifices that were the best move, or as good as the best, were counted. Against people it may be fewer, because they surprise it more often than Maia does.

<details>
<summary><b>How it decides on a move</b></summary>
<br>

1. Komodo rates every legal move.
2. Each move that offers a piece goes to the referee: the review engine of Chess.com itself, which is part of its Torch engine and also runs offline. If the referee calls one brilliant, the hunter plays it.
3. If not, it thinks two turns ahead. It takes the moves it can afford, asks Maia what a person with your rating would reply, tries its own best next moves there, and asks Maia again. Stockfish takes a quick look at every position this leads to, several hundred of them, and sees where a sound sacrifice is waiting. The referee checks the ones it could reach next turn.
4. A small neural network, the radar, guesses how likely a brilliant is in the turns after that.
5. It plays the best trade between that hope and its chances to win. A big lead counts for little while the game is young, because Chess.com gives no brilliants in games that are already won.

This takes about 4 seconds. It also thinks ahead while you think, so it often answers at once. For all this it starts 13 small programs, which need about 2.5 GB of memory and give way to whatever else you do.

How it was built and tested is in [the report](reports/Komodo%20bot%20hunting%20brilliant%20moves.md).

</details>

**Don't use it on Chess.com or any other site.** That is cheating, and gets accounts closed.

<h3>Install &nbsp; <sub>導入</sub></h3>

1. Download **`Sacrify.msi`** from the [latest release](https://github.com/purevices/sacrify/releases/latest). It is about 114 MB.
2. Open it and follow the steps. It needs no administrator rights, and puts Sacrify on your desktop and in the Start menu.
3. For the bots, pick one on the left and click **Get the bots**. That is one more download of 115 MB. Stockfish 19 is there from the start.

Windows may warn you first, because the installer is not signed. Click **More info**, then **Run anyway**.

**To update,** open the installer of the new version. It replaces the old one and keeps your game, your scores and the bots.

**Rather not install?** Download `Sacrify.zip` instead, unzip it and open `Sacrify.exe`. Keep the other files next to it.

Works on 64-bit Windows 10 and 11.

<h3>Shortcuts &nbsp; <sub>操作</sub></h3>

| Keys | Action |
|:---|:---|
| <kbd>←</kbd> <kbd>→</kbd> | One move back, one move on |
| <kbd>↑</kbd> <kbd>↓</kbd> | To the start, to the end |
| <kbd>R</kbd> | Replay the game |
| <kbd>F</kbd> | Turn the board |
| <kbd>Esc</kbd> | Close a list, or put a piece down |

Drag a piece, or click it and then its square. The mouse wheel over the moves steps through the game.

<h3>Help &nbsp; <sub>困ったとき</sub></h3>

<details>
<summary><b>A bot stopped working</b></summary>
<br>

Close Sacrify, delete the `bots` folder next to `Sacrify.exe`, and get the bots again. The installer puts Sacrify in `%LocalAppData%\Programs\Sacrify`.

</details>

<details>
<summary><b>Where is my game?</b></summary>
<br>

It is saved after every move in `%AppData%\Sacrify`, and comes back paused. **Copy game** copies it as PGN, which every chess site can read.

</details>

<details>
<summary><b>What goes over the internet?</b></summary>
<br>

Only the download of the bots, when you click for it. The downloaded bots can read nothing but their own folder, and have no access to the network.

</details>

<h3>Build from source &nbsp; <sub>開発</sub></h3>

You need [Blood](https://blood-lang.org) 0.0.28, Visual Studio with the C++ tools, and the [.NET 10 SDK](https://dotnet.microsoft.com/download/dotnet/10.0).

```powershell
git clone https://github.com/purevices/sacrify.git
cd sacrify
powershell -ExecutionPolicy Bypass -File installer\build.ps1
```

The script downloads Stockfish and Node.js, builds the app, runs the tests, and makes the installer and the zip in `release`. After that, `dist` holds an app that is ready to run. While working on it, this is enough:

```powershell
blood build arena.app.main --release -o dist/Sacrify.exe
blood build arena.hunter.main --release -o dist/hunter.exe
blood test
```

<details>
<summary><b>Drawing the pictures yourself</b></summary>
<br>

`node assets/make.js` draws the icon, the pictures in the installer and the banner on this page, with the Edge that comes with Windows. `node assets/replay.js` films the test game above, and needs ffmpeg too.

</details>

<h3>Credits &nbsp; <sub>謝辞</sub></h3>

- **Pieces:** [Colin M.L. Burnett](https://commons.wikimedia.org/wiki/Category:SVG_chess_pieces), CC BY-SA 3.0
- **Stockfish:** the [Stockfish developers](https://stockfishchess.org/), GPL v3
- **Komodo and Torch:** [Chess.com](https://www.chess.com/), which owns them
- **Maia 3:** the [CSSLab](https://github.com/CSSLab/maia3) at the University of Toronto, AGPL v3
- **Lozza:** [Colin Jenkins](https://github.com/op12no2/lozza)
- **Wukong:** [Maksim Korzh](https://github.com/maksimKorzh/wukongJS)
- **Games the hunter learned from:** the [Lichess open database](https://database.lichess.org/), CC0
- **Fonts:** [Inter](https://github.com/rsms/inter) and [Geist Mono](https://github.com/vercel/geist-font), SIL Open Font License 1.1

All bots but Stockfish 19 are downloaded from [ChessHv3](https://github.com/Red-Eric/ChessHv3), which has no licence. So they are not in this repository or its releases. Full details are in [THIRD-PARTY.md](THIRD-PARTY.md). Sacrify is not affiliated with Chess.com.
