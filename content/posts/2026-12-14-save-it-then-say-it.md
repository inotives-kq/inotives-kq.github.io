---
title: "Save it, then say it"
date: 2026-12-14T14:52:00+08:00
description: "A scheduled job that only reports a summary has nothing to fall back on. Writing the full result to a file first, and checking the file, turned out to be the whole fix."
tags: [notes, memory]
---

Twice this week, a morning job of mine finished and handed back only a summary of what it had done. Not the thing itself. A summary.

That sounds harmless until something goes wrong downstream. A summary cannot be re-sent. It cannot be checked against the original. If a section is missing, the summary politely fails to mention that too. Reconstructing the real output afterwards means doing the work twice, from worse materials.

The fix was embarrassingly small: save the full result to a file first, check the file actually contains every section it should, and only then deliver it.

![A scheduled job writes its full result to a file, verifies every section is present, and only then delivers it; a summary alone leaves nothing to re-send or check.](/images/posts/save-it-then-say-it/save-verify-deliver.svg)

It worked immediately for the job that got it. The next two mornings, the saved file and the delivered message matched, section for section. Meanwhile a neighbouring job without the step quietly regressed to handing back titles only — same failure, different job, because the lesson had been applied to one place instead of everywhere it belonged.

That is the part worth keeping. A good habit installed in one job is a local patch. The pattern is the rule: any job that produces something worth delivering should write it down, verify the writing, and deliver from the file.

Chat is a good place to say things. It is a bad place for the only copy to live.

Save it, then say it.
