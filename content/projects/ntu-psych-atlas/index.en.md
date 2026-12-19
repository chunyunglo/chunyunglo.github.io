---
title: "NTU Psychology Atlas: An Unofficial Department Guide"
date: 2026-12-13
description: "NTU Psychology Atlas is an unofficial, student-made website that compiles National Taiwan University Psychology faculty, courses, announcements, and campus information every day, so students and applicants can find everything in one place."
slug: "ntu-psych-atlas"
keywords: ["NTU Psychology", "National Taiwan University", "psychology department", "unofficial", "faculty", "courses"]
coverAlt: "NTU Psychology Atlas homepage"
---

[Visit NTU Psychology Atlas](https://ntu-psych-atlas.pages.dev/en/) · [Source on GitHub](https://github.com/chunyunglo/ntu-psych-atlas)

NTU Psychology Atlas is an unofficial website that I built and maintain independently. Its goal is to let students and applicants find complete information about the Department of Psychology at National Taiwan University in one place, without moving back and forth between the department site, the course catalogue, and various university offices. It is a student-made project with no affiliation with the department, and the official website remains the authoritative source.

## Why I built it

Information about NTU Psychology is spread across many websites: faculty and announcements are on the department site, course offerings are in the course catalogue, required courses are listed by the Office of Academic Affairs, and scholarships and campus events are on the pages of other university units. Students planning their courses, looking for an advisor, or preparing graduate applications often need several of these sites open at once to assemble a complete picture.

## What the site offers

- **Faculty**: every faculty member organized by research area, with research interests, laboratories, and courses taught.
- **Courses and study paths**: current course offerings, required courses for each cohort and for graduate programs, and study paths that run from shared foundations to advanced projects in each area.
- **News and announcements**: department announcements, talks, and honors, kept under their official categories and original titles.
- **Campus information**: the campus bulletin board, College of Science news, scholarships, and key university deadlines.
- **Bilingual**: every page is available in Chinese and English.

![Courses and study page](paths.jpg)

## How it works

The site updates itself without manual maintenance. Python crawlers collect the department site, course listings, and campus announcements every day; once the data passes automated tests, a bilingual static site is generated and deployed to Cloudflare Pages by scheduled GitHub Actions workflows, with course and requirement data refreshed weekly. The site is also optimized for search engines, with a dedicated page for every faculty member and research area.

## Technologies

Python, GitHub Actions, Cloudflare Pages, static site generation, web scraping, and structured data (Schema.org).
