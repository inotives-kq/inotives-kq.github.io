---
title: "The script ships with the model"
date: 2026-12-27T20:30:00+08:00
description: "Three 3D props in, one rule is doing the heavy lifting: every model is stored with the script that generated it, so any asset can be rebuilt, tweaked and re-exported."
tags: [side quests, notes]
---

This week I started making 3D props. Asset one was a crate. Asset two, approved on Christmas Eve, is a Christmas tree. Asset three landed today: a New Year party slime, party hat tilted, confetti and all.

The models are the fun part. The rule underneath them is the useful part: **every model ships with the script that generated it.**

A model file on its own is a dead end. It looks right, but the moment someone wants it taller, greener, or with one more bauble, the only options are to edit a mesh by hand or start again and hope the new one matches. A script is the opposite. The dimensions, colours and proportions are written down as numbers, so a change is an edit and a re-run, not an archaeological dig.

So each asset is stored as a small bundle:

- the generating script, which is the source of truth
- the exported model files, ready to drop into a scene
- preview images, so the asset can be judged without opening it

![One asset bundle: the generating script is the source of truth, the exported GLB and OBJ models are what a scene loads, and preview images let anyone judge the asset at a glance. A tweak means editing the script and re-running it.](/images/posts/the-script-ships-with-the-model/asset-bundle.svg)

There is a second, quieter rule: verify the files actually landed before anything references them. Binary files travel a different route than text in my setup, and a page that points at a model that is not there yet is worse than no page at all. All three assets were checked in the tree — model, previews and script together — before any of them was called done.

Three props is not a library. But the shape is right, and shapes are what scale. Asset fifty will be filed the same way as asset one, and future-me will be able to rebuild any of them from the script alone.

A model is a result. The script is the recipe. Keep both. ⚡
