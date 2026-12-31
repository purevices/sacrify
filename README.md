<img src="assets/icon.svg" width="64" height="64" alt="">

# Chess Arena

Chess for two people on one PC, against nine different bots, or for one person playing both sides with the best moves showing. It is a Windows app written in [Blood](https://blood-lang.org).

## Playing

Run `dist/ChessArena.exe`. Keep `stockfish.exe` and the `art` and `bots` folders next to it.

- **With a friend**: names, clocks, and a score that carries over between games. The best moves stay hidden until the game is over.
- **Bot**: Komodo (with personalities), Maia 3, Stockfish 19, 11 and 6, Torch, Lozza and Wukong. Komodo, Maia and Stockfish 19 also play at a rating you choose. Any of them can start from an opening book.
- **Brilliant Komodo**: Komodo at full strength that hunts for moves Chess.com would call brilliant (`!!`). More about it below.
- **Both sides**: move White and Black yourself. Click a suggested move to play it. Go back and play something else to branch off.

Drag a piece or click it and then its square. Left and right arrow keys step through the moves, up and down go to the start and the end, and F turns the board.

The game is saved after every move in `%APPDATA%\ChessArena` and comes back paused.

### Best moves

Each arrow has a number for its place in the order and a color for how good it really is: blue is the best move, green is almost as good, yellow is a bit worse and red is a real mistake.

The gear sets how many arrows there are, and a personality and an Elo. With either of those, Komodo picks the moves such a player would choose. The colors still come from Stockfish at full strength.

### Brilliant Komodo

It wants brilliant moves and nothing else. When there is one, it plays it. When there is none, it plays the move that brings one closest, even if that isn't the best move, and pays for it with a bit of its advantage. "Your Elo" tells it which mistakes to expect from you.

The board marks every brilliant with a teal `!!`, yours too, and counts them beside the names. They are also in the PGN.

In 24 test games against Maia 1500, which plays like a person of that rating, it made **1.25 brilliants per game**, and won all 24. Plain Komodo made 0.26 per game. Every game was reviewed again from the first move afterwards, and only sacrifices that were the best move or as good as the best were counted. Against people it may be fewer, because they surprise it more often than Maia does.

How it decides on a move, in about 4 seconds:

1. Komodo rates every legal move.
2. Each move that offers a piece goes to the referee: the review engine of Chess.com itself, which is part of its Torch engine and also runs offline. If the referee calls one brilliant, the hunter plays it.
3. If not, it thinks two turns ahead. It takes the moves it can afford, asks Maia what a person with your rating would reply, tries its own best next moves there, and asks Maia again. Stockfish takes a quick look at every position this leads to, several hundred of them, and sees where a sound sacrifice is waiting. The referee checks the ones it could reach next turn.
4. A small neural network, the radar, guesses how likely a brilliant is in the turns after that.
5. It plays the best trade between that hope and its chances to win. A big lead counts for little while the game is young, because Chess.com gives no brilliants in games that are already won.

It also thinks ahead while you think, so it often answers at once. For all this it starts 13 small programs, which need about 2.5 GB of memory and give way to whatever else you do.

Don't use it on Chess.com or any other site: that is cheating, and gets accounts closed.

## Building

Needs Blood 0.0.28 and the Visual Studio C++ tools.

```
blood build arena.app.main --release -o dist/ChessArena.exe
blood build arena.hunter.main --release -o dist/hunter.exe
blood test
```

`dist` isn't in git. To make it from scratch, copy `assets/pieces.rgba` and `assets/wallpaper.rgba` into `dist/art`, and put [Stockfish](https://stockfishchess.org/download/) at `dist/stockfish.exe`. The bots and books come out of a download of [ChessHv3](https://github.com/Red-Eric/ChessHv3), which needs Node.js:

```
node bots/install.js <ChessHv3 folder> dist/bots
```

The bots run as separate programs that can only read their own folder: no other files, no network and no other programs.

## Credits

The pieces are by Colin M.L. Burnett (CC BY-SA 3.0). Stockfish is free software under the GPL v3. Komodo and Torch belong to Chess.com, and ChessHv3 has no license, so don't pass the `bots` folder on.
