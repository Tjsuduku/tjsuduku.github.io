---
title: Reply assistant with human review
banner: /works/reply-assistant/banner.jpg
year: 2026
role: Designed, built and tested it
tags: [Marketing automation, Claude Code, Workflow design, Human review, Quality testing]
---

Instagram and Facebook comments and messages were answered by hand, often hours late. I designed and built an assistant that sorts every new message, drafts a reply from approved facts only, and hands anything sensitive to a person.

<div class="case-stats"><div><b>15 min</b><span>check for new messages</span></div><div><b>Website facts</b><span>the only source for replies</span></div><div><b>Reviewed</b><span>by a person before launch</span></div></div>

## The brief

Answer customers faster without ever letting an automated reply say something wrong, rude or off-brand.

## The approach

The question was never whether a machine could reply. It was which replies it should be allowed to write. I started with the limits, approved facts, human review and automatic stops, and built the speed inside them.

## What I did

- Mapped every message type with the team: praise, store and product questions, colour questions, complaints, prices, jobs, spam
- Built the sorting rules and reply templates with Claude Code; replies only use facts copied from the company's public website
- Complaints, prices, discounts and detailed questions go to a person and the customer's nearest store; urgent ones trigger an email alert to the manager
- Added an admin inbox where every message, its category and its draft reply can be checked, edited or switched off
- Built in safety limits: replies per run and per day, one reply per person per thread, and an automatic stop after repeated errors

## How I checked it

It ran in review-only mode first: it drafted replies but posted nothing, and I read the drafts in the admin inbox. Every mistake went into a test set of real messages before the rule was changed, so the same mistake cannot come back.

## What it got wrong, and how I caught it

Early rules read "Great job!" as a job enquiry and "Thanks Sue" as a legal threat. Both showed up while reviewing drafts in review-only mode. Each message became a test case, then the rule was fixed.

## Result

Routine messages get a consistent, accurate draft within minutes, and a person stays in the loop for anything sensitive. A daily email digest shows the team what came in and what was handled.

## Skills and tools

Marketing automation · AI workflow design · Claude Code · Prompt and rule design · Human-in-the-loop review · Customer service operations · Quality assurance testing · Risk and brand safety · Process mapping
