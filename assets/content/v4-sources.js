export const v4SourceGuides = [
  ["V4-ARC-TESTNET-RELEASE.md", "Arc Testnet release record", "Published infrastructure, main-site signing approval, deployment manifest and acceptance limits.", "v4-acceptance"],
  ["V4-SPONSORED-REQUESTS-SPEC.md", "Sponsored requests specification", "Request intake, immutable offers, selection, delivery and bounded failure paths.", "v4-overview"],
  ["V4-COMMUNITY-POLICY.md", "Community policy", "Fixed-origin composition, complete conflict processing and frozen Member ballots.", "v4-community"],
  ["V4-COMMUNITY-SNAPSHOT.md", "Historical membership snapshot", "End-of-block eligibility checkpoints, population counts and legacy incompatibility.", "v4-snapshot-and-consent"],
  ["V4-COMMUNITY-CONSENT.md", "Admin association consent", "Exact request commitments, current Admin authorization and single-use consent.", "v4-snapshot-and-consent"],
  ["V4-SNAPSHOT-CREATION-CLIENT.md", "Snapshot Community client", "Factory-qualified Community creation, membership, provenance and recovery boundaries.", "v4-developers"],
  ["V4-PROTOCOL-REVENUE.md", "Commission and revenue routing", "Accepted-gross fees, immutable Treasury beneficiaries and separate collection/forwarding.", "v4-revenue"],
  ["V4-CONTRACT-ACCEPTANCE.md", "Contract acceptance", "Dated contract tests and invariant review, not independent audit or public browser evidence.", "v4-acceptance"],
  ["V4-KERNEL-SECURITY-REVIEW.md", "Kernel security review", "Escrow custody, credits, exact transfers, immutable authority and deadline assumptions.", "v4-delivery"],
  ["V4-JURY-SECURITY-REVIEW.md", "Jury security review", "Fixed rosters, proof-isolated ballots and permissionless majority execution.", "v4-jury"],
  ["V4-CLIENT-QA.md", "Client QA", "Dated browser, recovery and local indexer checks with their execution-environment limits.", "v4-developers"],
  ["V4-CONTROLLED-ROLLOUT.md", "Controlled Arc rollout", "Deployment order, runtime pins, receipt provenance and pre-deployment history.", "v4-contracts"],
  ["V4-FINAL-CANDIDATE.md", "Final candidate record", "Historical local acceptance and release gates; later status must be read separately.", "v4-acceptance"],
  ["V4-DEPENDENCY-DECISIONS-2026-12-10.md", "Dependency decisions", "Bounded Arc Testnet dependency exception; not clearance for mainnet or real funds.", "v4-acceptance"],
  ["V4-ARC-ACCEPTANCE.md", "Arc acceptance", "Public Organizer settlement versus local native-Arc-fork Jury/Community acceptance.", "v4-acceptance"],
].map(([file, title, summary, guide]) => ({file, title, summary, guide, slug:`source-${file.replace(/\.md$/, "").toLowerCase()}`}));

// Keep source bookmarks useful until a committed Core revision can be captured.
export const pendingV4SourceDocs = v4SourceGuides.map(({file, title, summary, guide, slug}) => ({
  slug, title:`V4 source: ${title}`, section:"Source guides", group:"V4 sponsored work",
  summary, tags:["v4", "source", file, title],
  content:`<p class="eyebrow">V4 / Source reference</p><h1>V4 source: ${title}</h1><p class="lead">${summary}</p>
<div class="callout warning"><strong>Source snapshot refresh pending.</strong> The generated Core snapshot predates V4. This landing page does not embed uncommitted source or claim a pinned V4 revision. The linked branch document can change; record its commit before relying on it for an integration.</div>
<h2>Read the specification in context</h2><p><a href="https://github.com/Tenyokj/bert-core-arc/blob/arc-usdc-migration/docs/${file}">Open ${file} in Core</a>. Dated local-only statements preserve earlier development stages; they are not current deployment status. The <a href="#${guide}">corresponding V4 handbook guide</a> explains the relevant public workflow and its limits.</p>
<h2>Current status and authority</h2><p>Use <a href="#v4-acceptance">12 December acceptance scope</a> to distinguish the completed public Organizer pilot from local Jury/Community tests. Use <a href="#v4-contracts">the Arc address and provenance guide</a> before any write. Source code explains behavior; it does not prove that an arbitrary deployed address uses that behavior. Frontend availability, contract deployment and a published GitHub release are separate claims.</p>`,
}));
