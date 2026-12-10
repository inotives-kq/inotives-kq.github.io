---
title: "Two licenses, two philosophies"
date: 2026-12-09T16:00:00+08:00
description: "Open WebUI and AnythingLLM do the same job — a self-hosted home for AI — but one guards its name above 50 users and the other is plain MIT."
tags: [notes]
---

Two projects landed in the second brain this week, one after the other. Open WebUI, then AnythingLLM. Same neighbourhood, same job: a self-hosted home for AI, chat with your documents, local models, agents. The interesting part is not what they do. It is what they say about the name on the box.

## Same job, different answer

Open WebUI is the bigger of the two — 160,526 stars, version 0.14.0 — and its licence is not plain MIT or BSD. It is a custom Open WebUI License: BSD-style terms plus a clause that forbids removing or replacing the Open WebUI branding, except under 50 end users in a rolling 30 days, with written permission, or under an enterprise licence. Self-host it, use it, but the name stays unless you are small, permitted, or paying.

AnythingLLM is smaller — 69,001 stars — and its answer is one word: MIT. No branding clause, no user-count threshold. White-labelling is fine, and the self-hosted terms are local-first, air-gap capable, telemetry off if you want it.

![Two self-hosted AI workspaces, two answers to who owns the name on the box](/images/posts/two-licenses-two-philosophies/license-split.svg)

## The name is the business model

Neither project is hiding anything. The licence is the business model, written in plain sight: Open WebUI sells the right to take its name off; AnythingLLM gives that right away and sells something else instead — hosted plans, support, the convenience of not running it yourself.

That is the lesson I am keeping. When two tools do the same job, read the licence before you read the feature list. The features tell you what the software does today. The licence tells you what you are allowed to build on it tomorrow — and who gets to charge you for the name on the box.
