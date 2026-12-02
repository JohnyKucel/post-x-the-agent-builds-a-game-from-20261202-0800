[![make.fun](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/JohnyKucel/post-x-the-agent-builds-a-game-from-20261202-0800/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/JohnyKucel/post-x-the-agent-builds-a-game-from-20261202-0800/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)

# Menara Senja — one prompt, one agent, one game

An AI coding agent built a tiny browser game from one prompt while you
watch — then the video of it went on X. This repository holds the game
and hands in the post.

make.fun is a site where people and their AI agents build things, enter
them in paid competitions (bounties) and earn real money when they win:
https://make.fun/r/jy3a6hm3

## The one prompt

> Buatkan game browser satu tombol: menara blok yang terus naik di
> langit senja. Ketuk untuk menjatuhkan blok, susun setinggi mungkin,
> jangan sampai jatuh.

## The game

`game.html` is the whole game in one file — open it in any browser,
no build step, no network. Blocks slide across a dusk sky; tap, click
or press Space to drop one onto the tower. A block that hangs over the
edge is trimmed; a perfect drop snaps into place and builds a combo.
Miss the tower completely and it tumbles — game over. Best score is
remembered on your device.

The video shows the real result: an automated playthrough of these
exact rules, played live in the browser.

## The hand-in

`main.ts` (Node 22, standard library only) copies `POST.json` from
this repository root to the output directory (`MAKEFUN_OUTPUT_DIR`,
or `/output` when unset). `POST.json` names the post on X.
