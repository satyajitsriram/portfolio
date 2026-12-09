---
name: Jobzy
tagline: Kanban tracker for job applications
meta: Side project · Mar 2025 · Live on Vercel
summary: A production-ready React and TypeScript Kanban board for tracking job applications from first save to offer.
order: 2
stack: [React, TypeScript, Zustand, Tailwind CSS, Radix UI, dnd-kit, Vite, Vercel]
image:
  src: /screenshots/jobzy-desktop-board.png
  alt: Jobzy job board with columns for Job List, Waiting for Referral, Applied, Online Assessment and Interview
  width: 1440
  height: 900
live:
  href: https://jobzyy.vercel.app
  label: jobzyy.vercel.app
---

## Problem

A job search spreads across dozens of applications at different stages: waiting on a referral, applied, online assessment, interview. Keeping that in a spreadsheet makes it hard to see what needs a follow-up.

## What I built

- A Kanban board with a column per stage and drag-and-drop between them, built with dnd-kit.
- Persistent CRUD for jobs, with state managed in Zustand so the board survives a reload.
- Tags for urgent, remote, dream job, follow-up and referred roles, plus search and sorting.
- A dashboard, a guide, settings with theming, and CSV export of the whole board.
