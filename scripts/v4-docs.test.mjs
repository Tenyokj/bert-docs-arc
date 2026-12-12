import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { docs } from "../assets/docs-data.js";
import { v4Docs } from "../assets/content/v4.js";
import { v4SourceGuides } from "../assets/content/v4-sources.js";

const pages = new Map(docs.map((page) => [page.slug, page]));
const snapshot = JSON.parse(readFileSync(new URL("../assets/reference/core-snapshot.json", import.meta.url)));

test("V4 has ten substantial guides and all fifteen pinned source guides", () => {
  assert.equal(v4Docs.length, 10);
  assert.equal(v4SourceGuides.length, 15);
  for (const page of v4Docs) {
    assert.equal(pages.get(page.slug), page);
    assert(page.content.length > 1500, page.slug);
  }
  for (const guide of v4SourceGuides) {
    assert(snapshot.guides.some((entry) => entry.file === guide.file), guide.file);
    assert(pages.has(guide.slug), guide.slug);
    assert(!pages.get(guide.slug).content.includes("Source snapshot refresh pending"));
  }
  assert.equal(snapshot.revision, "bea29a6961af4f6620acaf5eb7fe2f847403c086");
  assert.equal(snapshot.capturedOn, "2026-12-12");
});

test("V4 documents preserve accepted economics and distinguish Treasury receipt from payout", () => {
  const revenue = pages.get("v4-revenue").content;
  for (const text of ["300 bps", "3%", "20%", "0xeCF9D2fD1914D1aFa124498931fdAA976D4e143b"]) {
    assert(revenue.includes(text), text);
  }
  assert(revenue.includes("Application and refund fees are zero"));
  assert(revenue.includes("not a V4-specific revenue total"));
  assert(revenue.includes("No V4-specific final beneficiary payout is inferred"));
});

test("published status does not invent public Jury/Community pilots or mainnet approval", () => {
  const status = pages.get("v4-acceptance").content;
  for (const text of ["PR 63 is merged", "only on Arc Testnet 5042002", "127", "39", "0.776", "0.024", "0.20", "Public Jury/Community pilots were not performed", "No further manual pilots are required"]) assert(status.includes(text), text);
  const overview = pages.get("v4-overview").content;
  assert(overview.includes("not mainnet-ready"));
  assert(overview.includes("arbitration"));
  assert(overview.includes("Demo verification is not proof of personhood"));
});

test("new reference includes V4 and snapshot modules without replacing old source routes", () => {
  for (const name of ["SponsoredMilestoneEscrow", "SponsoredRevenueRequestRegistry", "SponsoredCommunityRequest", "SponsoredJuryPolicy", "SponsoredFeeRouter", "CommunityMembershipSnapshotModule", "FundingPoolUpgradeable", "CommunityHub"]) {
    assert(pages.has(`contract-${name.toLowerCase()}`), name);
    assert(snapshot.contracts.some((entry) => entry.name === name), name);
  }
});
