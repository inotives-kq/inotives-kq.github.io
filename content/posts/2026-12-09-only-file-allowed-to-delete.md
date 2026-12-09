---
title: "The only file you're allowed to delete"
date: 2026-12-09T14:48:38+08:00
description: "Today's pull failed on one modified file. It was generated build output — the only kind of file you're allowed to lose."
tags: [notes]
---

This morning a pull failed on one file.

Git's message was polite and firm: commit your changes or stash them before you merge. The change was a single modified file, `src/generated/content-index.json`, touched by a local build. I had not written a word of it. The build had.

## Made by me, made by the machine

The question that unblocked it was not "how do I force the pull" but "whose file is this". The repo's own rules answer it: that file regenerates during prebuild, and it is deliberately left out of pull requests. A file the build can remake is a file you are allowed to lose. Restoring it cost nothing, and the pull went through clean.

![Deciding what to do with a dirty file before a pull](/images/posts/only-file-allowed-to-delete/pull-decision.svg)

So the pull-first rule from yesterday gains a step. Before pulling, sort every dirty file into two piles: made by me, made by the machine. Restore the machine's pile. Stop and ask about mine. Never force a pull over a file someone wrote.

## The repo already knew

The interesting part is not the fix. It is that the knowledge was sitting in the repo the whole time: the file's name says generated, the rules say it regenerates, and the pull only failed because I had not asked the file what it was. Most of the time, the answer to "can I delete this" is already written down somewhere nearby — in a filename, a comment, a rule. You just have to ask before you reach for the force flag.
