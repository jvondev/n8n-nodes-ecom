import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { JvonApifyApi } from "../src/credentials/JvonApifyApi.credentials";
import { buildActorRunPayload, FLEET_ACTOR_OPTIONS, JvonEcom } from "../src/nodes/JvonEcom/JvonEcom.node";

async function runTests() {
  const pkg = JSON.parse(fs.readFileSync(path.resolve(__dirname, "../package.json"), "utf8"));
  assert.equal(pkg.name, "n8n-nodes-ecom");
  assert.equal(pkg.dependencies, undefined, "n8n verified community node must have zero runtime dependencies");
  assert.ok(pkg.keywords.includes("n8n-community-node-package"));
  assert.equal(FLEET_ACTOR_OPTIONS.length, 12);

  assert.deepEqual(buildActorRunPayload("jvon~store-leads-enricher", "allbirds.com", 10, "auto"), {
    storeUrls: ["allbirds.com"],
    maxLeads: 10,
    verifyEmailMx: true,
    proxyTier: "auto",
  });
  assert.deepEqual(buildActorRunPayload("jvon~facebook-ads-scraper", "nike", 20, "residential"), {
    targets: ["nike"],
    country: "US",
    maxAds: 20,
    proxyTier: "residential",
  });

  const node = new JvonEcom();
  assert.equal(node.description.name, "jvonEcom");
  assert.equal(node.description.icon, "file:ecom.svg");
  assert.equal(node.description.usableAsTool, true);
  assert.ok(fs.existsSync(path.resolve(__dirname, "../src/nodes/JvonEcom/ecom.svg")));

  const cred = new JvonApifyApi();
  assert.equal(cred.test.request.url, "/users/me");

  const fakeCtx = {
    getInputData: () => [{ json: { ok: true } }, { json: { fail: true } }],
    getNodeParameter: (name: string, idx: number, fallback?: unknown) => {
      if (name === "actorSlug") return idx === 0 ? "jvon~shopify-scraper" : "fail";
      if (name === "target") return "allbirds.com";
      if (name === "maxItems") return 5;
      return fallback;
    },
    continueOnFail: () => true,
    helpers: {
      httpRequestWithAuthentication: async (_cred: string, opts: any) => {
        if (opts.url.includes("/acts/fail/")) throw new Error("Simulated API error");
        if (opts.method === "POST") return { data: { defaultDatasetId: "ds-1" } };
        return [{ title: "Wool Runner" }];
      },
    },
  };

  const [result] = await node.execute.call(fakeCtx as any);
  assert.equal(result.length, 2);
  assert.deepEqual(result[0], { json: { title: "Wool Runner" }, pairedItem: { item: 0 } });
  assert.equal(result[1].pairedItem.item, 1);
  assert.ok(String(result[1].json.error).includes("Simulated API error"));

  console.log("All n8n-nodes-ecom zero-dependency community node tests passed.");
}

runTests().catch((err) => {
  console.error(err);
  process.exit(1);
});
