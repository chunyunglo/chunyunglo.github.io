---
title: "PubMed Scraper: Search Articles & Abstracts"
date: 2026-12-09T01:29:09.465Z
description: "Search PubMed or look up PMIDs and get clean rows with title, abstract, authors, journal, DOI, MeSH terms and related articles. Uses the official free NCBI E-utilities API."
slug: "pubmed-search-abstract-extractor"
keywords: ["pubmed","search","abstract","extractor"]
---

Search PubMed or look up PMIDs and get clean rows with title, abstract, authors, journal, DOI, MeSH terms and related articles. Uses the official free NCBI E-utilities API.

[在 Apify 上使用](https://apify.com/chun_yung_lo/pubmed-search-abstract-extractor) · [GitHub 原始碼](https://github.com/chunyunglo/pubmed-search-abstract-extractor)

## 價格

US$0.02 每次 pubmed search or lookup (up to 200 articles). 透過你的 Apify 帳號按次計費，新帳號每月有免費額度。

## 範例

輸入:

```json
{
  "pubmedXml": "<PubmedArticleSet><PubmedArticle><MedlineCitation><PMID Version='1'>12345</PMID><Article><Journal><JournalIssue><Volume>10</Volume><Issue>2</Issue><PubDate><Year>2021</Year><Month>Mar</Month></PubDate></JournalIssue><Title>Journal of Tests</Title><ISOAbbreviation>J Test</ISOAbbreviation></Journal><ArticleTitle>Aspirin and <i>heart</i> health.</ArticleTitle><Pagination><MedlinePgn>100-110</MedlinePgn></Pagination><ELocationID EIdType='doi' ValidYN='Y'>10.1000/test.1</ELocationID><Abstract><AbstractText Label='BACKGROUND'>Aspirin is common.</AbstractText><AbstractText Label='RESULTS'>It helped.</AbstractText></Abstract><AuthorList><Author><LastName>Smith</LastName><ForeName>Jane</ForeName><Initials>J</Initials></Author><Author><CollectiveName>Test Consortium</CollectiveName></Author></AuthorList><Language>eng</Language><PublicationTypeList><PublicationType>Journal Article</PublicationType></PublicationTypeList></Article><MeshHeadingList><MeshHeading><DescriptorName>Aspirin</DescriptorName></MeshHeading></MeshHeadingList><KeywordList><Keyword>cardiology</Keyword></KeywordList></MedlineCitation><PubmedData><ArticleIdList><ArticleId IdType='pubmed'>12345</ArticleId><ArticleId IdType='doi'>10.1000/test.1</ArticleId><ArticleId IdType='pmc'>PMC999</ArticleId></ArticleIdList></PubmedData></PubmedArticle></PubmedArticleSet>"
}
```

輸出:

```json
{
  "status": "ok",
  "pmid": "12345",
  "title": "Aspirin and heart health.",
  "abstract": "BACKGROUND: Aspirin is common. RESULTS: It helped.",
  "authors": [
    "Jane Smith",
    "Test Consortium"
  ],
  "authorsText": "Jane Smith; Test Consortium",
  "journal": "Journal of Tests",
  "journalAbbrev": "J Test",
  "year": "2021",
  "pubDate": "2021 Mar",
  "volume": "10",
  "issue": "2",
  "pages": "100-110",
  "doi": "10.1000/test.1",
  "pmcid": "PMC999",
  "language": "eng",
  "publicationTypes": [
    "Journal Article"
  ],
  "meshTerms": [
    "Aspirin"
  ],
  "keywords": [
    "cardiology"
  ],
  "url": "https://pubmed.ncbi.nlm.nih.gov/12345/",
  "relatedPmids": [],
  "query": null,
  "totalMatches": null
}
```

## 用程式呼叫（API）

```bash
curl -X POST "https://api.apify.com/v2/acts/InTq9r54VFdgZndEx/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" -H "Content-Type: application/json" \
  -d '{"pubmedXml":"<PubmedArticleSet><PubmedArticle><MedlineCitation><PMID Version='1'>12345</PMID><Article><Journal><JournalIssue><Volume>10</Volume><Issue>2</Issue><PubDate><Year>2021</Year><Month>Mar</Month></PubDate></JournalIssue><Title>Journal of Tests</Title><ISOAbbreviation>J Test</ISOAbbreviation></Journal><ArticleTitle>Aspirin and <i>heart</i> health.</ArticleTitle><Pagination><MedlinePgn>100-110</MedlinePgn></Pagination><ELocationID EIdType='doi' ValidYN='Y'>10.1000/test.1</ELocationID><Abstract><AbstractText Label='BACKGROUND'>Aspirin is common.</AbstractText><AbstractText Label='RESULTS'>It helped.</AbstractText></Abstract><AuthorList><Author><LastName>Smith</LastName><ForeName>Jane</ForeName><Initials>J</Initials></Author><Author><CollectiveName>Test Consortium</CollectiveName></Author></AuthorList><Language>eng</Language><PublicationTypeList><PublicationType>Journal Article</PublicationType></PublicationTypeList></Article><MeshHeadingList><MeshHeading><DescriptorName>Aspirin</DescriptorName></MeshHeading></MeshHeadingList><KeywordList><Keyword>cardiology</Keyword></KeywordList></MedlineCitation><PubmedData><ArticleIdList><ArticleId IdType='pubmed'>12345</ArticleId><ArticleId IdType='doi'>10.1000/test.1</ArticleId><ArticleId IdType='pmc'>PMC999</ArticleId></ArticleIdList></PubmedData></PubmedArticle></PubmedArticleSet>"}'
```
