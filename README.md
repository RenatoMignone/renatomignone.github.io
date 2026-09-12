# Renato Mignone - Portfolio Website

This repository contains the source code for my personal portfolio website.

It is a production-ready single-page app built with React, Vite, and Tailwind CSS, designed to present my profile, experience, education, achievements, and cybersecurity research projects in a clean, high-contrast interface.

The Projects section is markdown-driven: each project entry can load and render a bundled README directly in the UI.

## What This Repo Includes

- A responsive portfolio UI with tabbed sections:
	- About
	- Experience
	- Leadership & Community
	- Projects
	- Education
	- Achievements
	- Blog
- A sidebar profile area with social links and avatar support.
- A project browser with category filters and project detail view.
- Markdown rendering for project documentation (GitHub-flavored markdown).
- Data-driven content structure for fast profile updates.

## Tech Stack

- React 18
- Vite 5
- Tailwind CSS 3
- PostCSS + Autoprefixer
- react-markdown + remark-gfm

## Project Structure

```text
.
|- src/
|  |- components/            # UI sections and layout components
|  |- data/
|  |  |- content.js          # profile, experience, education, achievements
|  |  |- blog.js             # markdown blog discovery + frontmatter parsing
|  |  |- projects.js         # project metadata + markdown loader
|  |- content/blog/          # blog posts as Markdown files
|  |- resources/Projects/    # bundled project README files
|  |- App.jsx
|  |- main.jsx
|  |- index.css
|- public/                   # static assets (currently empty)
|- index.html
|- tailwind.config.js
|- postcss.config.js
|- vite.config.js
|- package.json
```

## Local Development

### Prerequisites

- Node.js 18+
- npm

### Run Locally

```bash
npm install
npm run dev
```

Vite will print a local URL (usually `http://localhost:5173`).

### Build for Production

```bash
npm run build
```

Output is generated in `dist/`.

### Preview Production Build

```bash
npm run preview
```

## Content Editing Guide

### Update profile and main sections

Edit:

- `src/data/content.js`

This file contains:

- Profile header and links
- About text and skills
- Experience entries
- Education entries
- Achievements
- Leadership and community entries

### Update project cards/list

Edit:

- `src/data/projects.js`

This file defines:

- Project names
- Categories and tags
- Summaries
- GitHub links
- Markdown mapping key for each project

### Update project markdown details

Add or replace README files under:

- `src/resources/Projects/<ProjectFolder>/README.md`

Markdown is imported at build time using `import.meta.glob(..., { eager: true, query: '?raw' })`.

### Add a blog post

Create a Markdown file under:

- `src/content/blog/<slug>.md`

Use this frontmatter shape before the article body:

```md
---
title: A precise article title
date: 2026-09-12
description: A concise excerpt used on the Blog index and in page metadata.
slug: article-slug
tags:
  - Agentic AI
  - AI Security
---

## First heading

Article content goes here.
```

The filename and `slug` should use lowercase words separated by hyphens. The build automatically adds `/blog/<slug>/` to prerendered routes and the sitemap. Blog images can be stored under `public/blog/` and referenced with absolute paths such as `/blog/example-image.webp`.

## Avatar / Profile Photo

Set your avatar URL in:

- `src/data/content.js` via `profile.avatarUrl`

If the image fails to load, the sidebar automatically falls back to initials.

## Deployment Notes (GitHub Pages)

This project is configured with Vite and can be deployed as a static site.

Typical flow:

1. Run `npm run build`
2. Publish the `dist/` directory via GitHub Pages (manual upload, Actions, or a Pages deploy branch)

Current Vite base is set to `/` in `vite.config.js`.

## Author

Renato Mignone

- GitHub: https://github.com/RenatoMignone
- LinkedIn: https://www.linkedin.com/in/renato-mignone/
