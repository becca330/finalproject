# OVO Replay — A Year on Vinyl

An original one-page photo-and-music diary by Xiaoya Deng for NYU Web Design. Each of four seasonal records has two sides, pairing personal photographs with tracks drawn mainly from the Apple Music playlist ovo-10. The photos are grouped by mood rather than by confirmed shooting dates.

## Getting Started

Unzip the project and open `index.html`. No build step, account, or installation is needed to view the site. Select **Preview track**, then press play in the Apple Music panel. Preview availability may depend on the track, region, and browser; the original track link remains available.

### Features

- Four seasons with distinct palettes and eight selectable sides.
- A CSS turntable and vinyl disc, with a clickable album sleeve.
- One on-demand Apple Music preview player that unloads when closed or when the track changes. The disc spins while the panel is open, except with reduced motion enabled.
- Eight original photos, eight credited album covers, and eight sourced lyric excerpts with translations.
- Shareable track links, for example `index.html#winter-b`.
- Responsive layout, keyboard focus styling, screen-reader track announcements, and reduced-motion support.

## Project structure

- `index.html`: page and default track.
- `css/style.css`: editorial layout, seasonal colors, type, and turntable illustration.
- `js/replay.js`: track data and seasonal navigation.
- `images/`: supplied photographs and Apple Music catalog artwork.
- `PROMPT_LOG.md` and `FEATURES.md`: process and feature checklist.

## Sources and credits

The track list draws on the [ovo-10 Apple Music playlist](https://music.apple.com/cn/playlist/ovo-10/pl.u-BNA6Ya6s1p4r9yW) and includes two additional picks: Karencici's “愛你但說不出口” and Spitz's “猫になりたい.” Artwork, track links, and the embedded preview player are from Apple Music; no audio files are bundled. Lyric excerpt sources are linked in the player. All artwork and lyrics belong to their respective rights holders. Codex assisted with design, development, and translations.

## Publishing

The intended i6 folder is `finalproject`. Review the photos for public sharing first, then upload the uncompressed folder to `/web/xd2265/` through FileZilla. After upload, verify the public page and submit the working i6 link alongside the ZIP. GitHub is optional.
