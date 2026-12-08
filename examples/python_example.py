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
