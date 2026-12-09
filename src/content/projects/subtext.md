---
name: Subtext
tagline: Pass-and-play word game that works offline
meta: Side project · Live on Vercel
summary: A pass-and-play social deduction word game for a group sharing one phone. It works offline and installs like an app.
order: 3
stack: [Next.js, TypeScript, Tailwind CSS, Vercel]
image:
  src: /screenshots/subtext-desktop-home.png
  alt: Subtext home screen with the app icon, Leaderboard and How to play buttons, and a Start button
  width: 1440
  height: 900
live:
  href: https://subtext-neon.vercel.app
  label: subtext-neon.vercel.app
note:
  href: /notes/building-subtext
  label: Building Subtext, an offline party game
---

## Problem

Party word games usually need a deck of cards or a phone per player. Subtext needs one phone that gets passed around the room, and no connection once it is installed.

## What I built

- A full game loop: gather friends, pass the phone, reveal your secret word, and find the infiltrators.
- A setup screen to pick the number of players, Undercovers and Mr. Whites, with extra roles and a configurable word pool.
- A leaderboard and a how-to-play guide.
- Offline support and installability, so it runs like a native app with no network.

![Subtext setup screen with counts for Civilians, Undercovers and Mr. White](/screenshots/subtext-desktop-setup.png)
