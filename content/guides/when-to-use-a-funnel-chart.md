---
title: When to Use a Funnel Chart (and How to Build One)
description: A practical guide to sales funnel charts: stages, conversion rates, area-accurate layers, and when a pyramid or bar chart is a better choice.
slug: when-to-use-a-funnel-chart
date: 2026-12-13
tool: pyramid
---

# When to Use a Funnel Chart (and How to Build One)

A funnel chart shows a process that starts wide and narrows at each step. The classic example is a sales funnel: thousands of website visitors, hundreds of sign-ups, dozens of quotes, and a handful of paying customers. Each stage is a layer, and the width of the layer represents how many items (or how much value) made it that far.

This guide explains when a funnel chart is the right choice, how to read it, and how to build one free in the Pyramid & Funnel Editor.

## When a funnel chart is the right choice

Use a funnel chart when you have:

- **A sequential process** with a clear order of stages.
- **Drop-off between stages** — you want to show where people fall out.
- **A single starting population** that gets filtered, not multiple independent categories.

Good examples:
- Sales: visitors → trials → quotes → closed deals.
- Recruiting: applicants → phone screens → interviews → offers → hires.
- Marketing: impressions → clicks → landing-page visits → sign-ups.
- Support: tickets opened → triaged → resolved → closed.

**Don't use a funnel** when your categories aren't ordered (use a bar chart), when you're showing parts of a static whole without flow (use a donut or treemap), or when you have more than about 6–8 stages (the bottom layers get too thin to read).

## How to read a funnel chart

- **Top layer:** the starting number (e.g., all website visitors).
- **Each lower layer:** the subset that reached that stage.
- **Layer width:** proportional to the value at that stage.
- **Conversion rate between stages:** (next stage ÷ current stage) × 100.

If a layer drops sharply, that's your biggest leak — the stage to fix first.

## Build one free (4 steps)

1. Open the [Pyramid & Funnel Editor](https://syedsubhani.in/pyramid.html).
2. Enter each stage name and its value in the grid (for example, "Website Visits, 1000").
3. Turn on **Inverted (Funnel Mode)** so the chart narrows at the top.
4. Choose **Proportional (Area)** sizing so each layer's area matches its share. Adjust "Apex Width (Neck)" if you want a flat top instead of a point.
5. Export SVG or PNG from the top-right menu.

## Worked example: sales funnel

| Stage | Value | Conversion from previous |
|-------|-------|--------------------------|
| Website visits | 10,000 | — |
| Sign-ups | 1,000 | 10% |
| Quotes sent | 300 | 30% |
| Deals closed | 50 | 17% |

Here the sharpest drop is from visits to sign-ups (90% lost), so the landing page or offer is the priority — not the sales close rate.

## Funnel vs pyramid vs bar chart

- **Funnel:** ordered, sequential, drop-off matters.
- **Pyramid:** hierarchy or parts of a whole, widest at the base (e.g., Maslow's needs, organisation levels).
- **Bar chart:** comparing independent categories where order doesn't imply flow.

## Tips

- Use consistent units (all counts, or all revenue). Don't mix visits and dollars in one funnel.
- Label each layer with the value and percentage so the chart stands alone.
- If the bottom layer is tiny, consider grouping the last few stages into "Other" so the chart stays readable.

## Not professional advice

This guide is for general information only. It is not business, sales, or financial advice. Metrics and conversion targets vary by industry.

## Related tool

Build your own: <a href="https://syedsubhani.in/pyramid.html" style="color:#e67e22; text-decoration:none; font-weight:600;">Pyramid & Funnel Editor &rarr;</a>

---

*Last updated: {{LAST_UPDATED}}*
