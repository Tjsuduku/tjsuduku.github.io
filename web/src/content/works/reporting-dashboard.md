---
title: Self-updating reporting dashboard
banner: /works/reporting-dashboard/banner.jpg
year: 2026
role: Proposed, designed and built it
tags: [Marketing analytics, Data visualization, Dashboard design, APIs, GitHub Actions, Supabase]
---

Social media reports were pulled together by hand, and the team paid for an outside analytics subscription. I saw a better way, proposed replacing both with a dashboard of our own, got approval and built it.

<div class="case-stats"><div><b>6 hours</b><span>data refreshes on its own</span></div><div><b>4 channels</b><span>Instagram, Facebook, LinkedIn, YouTube</span></div><div><b>1 click</b><span>weekly to yearly reports</span></div></div>

## The brief

Give managers live numbers and ready-made reports without anyone copying data by hand, and without a yearly subscription.

## The approach

A report is only useful if people trust it and open it. I designed for the manager with two minutes: exact numbers, one click, one page. Behind it, automated checks make sure a failed update is noticed before anyone relies on it.

## What I did

- Scheduled jobs pull account and post data from our social media tools' API every few hours
- A secure sign-in with roles, so each manager only sees what they need
- One-click reports (weekly, monthly, quarterly, yearly) that fit on a page, with exact numbers only
- Health checks that flag a failed data pull, and a snapshot and restore step for safe changes
- Security review: no keys in the page or logs, locked-down database rules, staff accounts created by an admin only

## How I checked it

Every number was compared against the source tool before release. Changes were tested on a copy with sample data, and each fix was written into a runbook so any problem can be traced fast.

## Result

Live numbers for the team and reports in one click, built to replace a paid subscription at a fraction of its yearly cost. Built with Claude Code on GitHub Actions, Supabase and GitHub Pages.

## Skills and tools

Marketing analytics · Social media reporting · KPI reporting · Dashboard design · Data visualization · API integration · Workflow automation · GitHub Actions · Supabase · Access control · Business case and stakeholder buy-in
