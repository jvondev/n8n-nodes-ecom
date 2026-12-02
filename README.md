# n8n-nodes-ecom

n8n community node for running Apify e-commerce catalog, store lead, product review, and Meta Ad Library scrapers inside n8n workflows and AI Agent tools.

## Prerequisites

- An n8n self-hosted or Cloud instance
- An Apify API token (generate one in [Apify](https://apify.com?fpr=jvon) under Settings -> Integrations)

## Installation

1. In n8n, open **Settings -> Community Nodes -> Install**.
2. Enter `n8n-nodes-ecom` and install.
3. Add an **Apify API (E-Commerce)** credential and click **Test** to verify your token against `/v2/users/me`.

## Supported Scrapers

- **Storefront Catalogs:** `jvon/shopify-scraper`, `jvon/woocommerce-scraper`, `jvon/magento-scraper`, `jvon/bigcommerce-scraper`, `jvon/squarespace-scraper`, `jvon/shopware-scraper`, `jvon/vtex-scraper`, `jvon/mercadolibre-scraper`, `jvon/ecommerce-universal-scraper`
- **B2B Store Leads:** `jvon/store-leads-enricher`
- **Ad Library & Reviews:** `jvon/facebook-ads-scraper`, `jvon/shopify-reviews-scraper`

## Parameters

| Field | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `actorSlug` | `options` | `jvon~shopify-scraper` | Target Apify Actor to execute |
| `target` | `string` | `https://allbirds.com` | Store domain, URL, or search keyword |
| `maxItems` | `number` | `50` | Maximum dataset records to retrieve |
| `proxyTier` | `options` | `auto` | Routing preference (`auto`, `datacenter`, `residential`) |

## License

MIT
