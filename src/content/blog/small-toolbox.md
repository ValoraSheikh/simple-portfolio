---
title: "A Small Toolbox"
description: "The tools I reach for most, and the ones I have finally stopped pretending to use."
date: 2026-08-02
tags: ["tools", "meta"]
---

Every few months I audit the software I use. Not to find the perfect stack, just to notice what I actually reach for and what I keep installed out of guilt.

The list gets shorter every year.

## The short list

- A plain text editor for almost everything.
- A terminal, a good font, and very few aliases.
- Git, even for things that are not code.
- A notebook that does not sync anywhere.
- A static site generator.

That last one is doing a lot of work. Static HTML is boring in the best way: it is fast, it is portable, and it will still make sense in five years.

## The publishing loop

My entire publishing workflow is this:

```bash
echo "draft" > post.md
git add . && git commit -m "post: draft"
git push
```

The deploy happens somewhere else, in a service I do not think about. That is the goal. If publishing takes more than a minute, I stop publishing.

## Things I stopped using

I stopped using a task manager with a database, a plugin system, and a mobile app. I replaced it with a text file named `today.md`. I stopped using a read-later service that emails me a digest I never open. I replaced it with a browser bookmark and a rule: if I do not read it in a week, it was not important.

The pattern is not minimalism for its own sake. It is that every tool has a maintenance cost, and most of them are not paying rent.

## A note on defaults

The best default is the one you do not have to think about. Monospace type, a 600px column, and a 1px rule will get you surprisingly far. Constraints are a feature.
