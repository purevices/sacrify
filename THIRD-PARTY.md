# Third-party material

## In the download

**[Stockfish 19](https://stockfishchess.org/)** by the Stockfish developers, who are listed in `licenses/stockfish-AUTHORS.txt`. `stockfish.exe` is their own build for Windows, unchanged. It is free software under the [GNU General Public License v3](https://www.gnu.org/licenses/gpl-3.0.html), and the full text is in `licenses/stockfish-GPL-3.0.txt`. Its source code is on the page it comes from, and also inside the download there: [Stockfish 19 on GitHub](https://github.com/official-stockfish/Stockfish/releases/tag/sf_19). Sacrify runs it as a separate program.

**[Node.js 26.13.0](https://nodejs.org/)** by the Node.js contributors. `node.exe` is their own build, unchanged, and runs the bots that are written in JavaScript. Its licence, and those of the parts it is made of, are in `licenses/node-LICENSE.txt`.

**The chess pieces** are by [Colin M.L. Burnett](https://commons.wikimedia.org/wiki/Category:SVG_chess_pieces), under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). `art/pieces.rgba` holds them as pixels, under the same licence. The screenshots and the replay in the README show them too. The replay, `assets/replay.webp`, gives them other colors and is under the same licence as well.

**The fonts** are [Inter](https://github.com/rsms/inter), Copyright (c) 2016 The Inter Project Authors, and [Geist Mono](https://github.com/vercel/geist-font), Copyright 2026 The Geist Project Authors, under the SIL Open Font License 1.1: `licenses/Inter-OFL.txt` and `licenses/GeistMono-OFL.txt`.

**`vcruntime140.dll`** is the Visual C++ runtime by Microsoft, which comes with Visual Studio for passing on with programs made with it.

**[Blood](https://blood-lang.org)** is the language Sacrify is written in, and parts of its library are inside the app:

```
MIT License

Copyright (c) 2026 Anomaly

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Not in the download

The other bots and the opening books belong to other people, and the place they come from, [ChessHv3](https://github.com/Red-Eric/ChessHv3), has no licence. So they aren't in this repository or in any release. When you click **Get the bots**, the app downloads them from there to your PC. Please don't pass the `bots` folder on.

- Komodo and Torch belong to [Chess.com](https://www.chess.com/).
- [Maia 3](https://github.com/CSSLab/maia3) (AGPL v3) is by the CSSLab at the University of Toronto, and runs on [ONNX Runtime](https://onnxruntime.ai/) by Microsoft.
- [Lozza](https://github.com/op12no2/lozza) is by Colin Jenkins.
- [Wukong](https://github.com/maksimKorzh/wukongJS) is by Maksim Korzh.
- Stockfish 6 and 11 are by the Stockfish developers, in versions for the browser.

## What the hunter learned from

The numbers in `src/radar_net.blood` and `src/scout.blood` were learned from 1,206 games in the [Lichess open database](https://database.lichess.org/), which is in the public domain under [CC0](https://creativecommons.org/publicdomain/zero/1.0/), and from 1,422 games that Komodo and Maia played against each other for this. None of the games are in the app.
