import { buildActorRunPayload, FLEET_ACTOR_OPTIONS } from "./actors";

export { buildActorRunPayload, FLEET_ACTOR_OPTIONS } from "./actors";

export class JvonEcom {
  description = {
    displayName: "Apify E-Commerce",
    name: "jvonEcom",
    icon: "file:ecom.svg",
    group: ["transform"],
    version: 1,
    usableAsTool: true,
    subtitle: '={{$parameter["actorSlug"]}}',
    description: "Extract normalized catalogs, store leads, reviews, and Meta Ad Library ads via Apify.",
    defaults: { name: "Apify E-Commerce" },
    inputs: ["main"],
    outputs: ["main"],
    credentials: [{ name: "jvonApifyApi", required: true }],
    properties: [
      {
        displayName: "Scraper Actor",
        name: "actorSlug",
        type: "options",
        options: FLEET_ACTOR_OPTIONS,
        default: "jvon~shopify-scraper",
      },
      {
        displayName: "Store URL or Search Target",
        name: "target",
        type: "string",
        default: "https://allbirds.com",
        required: true,
      },
      {
        displayName: "Max Items",
        name: "maxItems",
        type: "number",
        default: 50,
      },
      {
        displayName: "Proxy Tier",
        name: "proxyTier",
        type: "options",
        options: [
          { name: "Auto (Recommended)", value: "auto" },
          { name: "Datacenter", value: "datacenter" },
          { name: "Residential", value: "residential" },
        ],
        default: "auto",
      },
    ],
  };

  async execute(this: any): Promise<any[][]> {
    const items = this.getInputData();
    const out: any[] = [];

    for (let i = 0; i < items.length; i++) {
      try {
        const actorSlug = this.getNodeParameter("actorSlug", i) as string;
        const target = this.getNodeParameter("target", i) as string;
        const maxItems = this.getNodeParameter("maxItems", i) as number;
        const proxyTier = (this.getNodeParameter("proxyTier", i, "auto") || "auto") as
          | "auto"
          | "datacenter"
          | "residential";
        const payload = buildActorRunPayload(actorSlug, target, maxItems, proxyTier);

        const runResp = await this.helpers.httpRequestWithAuthentication.call(this, "jvonApifyApi", {
          method: "POST",
          url: `https://api.apify.com/v2/acts/${actorSlug}/runs?waitForFinish=120`,
          body: payload,
          json: true,
        });

        const datasetId = runResp?.data?.defaultDatasetId;
        if (!datasetId) continue;

        const records = await this.helpers.httpRequestWithAuthentication.call(this, "jvonApifyApi", {
          method: "GET",
          url: `https://api.apify.com/v2/datasets/${datasetId}/items?clean=true&limit=${maxItems}`,
          json: true,
        });

        if (Array.isArray(records)) {
          for (const rec of records) {
            out.push({ json: rec, pairedItem: { item: i } });
          }
        }
      } catch (err: any) {
        if (this.continueOnFail()) {
          out.push({
            json: { error: err?.message || "Apify request failed" },
            pairedItem: { item: i },
          });
          continue;
        }
        throw err;
      }
    }
    return [out];
  }
}
