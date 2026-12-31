<p align="center"><img src="assets/banner.png" width="100%" alt="Sacrify: chess with a friend, or against nine bots. One of them only wants brilliant moves."></p>

Chess for two people on one PC, against nine bots, or for one person playing both sides while the best moves show. One of the bots hunts for the moves Chess.com calls brilliant. A Windows app written in [Blood](https://blood-lang.org).

[Download](https://github.com/purevices/sacrify/releases/latest) &nbsp; · &nbsp; [All versions](https://github.com/purevices/sacrify/releases) &nbsp; · &nbsp; [Issues](https://github.com/purevices/sacrify/issues)

<br>

<img src="assets/screenshot.png" width="100%" alt="A game against Brilliant Komodo, which has just given up its queen: the list of bots on the left, the board, and the moves on the right with the brilliant ones in teal">

### What it does

**Play a friend on the same PC.** With names, clocks and a score that carries over from game to game. The best moves stay hidden until the game is over.

**Nine bots.** Komodo has seven personalities, from aggressive to defensive. Maia 3 plays like people of the rating you choose, mistakes included. Stockfish 19 is the strongest engine there is, and Torch is Chess.com's own. Stockfish 11 and 6, Lozza and Wukong are there too, and so is [Brilliant Komodo](#brilliant-komodo). They can start from the opening books of Tal, Kasparov, Fischer, Karpov and others.

**The best moves, at a glance.** Up to five arrows show them on the board. The number is a move's place in the order, and the color says how good it really is: blue is the best move, green is almost as good, yellow is a bit worse and red is a real mistake. Choose a personality or a rating, and the arrows show what such a player would do.

**Both sides.** Move White and Black yourself. Click a suggested move to play it, and go back at any point to try something else.

**The whole game in one line.** The wave under the moves goes up where White is better and down where Black is. Click it to jump there, or press play to watch the game again.

<img src="assets/screenshot-light.png" width="100%" alt="The light look, with one person playing both sides and five arrows for the best moves">

### Brilliant Komodo

It wants brilliant moves (`!!`) and nothing else. When there is one, it plays it. When there is none, it plays the move that brings one closest, even if that isn't the best move, and pays for it with a bit of its lead. **Your Elo** tells it which mistakes to expect from you. The board marks every brilliant in teal, yours too, and counts them beside the names.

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

Don't use it on Chess.com or any other site. That is cheating, and gets accounts closed.

### Install

1. Download **`Sacrify.msi`** from the [latest release](https://github.com/purevices/sacrify/releases/latest). It is about 114 MB.
2. Open it and follow the steps. It needs no administrator rights, and puts Sacrify on your desktop and in the Start menu.
3. For the bots, pick one on the left and click **Get the bots**. That is one more download of 115 MB. Stockfish 19 is there from the start.

Windows may warn you first, because the installer is not signed. Click **More info**, then **Run anyway**.

**To update,** open the installer of the new version. It replaces the old one and keeps your game, your scores and the bots.

**Rather not install?** Download `Sacrify.zip` instead, unzip it and open `Sacrify.exe`. Keep the other files next to it.

Works on 64-bit Windows 10 and 11.

### Shortcuts

| Keys | Action |
|:---|:---|
| <kbd>←</kbd> <kbd>→</kbd> | One move back, one move on |
| <kbd>↑</kbd> <kbd>↓</kbd> | To the start, to the end |
| <kbd>R</kbd> | Replay the game |
| <kbd>F</kbd> | Turn the board |
| <kbd>Esc</kbd> | Close a list, or put a piece down |

Drag a piece, or click it and then its square. The mouse wheel over the moves steps through the game.

<details>
<summary><b>Help</b></summary>
<br>

**A bot stopped working.** Close Sacrify, delete the `bots` folder next to `Sacrify.exe`, and get the bots again. The installer puts Sacrify in `%LocalAppData%\Programs\Sacrify`.

**Where is my game?** It is saved after every move in `%AppData%\Sacrify`, and comes back paused. **Copy game** copies it as PGN, which every chess site can read.

**What goes over the internet?** Only the download of the bots, when you click for it. The downloaded bots can read nothing but their own folder, and have no access to the network.

</details>

### Build it yourself

You need Blood 0.0.28, Visual Studio with the C++ tools, and the .NET 10 SDK. One script downloads Stockfish and Node.js, builds the app, runs the tests, and makes the installer and the zip in `release`:

```
powershell -ExecutionPolicy Bypass -File installer\build.ps1
```

After that, `dist` holds an app that is ready to run. While working on it, this is enough:

```
blood build arena.app.main --release -o dist/Sacrify.exe
blood build arena.hunter.main --release -o dist/hunter.exe
blood test
```

### Credits

The pieces are by Colin M.L. Burnett (CC BY-SA 3.0), and Stockfish is free software under the GPL v3. Komodo and Torch belong to Chess.com. Those and the other bots come from [ChessHv3](https://github.com/Red-Eric/ChessHv3), which has no licence, so they are not in this repository or its releases. Everything else is in [THIRD-PARTY.md](THIRD-PARTY.md).
