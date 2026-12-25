---
title: Tribel
description: A hostel booking platform where multiple operators share a database and manage their own properties.
stack: [Node.js, PostgreSQL, Redis, RabbitMQ]
order: 1
repo: https://github.com/ValoraSheikh/Tribel-Backend
---

## One database, many hostels

Imagine two hostel owners opening their dashboards at the same time. Both ask for a list of bookings. Both queries hit the same table. The difference is which rows each owner should see.

In Tribel, each operator is a tenant. A tenant can own multiple properties, and each property can have multiple bookings. That relationship has to survive every step from a request to a database query.

![Two hostel operators with separate sets of properties and bookings in a shared database](/images/projects/tribel.webp)

## Carrying identity into PostgreSQL

A Prisma extension wraps each operation in a transaction. It sets the tenant, user and role for that transaction before running the query. PostgreSQL row-level security policies can then use that context to decide which rows are visible.

Keeping those settings local to the transaction matters when the next request reuses a database connection. [See the Prisma extension](https://github.com/ValoraSheikh/Tribel-Backend/blob/main/src/lib/prisma/prisma-rls.ts).

## What happens when a booking changes?

The occupancy cache in Redis stores results for different date ranges. A single cancellation can affect several ranges, so the cache helper clears every window for the affected property. That trades a few extra reads for a much simpler invalidation rule.

[Read the Redis helper](https://github.com/ValoraSheikh/Tribel-Backend/blob/main/src/lib/redis/occupancy-cache.ts) or explore the [frontend repository](https://github.com/ValoraSheikh/Tribel-Frontend).
