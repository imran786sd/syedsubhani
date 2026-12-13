---
title: How to Make a Sunburst Chart in Excel and Online
description: Step-by-step guide to building a sunburst chart in Excel and with the free online Sunburst Editor, plus when to use a sunburst vs a treemap or donut.
slug: how-to-make-sunburst-chart-excel-online
date: 2026-12-13
tool: chart
---

# How to Make a Sunburst Chart in Excel and Online

A sunburst chart shows hierarchical data as concentric rings. The centre is the total, the first ring breaks it into top-level groups, and each outer ring drills one level deeper. They're ideal for organisation structures, website sections, product categories, or sales breakdowns where parent-child relationships matter.

This guide covers two ways to build one: in Microsoft Excel, and with the free browser-based Sunburst Editor on syedsubhani.in.

## Method 1: Make a sunburst chart in Excel

Excel supports sunburst charts in newer versions (Office 365 and Excel 2016+). If your version doesn't show the option, use the online editor below instead.

### Step 1 — Organise your data in columns
Arrange your data so each level of the hierarchy has its own column, with values in the last column.

| Level 1 | Level 2 | Level 3 | Value |
|---------|---------|---------|-------|
| Marketing | Social | Facebook | 500 |
| Marketing | Social | Instagram | 300 |
| Sales | Direct | | 400 |
| Sales | Channel | | 200 |

Leave deeper cells blank when a branch ends early (for example, "Sales / Direct" has no Level 3).

### Step 2 — Insert the chart
1. Select your data, including headers.
2. Go to **Insert** ▸ **Insert Hierarchy Chart** ▸ **Sunburst**.
3. Excel draws the chart automatically.

### Step 3 — Format it
Use **Chart Design** and **Format** to change colours, add data labels, and adjust the legend. Right-click the chart to **Add Data Labels** so values show on each slice.

**Limit:** Excel sunbursts are static images. You can't zoom into a branch, edit colours per node interactively, or export SVG easily. For that, use the online editor.

## Method 2: Make a sunburst chart online (free)

The [Sunburst Editor](https://syedsubhani.in/chart.html) runs entirely in your browser and needs no install or sign-up.

1. Open the editor.
2. Type Level 1–4 names and a Value for each row in the grid.
3. Pick colours per branch or leave them on "auto" to use the theme.
4. The chart updates live as you type.
5. Click a slice to zoom into that branch; use the breadcrumb to reset.
6. Export SVG, PNG or JPEG from the top-right menu.

You can also paste CSV/Excel data into "Bulk Import (Excel / CSV)" using tab- or comma-separated rows: Level1, Level2, Level3, Level4, Value.

## Sunburst vs treemap vs donut

| Chart | Best for | Hierarchy | Levels |
|-------|----------|-----------|--------|
| **Sunburst** | Hierarchy with drill-down | Yes | Multi-level rings |
| **Treemap** | Comparing many rectangles, space efficiency | Yes | Nested boxes |
| **Donut** | Single-level parts of a whole | No | One ring |

Use a sunburst when you have two or more levels and want to show how sub-categories roll up into parents. Use a treemap when you have many items and want to compare absolute size efficiently. Use a donut for a simple single-level breakdown like traffic sources or budget categories.

## Tips and examples

- **Sales by region:** Region → Channel → Product → Revenue.
- **Website structure:** Section → Page → Sub-page → Page views.
- **Organisation:** Department → Team → Role → Headcount.

Keep values positive numbers. Zero or blank values won't render a slice.

## Related tool

Try it yourself: <a href="https://syedsubhani.in/chart.html" style="color:#4361ee; text-decoration:none; font-weight:600;">Sunburst Editor &rarr;</a>

---

*Last updated: {{LAST_UPDATED}}*
