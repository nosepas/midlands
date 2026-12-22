# Midlands Industrials: an unofficial Brass: Birmingham adaptation for iPad and browser

**[▶ Play it here](https://nosepas.github.io/midlands/)** · free, no account, no ads, works offline

A fan-made digital adaptation of the board game **Brass: Birmingham**, for 2, 3 or 4 players around a single screen. The aim was never to make a computer game. It was to make a faithful digital version of the board game, one that plays very much like sitting around the real table.

I made it to play with my partner in our motorhome, where there is no room for the real box and often no internet.

![The whole table: board, markets, player mats and hand of cards](captures/table.jpg)

## It plays like the real thing

You do by hand what you would do at the table. You pick up a tile from your mat and place it in a town. You carry the beer barrel to the factory you are selling. You choose the card you spend, and you put your money next to your character to pay.

Dragging everything is a deliberate choice. When you move each piece yourself, you see where the coal comes from, what a sale costs and why the turn order changes. Nothing important happens behind a button without you noticing, so everyone at the table can follow what is going on.

## Good to know before you start

- **Everyone plays on the same device**, taking turns. Hands stay face down until the active player reveals them. There is no online multiplayer and no computer opponent.
- **It doesn't teach the game.** The help explains the controls, not the strategy, so you should know the rules or have the rulebook at hand.
- **The artwork is original.** The board, tiles, cards and characters were drawn for this project. No art from the published game is used.

## Features

- Full game for 2, 3 and 4 players: Canal Era and Rail Era, with scoring, tie-breaks and the short introductory game
- Wooden cubes, cardboard tiles, worn coins and beer barrels you drag with your finger, on a 3D table you can move, zoom and tilt
- The game checks the rules for you: valid spaces light up, and it tells you why a move isn't allowed
- Coal, iron and beer are taken according to the rules, and you choose the source whenever the rules let you
- Undo, automatic saving, and copy and paste to keep or move a game
- English, Spanish and Catalan
- Works without internet once installed

## Screenshots

| | |
|---|---|
| ![Close-up of the board with tiles, railways, cubes and barrels](captures/board.jpg) | ![A player mat with stacked industry tiles and coins](captures/mat.jpg) |
| Tiles, railways, wooden cubes and beer barrels | Your own mat, with the tiles you have left |
| ![The table under a warm, dim lamp](captures/garage.jpg) | |
| "Garage light", for playing at night | |

## Install it on an iPad

1. Open <https://nosepas.github.io/midlands/> in Safari while you are online.
2. Tap **Share → Add to Home Screen**.
3. Open the game from its new icon, still online.
4. Tap the gear and wait until it says **"Ready to play offline"**. From then on you don't need a connection.

It also runs in a modern browser on a computer or an Android tablet, though it is designed for the iPad.

To update it, open the game once while online, close it and open it again. Your current game is kept.

## Controls

| Gesture | What it does |
|---|---|
| One finger | Drags tiles, links, barrels, cubes and coins |
| Two fingers | Move and zoom the view |
| Three fingers | Tilt the table |

Drag a tile from your mat to a yellow space, choose the card you spend, and pay. Changed your mind? Drag the piece back to your mat before letting go, or use the undo arrow.

## About Brass: Birmingham

*Brass: Birmingham* was designed by Gavan Brown, Matt Tolman and Martin Wallace, and is published by Roxley Games. This is a non-commercial fan project. It is **not affiliated with, endorsed by or sponsored by** Roxley Games or the designers, and the name is used only to say which game it adapts. If you enjoy it, please buy the original: it's a wonderful game.

## For developers

Plain HTML, CSS and JavaScript, with no build step. Serve the folder with any static web server.

- `joc.js`: rules, 3D scene and interaction
- `idiomes.js`: translations
- `sw.js`: offline cache. Raise the version number whenever a file changes, or installed copies won't update.

3D engine: [three.js](https://threejs.org) (MIT, see `three-LICENSE.txt`). Fonts: Bevan and Zilla Slab (SIL Open Font License), Permanent Marker (Apache License 2.0).
