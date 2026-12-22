---
title: "NTU Psych Atlas: ein inoffizieller Institutsführer"
date: 2026-12-13
description: "Inoffizielle studentische Website, die täglich Lehrende, Kurse, Bekanntmachungen und Campusinformationen des Instituts für Psychologie der Nationaluniversität Taiwan zusammenstellt."
slug: ntu-psych-atlas
keywords:
- Psychologie
- "Nationaluniversität Taiwan"
- "Institut für Psychologie"
- inoffiziell
- Lehrende
- Kurse
coverAlt: "Startseite des NTU Psych Atlas"
---
[NTU Psych Atlas besuchen](https://ntu-psych-atlas.pages.dev/de/) · [Quellcode auf GitHub](https://github.com/chunyunglo/ntu-psych-atlas)

Der NTU Psych Atlas ist eine inoffizielle Website, die ich eigenständig aufgebaut habe und betreibe. Studierende und Bewerbende sollen hier vollständige Informationen über das Institut für Psychologie der Nationaluniversität Taiwan an einem Ort finden, ohne zwischen der Institutswebsite, dem Vorlesungsverzeichnis und den Seiten verschiedener Universitätsstellen wechseln zu müssen. Das studentische Projekt ist nicht mit dem Institut verbunden; maßgeblich bleibt dessen offizielle Website.

## Warum diese Website entstanden ist

Informationen über das Institut sind auf viele Websites verteilt: Lehrende und Bekanntmachungen stehen auf der Institutswebsite, das Kursangebot im Vorlesungsverzeichnis, die Pflichtkurse bei der Stelle für Studienangelegenheiten, Stipendien und Veranstaltungen auf den Seiten weiterer Einrichtungen. Wer das Studium plant, eine Betreuung sucht oder eine Bewerbung für ein Graduiertenprogramm vorbereitet, muss oft mehrere dieser Seiten zugleich öffnen.

## Was die Website bietet

- **Lehrende**: alle Lehrenden nach Forschungsgebieten geordnet, mit Forschungsinteressen, Laboren und Kursen.
- **Kurse und Studienwege**: das aktuelle Kursangebot, die Pflichtkurse der einzelnen Jahrgänge und der Graduiertenprogramme sowie Studienwege von den gemeinsamen Grundlagen bis zu fortgeschrittenen Projekten in jedem Gebiet.
- **Neuigkeiten und Bekanntmachungen**: Mitteilungen, Vorträge und Auszeichnungen des Instituts, mit den offiziellen Kategorien und Originaltiteln.
- **Campusinformationen**: das Schwarze Brett der Universität, Nachrichten der naturwissenschaftlichen Fakultät, Stipendien und wichtige Fristen.
- **Mehrsprachig**: Die Seiten sind auf Chinesisch, auf Englisch und in weiteren Sprachen verfügbar, darunter Deutsch.

![Seite mit Kursen und Studienwegen](paths.jpg)

## So funktioniert es

Die Website aktualisiert sich ohne manuelle Pflege. Python-Crawler erfassen täglich die Institutswebsite, das Vorlesungsverzeichnis und die Bekanntmachungen auf dem Campus. Bestehen die Daten die automatischen Tests, wird eine statische Website erzeugt und über geplante Abläufe in GitHub Actions auf Cloudflare Pages bereitgestellt. Daten zu Kursen und Pflichtkursen werden wöchentlich erneuert. Die Website ist auch für Suchmaschinen optimiert und enthält eine eigene Seite für jede Lehrperson und jedes Forschungsgebiet.

## Technik

Python, GitHub Actions, Cloudflare Pages, Erzeugung statischer Websites, Web-Crawling und strukturierte Daten (Schema.org).
