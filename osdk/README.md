<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-credits-contracts — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-credits-contracts-v1`
- **Display Name**: ENGI Mutual-Credit Substrate
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `engiCreditsContractsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `engiCreditsContractsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 6 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CreditParticipant` (PK: `entityId`) — An identity registered on the ENGI substrate capable of creating and transferring EN accounting units. Participants hold no privileged mint key and are subject to the constitutiona
- `EnAccountingUnit` (PK: `entityId`) — An integer accounting unit created between participants when a real exchange is signed by both sides. EN is not an ERC-20, has no owner, pays no interest, and grants no governance
- `SignedTransferEvent` (PK: `entityId`) — A cryptographically signed bilateral transfer record that creates an equal debit and credit between two participants, preserving the zero-net-supply constitutional invariant.
- `SettlementCheckpoint` (PK: `entityId`) — An immutable checkpoint recording the state of the ENGI ledger at a specific block height or epoch, used for audit, replay, and cross-chain settlement verification.
- `ValueflowProjection` (PK: `entityId`) — A read-only projection of ENGI valueflows derived from the ws-valueflo-vocabulary action behaviour table. Projection is not admission and does not alter the constitutional boundary
- `WrappedEnBridgeAccount` (PK: `entityId`) — A dedicated ENGI bridge account holding positive EN locked for the WrappedEN ERC-20 representation on FEVM/EVM. Deposit and withdrawal attestations require an independent bridge th
