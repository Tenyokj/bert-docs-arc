<p align="center">
  <img src="https://img.shields.io/badge/version-BERT%20Docs-cddc39?style=for-the-badge&labelColor=171717" alt="BERT Docs" />
  <img src="https://img.shields.io/badge/docs-standalone-8bc34a?style=for-the-badge&labelColor=171717" alt="Standalone docs" />
  <img src="https://img.shields.io/badge/theme-day%20%2F%20night-f4d03f?style=for-the-badge&labelColor=171717" alt="Day and night theme" />
  <img src="https://img.shields.io/badge/domain-bertdao--docs.vercel.app-7cb342?style=for-the-badge&labelColor=171717" alt="bertdao-docs.vercel.app" />
</p>

<p align="center">
  <img src="./assets/bert-docs-banner.png" alt="BERT Docs banner" width="720" />
</p>

# BERT Docs

## Handbook And Documentation Site

The handbook combines task-oriented user guides, V2/V3/V4 integration guides and
version-pinned Solidity references. The site provides light/dark themes,
collapsible navigation, full-text search and copyable code examples. See
[DOCS-REDESIGN.md](./DOCS-REDESIGN.md) for scope and verification, and
[RELEASE-NOTES.md](./RELEASE-NOTES.md) for the documentation release.
This is independent of contract versions and does not upgrade onchain state.

```sh
node scripts/preview.mjs
# Open http://127.0.0.1:3200
node --test scripts/*.test.mjs
node scripts/browser-smoke.mjs
```

Browser checks reuse `@playwright/test` from the frontend checkout. Set
`BERT_FRONTEND_PACKAGE` to that checkout's absolute `package.json` path if needed.
Refresh the pinned reference with `BERT_CORE_PATH=/path/to/bert-core node
scripts/sync-reference.mjs`, then review the generated diff and rerun checks.
The generator rejects uncommitted changes in Core contracts/docs.

## Protocol scope

Standalone developer documentation portal for the **BERT** protocol. It
documents BERT V2.4 funding (retaining V2.3 grant rules), V3.2.1 Communities
(including earlier history), V4 sponsored requests, events, indexers, deployment
operations and the current Arc Testnet boundary without presenting testnet
behavior as a mainnet guarantee.

The retained BERT V2.3 grant reference documents target-backed proposals, immutable
milestone plans, 14-day pledge rounds, viable-winner selection, pull-based
refunds, progressive fees and backer-governed 20/40/40 escrow releases. It is
intentionally separate from V3 Community Treasury accounting and governance
rules.

V2.4 reference: the retained **V2.4 / Arc Testnet rollout** guides
documents transparent accounting, earned-fee revenue, fixed Treasury payees,
indexer semantics and release gates. FundingPool 2.0.0 and immutable Treasury
1.0.0 are deployed; V3.2.1 contracts are unchanged. The 2000-bps eligible-fee policy
is active since November 27, 2026, 10:03:38 UTC (block 74359134).
The public revenue pilot remains pending. Documentation publication and contract
deployment are separate; neither establishes completion of that pilot.

## V4 Arc Testnet Status (12 December 2026)

V4 sponsored work adds prefunded briefs, immutable 1-8-stage offers and isolated
delivery escrows with Organizer, Jury or snapshot Community decisions. The new
`V4 sponsored work` section covers user flows, readable documents, credits,
refunds/timeouts, membership/conflicts/Admin consent, contracts, indexing and
contributor integration. Prior V2/V3 guides and bookmarks remain available.

Infrastructure and the dedicated V4 Graph are deployed. Frontend PR63 is merged
at `5cb4f63796c1010e3dee3c3e18ec69be03ff360b`; production
`dpl_6HUgcxCW2JFVu9fEdP6y1aARobhu` is Ready at
[bertdao.vercel.app](https://bertdao.vercel.app/v4). The owner explicitly approved
main-site V4 signing on 12 December **only on Arc Testnet 5042002**, retaining
runtime/provenance, Factory and owner checks. Mainnet is unsupported.

The public Organizer pilot settled **1 test USDC = 0.776 executor + 0.024 Treasury
+ 0.20 refund**, with zero residual Request/Escrow/Router custody and credits at
the recorded block. Jury/Community acceptance is **local native Arc fork only**:
127 successful transactions, 39 checks, including corrections and no-quorum full
refunds. Public Jury/Community pilots were not performed; no further manual
pilots are required. These are not audit or mainnet-readiness claims.

V4 withholds **3% of accepted gross**, all earned commission to the existing
Treasury. This is distinct from V2.4's **20% share of eligible earned fees**.
V4 orders have no arbitration, global pause or emergency sweep. Community
association does not authorize spending CommunityTreasury or membership funds.

Core release evidence is merged. The refreshed source-reference snapshot pins
`bea29a6961af4f6620acaf5eb7fe2f847403c086` (12 December content correction).
The contract release tag remains `14e91be`; documentation edits do not move it. See Core
[`V4-ARC-TESTNET-RELEASE.md`](https://github.com/Tenyokj/bert-core-arc/blob/14e91bed3108de8c66aed19fc702d0b8a8950657/docs/V4-ARC-TESTNET-RELEASE.md)
and [`deployments/arc-testnet-v4.json`](https://github.com/Tenyokj/bert-core-arc/blob/14e91bed3108de8c66aed19fc702d0b8a8950657/deployments/arc-testnet-v4.json).
Docs deployment and the [V4 GitHub release](https://github.com/Tenyokj/bert-core-arc/releases/tag/v4.0.0)
are separate publication artifacts; preparing this tree does not publish them.

This folder is intentionally isolated from the main frontend so it can be:
- deployed as a separate static site
- maintained in its own repository
- maintained as the canonical technical reference for BERT integrators

## Current network policy

BERT is in active development on **Arc Testnet** (`5042002`). Contract
transactions are real testnet transactions, but test assets, balances, rewards
and outcomes have no monetary value.

Protected actions currently use explicitly labelled **Demo verification**. It
exercises the real frontend, backend signer and onchain `PoPVerifierUpgradeable`
path, but it is not proof of personhood and makes no Sybil-resistance claim.
Demo verification is testnet-only. A production World ID policy and mainnet
launch criteria will be documented only after they are finalized.

## Live domain

- `https://bertdao-docs.vercel.app`

## Whitepaper

The technical BERTDAO Protocol Whitepaper is available in the
[`whitepaper/`](./whitepaper/) directory as an editable HTML source and a
distribution PDF, revision **1.5.1**. It covers V2 Global Funding, V3 Communities,
V4 sponsored work, the Arc Testnet boundary, security assumptions, public
deployment registry, and mainnet readiness conditions.

## Repository map

| Resource | Purpose |
| --- | --- |
| [BERT dApp](https://bertdao.vercel.app) | Reference interface for V2, V3 Communities, V4 sponsored work and Arc Testnet Demo PoP. |
| [BERT Console](https://bertdao-console.vercel.app) | 0.2.0 Beta.0 read-only monitoring and GraphQL exploration; see the [console guide](https://bertdao-docs.vercel.app/#bert-console). |
| [Console source](https://github.com/Tenyokj/bert-console-arc) | Standalone Next.js console repository and contributor guide. |
| [Core contracts](https://github.com/Tenyokj/bert-core-arc) | Solidity contracts, deployment scripts and canonical deployment manifest. |
| [Frontend](https://github.com/Tenyokj/bert-front-arc) | Next.js dApp implementation. |
| [Backend](https://github.com/Tenyokj/bert-backend-arc) | Verification and testnet backend service. |
| [V2 subgraph](https://thegraph.com/studio/subgraph/bert-arc-testnet/) | Indexed V2 protocol history. |
| [V3.2 subgraph](https://thegraph.com/studio/subgraph/bert-v-3-1-arc-testnet/) | Indexed V3.1 and V3.2 Factories, Hubs, runtime modules and Treasury history. |
| [V4 subgraph](https://api.studio.thegraph.com/query/1742046/bert-v-4-arc-testnet/v4.0.0) | Separate sponsored-request events; observed coverage, not universal totals. |
| [Telegram](https://t.me/bertdao) | Official BERT community channel. |
| [YouTube](https://www.youtube.com/@bertdaoARC) | Official BERT video channel. |

## Local preview

```bash
cd bert-docs-old
python3 -m http.server 4040
```

Open:

- `http://localhost:4040`

Run all documentation checks with `node --test scripts/*.test.mjs`.
These validate routes, release boundaries and selected terms, not deployed state.

## What is inside

- `index.html` - docs app shell
- `assets/styles.css` - docs UI, theme system, layout
- `assets/docs-data.js` - combines the modular documentation pages
- `assets/content/` - page modules grouped by developer topic and protocol version
- `assets/app.js` - routing, search, theme toggle, in-page search jump
- `assets/banner.png` - docs brand banner
- `CNAME` - custom domain for static hosting
- `robots.txt` - crawler rules
- `sitemap.xml` - sitemap for indexing

## Documentation navigation

The site combines task-oriented handbook pages and deeper developer references:

- **Build with BERT**: architecture, client setup and integration conventions.
- **V4 sponsored work**: Organizer/Jury/Community flows, immutable evidence and
  delivery, independent snapshots, commission, deployed roots and acceptance scope.
- **BERT V2.3 / Contract reference**: conditional pledge flow, viable funding
  targets, immutable plans, backer milestones, refunds and lazy voter
  progression.
- **BERT V2.4 / Arc Testnet rollout**: transparent accounting, eligible earned
  fees, fixed Treasury beneficiaries, selected testnet terms and rollout gates.
- **BERT V3 / Contract reference**: Factory-created Communities, Hubs,
  Treasuries, validation, rounds and quorum-protected actions.
- **Infrastructure & operations**: Arc Testnet deployment registry, direct-read
  reference, RPC/subgraph operations, test matrix, Demo PoP and incident
  response.
- **Community pilot**: a read-only starting point for organizers, an optional
  guided testnet decision, and links to focused contributor tasks.

Use the command search (`Cmd/Ctrl + K`) to search titles, tags, summaries and
page content. Every code block has a copy control.

## Search behavior

Search checks:

- page title
- page summary
- full page text content
- section names and tags

When a developer opens a result:

- the matching page opens
- the page outline is regenerated from its headings

## SEO / indexing

This static docs site now includes:

- `robots.txt`
- `sitemap.xml`

For Google Search Console verification, place the verification file in the **root of `bert-docs`**, next to:

- `index.html`
- `CNAME`
- `robots.txt`
- `sitemap.xml`

Example:

- `bert-docs/google1234567890abcdef.html`

If Google gives you a meta-tag instead of a file, place it inside the `<head>` of `bert-docs/index.html`.

## Writing a page

Each entry in `assets/content/` exports an array of page objects with:

- `slug` - the stable hash route, for example `v3-overview`
- `section` - its left-navigation group
- `title`, `summary` and `tags` - searchable page metadata
- `content` - reviewed HTML rendered inside the documentation shell

The app assembles the left navigation, next/previous pager, heading outline and
client-side command search from those fields. Use onchain reads and deployment
artifacts as the authority for live values; never hard-code temporary testnet
addresses or balances as protocol facts.

## Contributing and security

Read [CONTRIBUTING.md](./CONTRIBUTING.md) for documentation, tester, frontend,
Solidity/security and community contribution paths. Public contributors can fork this repository and open pull requests. Direct
push access is restricted to repository maintainers. Keep documentation claims
grounded in deployed code and manifests; do not add secrets, private keys or
unverified contract addresses.

For a security issue, do not open a public issue or pull request. Use the
[private BERT Core advisory channel](https://github.com/Tenyokj/bert-core-arc/security/advisories/new).

## License

Documentation and repository source are published under [GPL-3.0](https://www.gnu.org/licenses/gpl-3.0.html).

## V3.2.1 deployment update (25 October 2026)

Current Factory: `0x23E023E0D8B3436319BC6e5e72615Bc7A0c6234E`, block `69044184`.
Graph version: `v3.2.1`; Studio slug remains `bert-v-3-1-arc-testnet`.
The site distinguishes new Manager 2.0.1 correction rules from historical immutable
Managers. See the [release record](https://github.com/Tenyokj/bert-core-arc/blob/arc-usdc-migration/docs/V3.2.1-ARC-TESTNET-RELEASE.md).
