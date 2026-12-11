# Firecrawl v1 API alternative: same requests, same JSON, after the 10 December 2026 shutdown

[![Run on Apify](https://img.shields.io/badge/Run%20on-Apify-0b57d0)](https://apify.com/automationnation/firecrawl-compatible-api)

Firecrawl-Compatible API is an Apify Actor that answers Firecrawl's v1 requests (/v1/scrape, /v1/batch/scrape, /v1/crawl, /v1/map and /v1/search) with the same JSON, for code and SDKs left on v1 when Firecrawl retires it on 10 December 2026. It turns web pages into clean markdown for LLMs at $1 per 1,000 pages.

**Price:** $1 per 1,000 pages, $5 per 1,000 searches, $2 per 1,000 maps ($0.80 per 1,000 pages on Gold and above) · **Run it:** [https://apify.com/automationnation/firecrawl-compatible-api](https://apify.com/automationnation/firecrawl-compatible-api) · **Guide:** [https://retracn.github.io/automationnation-actors/firecrawl-compatible-api/](https://retracn.github.io/automationnation-actors/firecrawl-compatible-api/)

## Quick facts

- Drop-in base URL: point firecrawl-py (1.x/2.x), @mendable/firecrawl-js 1.x or LangChain's FireCrawlLoader at https://automationnation--firecrawl-compatible-api.apify.actor (api_url / apiUrl) and use your Apify token as the API key.
- Endpoints: POST /v1/scrape, POST /v1/batch/scrape + GET /v1/batch/scrape/{id}, POST /v1/crawl + GET/DELETE /v1/crawl/{id} + /errors, POST /v1/map, POST /v1/search; same request fields and response JSON as Firecrawl v1, including next paging and webhooks.
- Formats: markdown, html (main content), rawHtml and links, with metadata (title, description, language, og tags, sourceURL, url, statusCode). onlyMainContent, includeTags, excludeTags, headers, waitFor, timeout and mobile work as in Firecrawl.
- Tested on 8 Dec 2026 with firecrawl-py 2.16.5 (scrape, map, crawl, batch scrape) and firecrawl-js 1.29.3 (scrape, map, a 60-page crawl with paging).
- Differences: plain HTTP fetching (no browser), so JavaScript-only pages come back thin; no screenshot, json/extract formats, actions, PDF parsing or /v1/extract.
- Price: $1 per 1,000 pages that load (failed pages are free), $5 per 1,000 searches of up to 10 results, $2 per 1,000 maps; no subscription or credit packs.

## Example input

```json
{
  "urls": [
    "https://docs.apify.com/academy"
  ],
  "mode": "scrape",
  "formats": [
    "markdown"
  ]
}
```

## Run it from code

**REST API**

```bash
curl -X POST "https://api.apify.com/v2/acts/automationnation~firecrawl-compatible-api/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"urls": ["https://docs.apify.com/academy"], "mode": "scrape", "formats": ["markdown"]}'
```

**Python** — see [`examples/python_example.py`](examples/python_example.py)

```python
# pip install apify-client
from apify_client import ApifyClient

client = ApifyClient("YOUR_APIFY_TOKEN")
run = client.actor("automationnation/firecrawl-compatible-api").call(run_input={
  "urls": [
    "https://docs.apify.com/academy"
  ],
  "mode": "scrape",
  "formats": [
    "markdown"
  ]
})
for item in client.dataset(run["defaultDatasetId"]).iterate_items():
    print(item.get("url"), item.get("markdown"))
```

**JavaScript** — see [`examples/node_example.mjs`](examples/node_example.mjs)

```js
// npm install apify-client
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: 'YOUR_APIFY_TOKEN' });
const run = await client.actor('automationnation/firecrawl-compatible-api').call({
  "urls": [
    "https://docs.apify.com/academy"
  ],
  "mode": "scrape",
  "formats": [
    "markdown"
  ]
});
const { items } = await client.dataset(run.defaultDatasetId).listItems();
for (const item of items) console.log(item.url, item.markdown);
```

## Use it with AI agents (MCP)

Hosted MCP server URL (Claude, ChatGPT, Cursor and other clients with remote MCP support):

```
https://mcp.apify.com?tools=automationnation/firecrawl-compatible-api
```

Local config for Claude Desktop / Cursor — [`mcp/claude_desktop_config.json`](mcp/claude_desktop_config.json):

```json
{
  "mcpServers": {
    "firecrawl-compatible-api": {
      "command": "npx",
      "args": [
        "-y",
        "@apify/actors-mcp-server",
        "--tools",
        "automationnation/firecrawl-compatible-api"
      ],
      "env": {
        "APIFY_TOKEN": "YOUR_APIFY_TOKEN"
      }
    }
  }
}
```

## FAQ

**When does Firecrawl's v1 API stop working?**
Firecrawl's v1 routes and /extract answer HTTP 410 from 10 December 2026, 15:00 UTC; its v2 API continues.

**Do I have to rewrite my code?**
No. Set the SDK's API URL to https://automationnation--firecrawl-compatible-api.apify.actor and the API key to your Apify token; requests and responses keep Firecrawl v1's shapes.

**Does it render JavaScript?**
No. It fetches pages over HTTP, which covers docs, blogs, news and most server-rendered sites; single-page apps that need a browser come back thin.

**What does it cost?**
$1 per 1,000 pages that load, $5 per 1,000 searches and $2 per 1,000 site maps, billed to your Apify account; a free account includes monthly credit.

## More from AutomationNation

- [AI Visibility Tracker](https://apify.com/automationnation/ai-visibility-tracker) — $0.05 per answer checked ($0.04 on Gold) + $0.50 per optional report · [GitHub examples](https://github.com/retracn/ai-visibility-tracker)
- [Google Jobs Scraper](https://apify.com/automationnation/google-jobs-scraper) — $3.50 per 1,000 jobs from 21 Dec 2026 ($2 until then; $2.75 on Gold and above) + $0.03 per search · [GitHub examples](https://github.com/retracn/google-jobs-scraper)
- [YouTube Transcript Scraper](https://apify.com/automationnation/youtube-transcript-scraper) — $1 per 1,000 transcripts ($0.70 on Gold and above) · [GitHub examples](https://github.com/retracn/youtube-transcript-api)
- [Google Shopping Scraper](https://apify.com/automationnation/google-shopping-scraper) — $1 per 1,000 products ($0.80 on Gold and above) · [GitHub examples](https://github.com/retracn/google-shopping-scraper)
- [Google Flights Scraper](https://apify.com/automationnation/google-flights-scraper) — $0.50 per 1,000 flights ($0.35 on Gold and above) · [GitHub examples](https://github.com/retracn/google-flights-scraper)
- [Google Hotels Scraper](https://apify.com/automationnation/google-hotels-scraper) — $1 per 1,000 hotels ($0.80 on Gold and above) · [GitHub examples](https://github.com/retracn/google-hotels-scraper)
- [Google Ads Transparency Scraper](https://apify.com/automationnation/google-ads-transparency-scraper) — $1 per 1,000 ads ($0.80 on Gold and above) · [GitHub examples](https://github.com/retracn/google-ads-transparency-scraper)
- [Google News Scraper](https://apify.com/automationnation/google-news-scraper) — $1 per 1,000 articles ($0.80 on Gold and above) · [GitHub examples](https://github.com/retracn/google-news-scraper)
- [Google Images Scraper](https://apify.com/automationnation/google-images-scraper) — $0.25 per 1,000 images ($0.20 on Gold and above) · [GitHub examples](https://github.com/retracn/google-images-scraper)
- [Google Custom Search API Alternative](https://apify.com/automationnation/google-custom-search-api) — $5 per 1,000 searches of up to 10 results ($4 on Gold and above) · [GitHub examples](https://github.com/retracn/google-custom-search-api-alternative)
- [Google Videos Scraper](https://apify.com/automationnation/google-videos-scraper) — $1 per 1,000 videos ($0.80 on Gold and above) · [GitHub examples](https://github.com/retracn/google-videos-scraper)
- [Google Trends Scraper](https://apify.com/automationnation/google-trends-scraper) — $1 per 1,000 keyword reports ($0.27–$0.90 on paid plans) · $0.50 per 1,000 trending searches · [GitHub examples](https://github.com/retracn/google-trends-scraper)
- [App Store Reviews Scraper](https://apify.com/automationnation/app-store-reviews-scraper) — $0.08 per 1,000 reviews ($0.05–$0.07 on paid plans) · [GitHub examples](https://github.com/retracn/app-store-reviews-scraper)
- [Google Play Reviews Scraper](https://apify.com/automationnation/google-play-reviews-scraper) — $0.08 per 1,000 reviews ($0.05–$0.07 on paid plans) · [GitHub examples](https://github.com/retracn/google-play-reviews-scraper)
- [AEO & GEO Tracker — Google AI Overview Citation Checker](https://apify.com/automationnation/aeo-auditor) — $0.04 per keyword ($0.036 on Silver, $0.032 on Gold), no run fee · [GitHub examples](https://github.com/retracn/google-ai-overview-tracker)
- [Google Maps Leads Scraper](https://apify.com/automationnation/google-maps-leads) — $0.015 per lead ($0.012 on Gold); $0.05 per business found with the no-website or unclaimed filters · [GitHub examples](https://github.com/retracn/google-maps-leads-scraper)
- [Google Maps Leads Scraper UK](https://apify.com/automationnation/uk-business-leads) — $0.025 per lead ($0.02 on Gold) · [GitHub examples](https://github.com/retracn/uk-business-leads-google-maps)
- [UK Companies House Leads — Filing Signals & AI Outreach](https://apify.com/automationnation/companies-house-leads) — $0.005 per lead
- [Company Email Finder: Website Emails & UK Directors](https://apify.com/automationnation/contact-waterfall-enrichment) — $0.015 per company
- [Career Site Jobs API](https://apify.com/automationnation/career-site-jobs-api) — $2 per 1,000 jobs ($1.50 on Gold and above) · [GitHub examples](https://github.com/retracn/greenhouse-lever-ashby-jobs-api)
- [YouTube Search & Channel Scraper](https://apify.com/automationnation/youtube-search-scraper) — $1 per 1,000 results + $1.50 per 1,000 full video details ($0.80 / $1.20 on Gold and above) · [GitHub examples](https://github.com/retracn/youtube-search-api-no-quota)
- [Keyword Suggestions Scraper](https://apify.com/automationnation/keyword-suggestions-scraper) — $0.50 per 1,000 keywords ($0.40 on Gold and above) · [GitHub examples](https://github.com/retracn/keyword-suggestions-api)
- [PDF & Word to Markdown](https://apify.com/automationnation/document-to-markdown) — $2 per 1,000 documents ($1.50 on Gold and above) · [GitHub examples](https://github.com/retracn/pdf-to-markdown-api)
- [Website Screenshot API](https://apify.com/automationnation/website-screenshot-api) — $1.50 per 1,000 screenshots ($1.20 on Gold and above) · [GitHub examples](https://github.com/retracn/website-screenshot-api)
- [YouTube Comments Scraper](https://apify.com/automationnation/youtube-comments-scraper) — $0.50 per 1,000 comments ($0.40 on Gold and above)
- [Website Technology Lookup](https://apify.com/automationnation/website-tech-detector) — $2 per 1,000 websites ($1.50 on Gold and above)
- [All Actors and guides](https://retracn.github.io/automationnation-actors/) · [AI visibility trackers compared](https://retracn.github.io/automationnation-actors/compare/ai-visibility-trackers/) · [Google Jobs scrapers compared](https://retracn.github.io/automationnation-actors/compare/google-jobs-scrapers/) · [Google Trends scrapers compared](https://retracn.github.io/automationnation-actors/compare/google-trends-scrapers/) · [App Store review scrapers compared](https://retracn.github.io/automationnation-actors/compare/app-store-review-scrapers/) · [Google Play review scrapers compared](https://retracn.github.io/automationnation-actors/compare/google-play-review-scrapers/) · [YouTube transcript scrapers compared](https://retracn.github.io/automationnation-actors/compare/youtube-transcript-scrapers/) · [Google Flights scrapers compared](https://retracn.github.io/automationnation-actors/compare/google-flights-scrapers/) · [Google Hotels scrapers compared](https://retracn.github.io/automationnation-actors/compare/google-hotels-scrapers/) · [Google Ads Transparency scrapers compared](https://retracn.github.io/automationnation-actors/compare/google-ads-transparency-scrapers/) · [Google Shopping scrapers compared](https://retracn.github.io/automationnation-actors/compare/google-shopping-scrapers/) · [Google News scrapers compared](https://retracn.github.io/automationnation-actors/compare/google-news-scrapers/) · [Google Search APIs compared](https://retracn.github.io/automationnation-actors/compare/google-search-apis/) · [Website to markdown crawlers compared](https://retracn.github.io/automationnation-actors/compare/website-to-markdown-scrapers/) · [AI Overview trackers compared](https://retracn.github.io/automationnation-actors/compare/ai-overview-trackers/) · [Keyword suggestion scrapers compared](https://retracn.github.io/automationnation-actors/compare/keyword-suggestion-scrapers/) · [Career site job scrapers compared](https://retracn.github.io/automationnation-actors/compare/career-site-job-scrapers/) · [YouTube search scrapers compared](https://retracn.github.io/automationnation-actors/compare/youtube-search-scrapers/) · [PDF to Markdown converters compared](https://retracn.github.io/automationnation-actors/compare/pdf-to-markdown-converters/) · [Website screenshot APIs compared](https://retracn.github.io/automationnation-actors/compare/website-screenshot-apis/)

---

This repository holds usage examples. The scraper itself runs on the [Apify platform](https://apify.com/automationnation/firecrawl-compatible-api); you need a free Apify account and API token. Examples are MIT licensed.
