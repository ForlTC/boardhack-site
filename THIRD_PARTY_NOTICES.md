# Third-party notices

BoardHack itself is distributed under GPL-3.0; see the
[Android application repository](https://github.com/ForlTC/boardhack) for its
full licence text. The components below keep their own licences.

## Engines and libraries used by the Android app

- **Stockfish** — GPL-3.0 chess engine. Upstream: <https://github.com/official-stockfish/Stockfish>.
- **py-draughts** — GPL-3.0 draughts engine, vendored in the Android app under
  `app/src/main/python/draughts`, including its licence text.
- **chesslib** — Apache-2.0 chess rules, FEN and PGN handling.
  Upstream: <https://github.com/bhlangonijr/chesslib>.

## Assets used by the Android app

- **Chess pieces** — JohnPablok's improved Cburnett set, derived from Colin
  M. L. Burnett's Cburnett set. Licence: CC BY-SA 3.0. Changes made for
  BoardHack: black pieces received a dark fill for readability, and the SVG
  artwork was converted to Android VectorDrawable.
- **Unicode chess symbols** — DejaVu Sans subset, under the Bitstream Vera
  Fonts Copyright and the DejaVu changes in the public domain.

## Website JavaScript

- **qrcodejs** — MIT-licensed QR code generator (David Hu), vendored under
  `assets/js/vendor/qrcode.min.js`; licence text in
  `assets/js/vendor/qrcodejs-LICENSE.txt`.

## Website fonts

- **Inter** and **Manrope** — SIL Open Font License 1.1. Font files in this
  repository are self-hosted subsets (latin and cyrillic).
