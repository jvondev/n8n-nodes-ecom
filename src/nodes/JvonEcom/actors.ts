export interface ActorOptionMeta {
  name: string;
  value: string;
  description: string;
}

export const FLEET_ACTOR_OPTIONS: ActorOptionMeta[] = [
  { name: "Shopify Scraper", value: "jvon~shopify-scraper", description: "Extract catalogs, variants, discounts & installed apps" },
  { name: "Store Leads & Tech Enricher", value: "jvon~store-leads-enricher", description: "Enrich stores with apps, pixels & MX-verified emails" },
  { name: "Meta Ad Library Scraper", value: "jvon~facebook-ads-scraper", description: "Extract active brand ads, creatives & EU reach" },
  { name: "Shopify Reviews Scraper", value: "jvon~shopify-reviews-scraper", description: "Judge.me, Loox, Yotpo, Okendo & Stamped.io reviews" },
  { name: "E-Commerce Multi-Store Scraper", value: "jvon~ecommerce-universal-scraper", description: "Auto-detect storefront platform and extract catalogs" },
  { name: "MercadoLibre Scraper", value: "jvon~mercadolibre-scraper", description: "Listings, discounts & sellers across 7 LATAM countries" },
  { name: "WooCommerce Scraper", value: "jvon~woocommerce-scraper", description: "WordPress store catalogs, SKUs & plugins" },
  { name: "Magento Scraper", value: "jvon~magento-scraper", description: "Magento 2 & Adobe Commerce catalogs and stock" },
  { name: "BigCommerce Scraper", value: "jvon~bigcommerce-scraper", description: "BigCommerce catalogs, options & inventory" },
  { name: "Squarespace Scraper", value: "jvon~squarespace-scraper", description: "Squarespace boutique catalogs & pricing" },
  { name: "Shopware Scraper", value: "jvon~shopware-scraper", description: "European Shopware 5/6 catalogs & EUR pricing" },
  { name: "VTEX Scraper", value: "jvon~vtex-scraper", description: "VTEX retail offers & SKU availability" },
];

export function buildActorRunPayload(
  actorSlug: string,
  target: string,
  maxItems: number,
  proxyTier: "auto" | "datacenter" | "residential" = "auto"
): Record<string, unknown> {
  if (actorSlug === "jvon~store-leads-enricher") {
    return { storeUrls: [target], maxLeads: maxItems, verifyEmailMx: true, proxyTier };
  }
  if (actorSlug === "jvon~facebook-ads-scraper") {
    return { targets: [target], country: "US", maxAds: maxItems, proxyTier };
  }
  if (actorSlug === "jvon~shopify-reviews-scraper") {
    return { storeUrl: target, maxReviews: maxItems, proxyTier };
  }
  if (actorSlug === "jvon~ecommerce-universal-scraper") {
    return { storeUrls: [target], maxProductsPerStore: maxItems, includeVariants: true, detectTechStack: true, proxyTier };
  }
  if (actorSlug === "jvon~mercadolibre-scraper") {
    return { searchUrlOrKeyword: target, country: "MX", maxProducts: maxItems, proxyTier };
  }
  return { storeUrl: target, maxProducts: maxItems, includeVariants: true, detectTechStack: true, proxyTier };
}
