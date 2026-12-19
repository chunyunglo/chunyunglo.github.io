---
title: "Apple Apps"
description: "Apps independently developed by Chun-Yung Lo as an Apple developer: Labmap, a tool for planning academic introduction routes; Wealth Ledger, a personal finance manager; and, in development, Botlingo, a coding app for children, Slatenote, a note-taking app, and Slatemeet, a meeting companion."
eyebrow: "Apple Developer"
requirementNote: "The Mac apps on this page run only on Macs with Apple silicon (M1 or later). They do not run on Intel-based Macs."
labels:
  download: "Download"
  version: "Version"
  size: "Size"
  requires: "Requirements"
  features: "Features"
  privacy: "Privacy"
  checksum: "SHA-256 checksum"
  inDevelopment: "In development"
  available: "Available"
  notAvailable: "Not yet available for download."
  links: "Links"
  installTitle: "How to install"
  verifyTitle: "Verify the download"
install:
- "Click Download to get the .dmg installer."
- "Open the .dmg and drag the app icon into the Applications folder."
- "Open the app from the Applications folder or Launchpad."
installNote: "Every installer is signed with an Apple Developer ID and notarized by Apple, so macOS opens it without an unidentified-developer warning."
verify: "To confirm that a file was not corrupted during download, run the following command in Terminal and compare the result with the SHA-256 checksum listed for the app:"
apps:
- id: labmap
  name: Labmap
  icon: labmap.png
  status: available
  tagline: "Start from a professor you know and find a route to the lab you want to join"
  summary: "Labmap helps students applying to graduate school or looking for an advisor or exchange opportunity plan a chain of introductions, starting from a professor they already know and leading to a target research topic, institution or region. It combines co-authorship records from OpenAlex with mentorship data from the Academic Family Tree, and every link comes with evidence you can check."
  features:
  - "**Route planning**: starting from one professor, Labmap passes through the topics, institutions or regions you choose and lists likely introduction routes, rating each route by its weakest link."
  - "**Checkable evidence**: every link shows its basis, such as the number of joint papers and the year of the latest one, a supervision relationship, or a shared institution."
  - "**Researcher map**: search for any researcher to see their mentors, co-authors and career history on a map."
  - "**Finding an advisor**: filter by h-index, years at the current institution and recent output to find new faculty who may be recruiting their first students."
  privacy: "Results and cached data stay on your Mac. Keyword translation runs on Apple's on-device model or a local Ollama model and is never sent to an outside service."
  note: "Results are leads, not guarantees: shared names, outdated affiliations and gaps in mentorship data can all affect accuracy. Without an OpenAlex API key, everyone on the same network shares a limited daily query quota; a free key is available at openalex.org."
  requires: "Apple silicon Mac, macOS 13 or later, internet connection for queries"
  version: "0.2"
  size: "106 MB"
  url: "https://github.com/chunyunglo/chunyunglo.github.io/releases/download/labmap-v0.2/Labmap-0.2-arm64.dmg"
  file: "Labmap-0.2-arm64.dmg"
  sha256: "b1adbafdef7c94d4271c804d81ae30649b703ba7fed3617e30af943b58e48b0d"
- id: wealth-ledger
  name: "Wealth Ledger (資產帳本)"
  icon: wealth-ledger.png
  status: available
  tagline: "Track assets, holdings, dividends and everyday spending in one place"
  summary: "Wealth Ledger is a personal finance app that brings together Taiwanese and US stocks, ETFs, foreign currencies and time deposits. It refreshes prices and exchange rates automatically and combines a dividend calendar with an everyday ledger, so you can see your whole financial picture at a glance."
  features:
  - "**Overview**: total assets and allocation converted to New Taiwan dollars; amounts can be hidden with one click (⌘⇧H) when you are in public."
  - "**Markets**: Taiwanese quotes refresh every 10 seconds during trading hours, US and global quotes come from Yahoo Finance, and watchlists, sectors, institutional flows and a market calendar are built in."
  - "**Dividends and events**: dividends, coupons, deposit maturities and earnings dates in one calendar, with an estimate of income over the next 12 months."
  - "**Ledger**: record monthly income and spending; trades can update the share count and cost of the matching holding."
  - "**Appearance**: light, dark or follow-system themes. The interface is in Traditional Chinese."
  privacy: "All data stays on your Mac and no account is required. The app opens with four sample entries that you can edit or delete."
  requires: "Apple silicon Mac, macOS 11 or later, internet connection for price updates"
  version: "1.0.0"
  size: "175 MB"
  url: "https://github.com/chunyunglo/chunyunglo.github.io/releases/download/wealth-ledger-v1.0.0/WealthLedger-1.0.0-arm64.dmg"
  file: "WealthLedger-1.0.0-arm64.dmg"
  sha256: "c976075fd78f8dadd58fb2c8810362d44ac01218b391cf9929f9dedcc4ea9dcd"
- id: botlingo
  name: Botlingo
  icon: botlingo.png
  status: development
  tagline: "Talk to a robot, think in code"
  summary: "Botlingo teaches children to code by talking. A child says something like \"go forward 2 seconds, then turn right for 1 second\", Botlingo helps turn the idea into a block program, and a LEGO MINDSTORMS EV3 robot carries it out."
  features:
  - "**Learn by chatting**: in English or Chinese, with room for questions such as \"What is a loop?\""
  - "**Four steps of computational thinking**: break the problem down, find patterns, keep what matters and put the steps in order, each drawn on screen."
  - "**Lessons**: 13 chapters and 100 levels, from simple commands and loops to debugging, sensors and conditions, playable on an on-screen mat without a robot."
  - "**Blocks and Python**: view the same program as blocks or as Python, as a bridge to real code."
  - "**Connects to EV3**: over Bluetooth or USB, using the original firmware with no flashing required."
  privacy: "The AI model runs entirely on your Mac, with no account and no data collection. The first launch downloads a model of about 3.35 GB; after that, the app works offline."
  note: "LEGO, MINDSTORMS and EV3 are trademarks of the LEGO Group. Botlingo is not a LEGO Group product and is not sponsored or endorsed by the LEGO Group."
  requires: "Apple silicon Mac, 8 GB of memory or more, macOS 14 or later; LEGO MINDSTORMS EV3 with original firmware"
  version: "1.0.0"
- id: slatenote
  name: Slatenote
  icon: slatenote.png
  status: development
  tagline: "Typing and handwriting in the same note"
  summary: "Slatenote is a note-taking app for iPhone, iPad and Mac. You can type and write with Apple Pencil in the same document, and deleting text never erases your handwriting."
  features:
  - "**Typing and handwriting together**: text and Apple Pencil ink live in one document and are edited independently."
  - "**Whiteboards and mind maps**: handwritten whiteboards and mind maps for working through ideas and how they connect."
  - "**PDF markup and a math keyboard**: annotate PDFs directly and enter equations with a dedicated keyboard."
  - "**Flashcard review**: turn notes into flashcards and review them on a schedule."
  - "**Transcribed recordings**: recordings are transcribed automatically and kept with your notes."
  privacy: "Notes are saved as ordinary Markdown files and synced through your own iCloud, so you can open them with other tools as well."
  note: "Slatenote is a subscription app with a 7-day free trial. It is currently awaiting App Store review; join the waitlist on the website to be notified at launch."
  requires: "iPhone and iPad (iOS/iPadOS 18 or later) and Mac"
  links:
  - name: "Website and waitlist"
    url: "https://slatenote.pages.dev/en/waitlist"
- id: slatemeet
  name: Slatemeet
  icon: slatemeet.png
  status: development
  tagline: "Your own past files and analyses, surfaced while you meet or study"
  summary: "Slatemeet is a Mac app for meetings and classes. When the discussion touches on a topic, it finds related material among your own past files, results and analysis methods and shows it as cards, so you do not have to stop the conversation to search. It belongs to the same design family as Slatenote."
  features:
  - "**Relevant material in real time**: follows the discussion and brings up your past files, results and methods as they become relevant."
  - "**Only your own material**: every card comes from files you already have, and the AI is not allowed to invent content."
  privacy: "Everything runs on your Mac, and nothing is uploaded to the cloud."
  note: "Slatemeet is in internal testing and has not been released."
  requires: "Apple silicon Mac, macOS 14 or later"
---

These are the apps I develop independently as an Apple developer. Each entry describes what the app does and what it needs. Released apps can be downloaded and installed right away, and apps in development are listed here as they progress.
