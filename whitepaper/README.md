# BERTDAO Protocol Whitepaper

This directory contains the editable, print-ready source for the BERTDAO Protocol
Whitepaper.

## Files

- `BERTDAO-Protocol-Whitepaper.html` - canonical editable source and browser-readable version.
- `BERTDAO-Protocol-Whitepaper.pdf` - generated distribution copy.

## Scope and status

Document revision **1.5.1 (12 December 2026)** corrects the introductory scope,
three-layer architecture diagram and deployment-appendix labels. It preserves
the V4 functionality and acceptance scope introduced in **1.5.0**:
deployed V4 Sponsored Requests,
Organizer/Jury/Community policies, full historical membership, milestone delivery,
3% accepted-gross fees, immutable-order trust limits and explicit public-versus-fork
acceptance. The main client is published on Arc Testnet; public Jury/Community
pilots were not performed. This is not an audit or mainnet approval.

Previous revision **1.4.2 (27 November 2026)** records the installed V2.4 contracts,
verified V2 Graph/client rollout and activated 2000-bps eligible-fee policy.
Activation is confirmed at block74359134, 2026-11-27 10:03:38 UTC; the public
revenue pilot and independent audit remain outstanding. V3.2.1 contracts are
unchanged. The sole payee has 100% of Treasury receipts, not pool custody.
Revision 1.4.0 described the earlier source candidate; it is not current live status.
Publication follows the reviewed documentation PR and its deployment.

Previous revision **1.3.2 (25 October 2026)** included deployed V3.2.1 infrastructure,
graph v3.2.1 and Manager 2.0.1's correction-deadline fix. The HTML source and PDF
are updated together. The [receipt-backed release record](https://github.com/Tenyokj/bert-core-arc/blob/arc-usdc-migration/docs/V3.2.1-ARC-TESTNET-RELEASE.md)
remains the operational authority for addresses and immutable-instance boundaries.

The paper documents V4 alongside the V2.4 treasury rollout with retained V2.3 grant rules and the modular BERT V3.2.1
Community Layer deployed on Arc Testnet with internal automated tests. Broader
manual E2E testing and independent security review remain outstanding. V2.3 uses refundable,
idea-specific pledges and winning-backer-governed 20/40/40 milestones; V3.2
uses isolated Community Treasuries, focused runtime modules and
supporter-governed 20/40/40 execution plans. It distinguishes real testnet
execution from planned mainnet behavior, including the fact that Demo
verification is not a proof-of-personhood system.

It must be updated when a material protocol change, deployment change, audit,
or mainnet policy decision occurs. Contract source and the current deployment
manifest remain the authority for live values.

Document revision 1.3.2 distinguishes original deployed V3.1 from the V3.2 payment
policy retained by **V3.2.1 deployed on Arc Testnet on 25 October 2026** (Manager 2.0.1): execution-recipient review
exclusion, fresh Admin quorum for all 20/40/40 payments, seven-active-day
authorization/payment expiry and refunds of the whole unpaid execution budget.
The PDF and HTML now both include this section. The deployment appendix records current V3.2.1 addresses and receipt-backed anchors,
while retaining historical V3.1 and V3.2.0 release evidence. A dedicated correction
section explains rejection time + 48-hour cooldown + configured proof duration,
non-extendable reopening and permissionless expiry of abandoned cooldowns.
Existing immutable Managers are not upgraded; no new public pilot or independent
audit is claimed. V2 remains unchanged.

V2, V3 and V4 remain separate parts of **one** whitepaper, not independently
versioned papers. Legacy V2 round policy, exact V3 review thresholds, Demo PoP
limitations and outstanding manual E2E/independent audit remain explicit.

See the [quorum specification](https://github.com/Tenyokj/bert-core-arc/blob/arc-usdc-migration/docs/V3.2-TRANCHE-QUORUM.md)
and [self-review record](https://github.com/Tenyokj/bert-core-arc/blob/arc-usdc-migration/docs/V3.1-SELF-REVIEW-FIX.md)
before claiming that a particular Community uses the new behavior.

## Generating the PDF locally

On macOS with Google Chrome installed:

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless --disable-gpu --no-pdf-header-footer \
  --print-to-pdf="$PWD/whitepaper/BERTDAO-Protocol-Whitepaper.pdf" \
  "file://$PWD/whitepaper/BERTDAO-Protocol-Whitepaper.html"
```

The source uses A4 print styling. Review the generated PDF before publishing.

The installed V2.4 implementation changes executable
FundingPool behavior and therefore is not merely a NatSpec correction. Layer
versions, individual contract versions and this paper's document revision are
separate scopes; a document revision is not a deployed contract release.
