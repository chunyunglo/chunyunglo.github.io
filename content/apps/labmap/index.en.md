---
title: Labmap
description: Labmap helps students applying to graduate school or looking for an advisor or exchange opportunity plan a chain of introductions, starting from a professor they already know and leading to a target research topic, institution or region. It combines co-authorship records from OpenAlex with mentorship data from the Academic Family Tree, and every link comes with evidence you can check.
weight: 1
status: available
tagline: Start from a professor you know and find a route to the lab you want to join
summary: Labmap helps students applying to graduate school or looking for an advisor or exchange opportunity plan a chain of introductions, starting from a professor they already know and leading to a target research topic, institution or region. It combines co-authorship records from OpenAlex with mentorship data from the Academic Family Tree, and every link comes with evidence you can check.
features:
- "**Route planning**: starting from one professor, Labmap passes through the topics, institutions or regions you choose and lists likely introduction routes, rating each route by its weakest link."
- "**Checkable evidence**: every link shows its basis, such as the number of joint papers and the year of the latest one, a supervision relationship, or a shared institution."
- "**Researcher map**: search for any researcher to see their mentors, co-authors and career history on a map."
- "**Finding an advisor**: filter by h-index, years at the current institution and recent output to find new faculty who may be recruiting their first students."
privacy: Results and cached data stay on your Mac. Keyword translation runs on Apple's on-device model or a local Ollama model and is never sent to an outside service.
note: 'Results are leads, not guarantees: shared names, outdated affiliations and gaps in mentorship data can all affect accuracy. Without an OpenAlex API key, everyone on the same network shares a limited daily query quota; a free key is available at openalex.org.'
requires: "Mac with Apple silicon (M1 or later), macOS 13 or later, internet connection for queries; Intel-based Macs are not supported"
version: '0.3'
size: "107 MB"
downloadUrl: "https://github.com/chunyunglo/chunyunglo.github.io/releases/download/labmap-v0.3/Labmap-0.3-arm64.dmg"
file: Labmap-0.3-arm64.dmg
sha256: 60a8d77aa558991bd3bd08a7b955de95d1ab42a30e3dea526741b5fc72e9f273
anchor: labmap
competition:
  need: When applying to graduate school, looking for an advisor or seeking an exchange, students usually know only one or two professors, and it is hard to see how to reach a target lab through people they already know. Most existing tools answer "where is this person or paper?" but not "which chain of introductions leads from someone I know?"
  alternatives:
  - name: Google Scholar, Semantic Scholar, OpenAlex
    strength: Complete paper and author records, with convenient search and citation analysis.
    gap: Joint publications can be found, but mentorship, co-authorship and institutions are not combined into comparable introduction routes.
  - name: ResearchRabbit, Connected Papers
    strength: Visual networks of related literature that suit exploring a field.
    gap: The focus is finding papers, not planning the path of contact between people.
  - name: Academic Family Tree (formerly Neurotree)
    strength: A volunteer-maintained mentorship database that shows a researcher's academic lineage.
    gap: Built around single-person lineage lookups; it cannot assess the strength of a whole route.
  edge: Labmap places mentorship, co-authorship and institutional data on one map. Starting from a professor you know, it plans routes toward a target topic, institution or region, rates each route by its weakest link, and shows the evidence behind every connection.
---
