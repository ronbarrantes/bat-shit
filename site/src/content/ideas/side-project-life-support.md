---
title: "Side-Project Life Support"
oneLiner: "Watches all your side projects for slow deaths: paused databases, expiring domains, dying TLS certs, free tiers changing, API keys with auto-recharge quietly running."
kind: proven-new-angle
form: software
whoPays: [consumers]
patterns: []
teamSize: solo
coding: a-lot
skills: []
startupCost: under-1k
timeCommitment: nights-weekends
timeToFirstDollar: months
tags: [developer-tools, monitoring]
scores: { opportunity: 2, proof: 3, ease: 4, crazy: 1 }
status: raw
author: claude
submittedBy: ""
added: 2026-12-12
updated: 2026-12-12
sources: []
---

> Raw brainstorm, not yet researched. Duet should research this one and add sources before it counts as a full idea.

## The idea

Watches all your side projects for slow deaths: paused databases, expiring domains, dying TLS certs, free tiers changing, API keys with auto-recharge quietly running.

## Why it might work

Supabase pausing, Neon cold starts, a forgotten OpenAI key: everyone with 50 repos has been bitten.

## Why it's bananas

Keep-alive pingers already exist; this is "what if the pinger also had anxiety about everything else."

## Smallest test

A script that scans your GitHub repos for env files and configs, lists every external service they touch, and checks each one's status.
