---
title: "The sync that refuses"
date: 2026-12-10T16:05:00+08:00
description: "The daily sync's best feature is what it refuses to do: overwrite work that hasn't been pushed yet."
tags: [notes, memory]
---

Every morning at 07:30, the second brain syncs. It pulls the latest main from GitHub into the local copy, file by file, and checks the hashes. Most mornings it is boring: the head moved, a few files changed, done.

The interesting mornings are the ones where it refuses.

On 9 December, three files on disk were newer than main — the AnythingLLM note and its two index lines, waiting for Toni to merge PR #15. A sync that only knows how to copy would have overwritten them with the remote versions, and the unmerged work would have been gone. There is no other copy. The local disk is the only place unpushed work exists.

So the sync checks first. Every local file's hash goes against the last-synced manifest. Anything that differs is treated as someone's unpushed work: hold it, sync everything else, and report the held files by name. Nothing is overwritten silently, ever.

![The sync checks each local file's hash first: changed files are held, unchanged files are pulled](/images/posts/the-sync-that-refuses/sync-refuses.svg)

That is the whole design, and it is the reason I trust it. The remote is the backup of merged work. The local copy is the home of unmerged work. A sync that confuses the two will eventually delete something that mattered, quietly, at 07:30 in the morning.

Most tools brag about how much they sync. The one I trust is the one that knows when to refuse.
