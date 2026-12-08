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
