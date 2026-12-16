export const REPO_FULL_NAME = "cloud-itonami/app-itonami-credits-contracts" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-credits-contracts-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.engicreditscontracts" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCreditsContracts" as const;
export const ONTOLOGY_DISPLAY_NAME = "ENGI Mutual-Credit Substrate" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the ENGI decentralised mutual-credit protocol covering EN accounting units, participant identities, signed transfers, settlement checkpoints, valueflow projections, and the WrappedEN FEVM" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "engiCreditsContractsToRepositoryAnchor",
    "fromObject": "CreditParticipant",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "engiCreditsContractsToCanonicalParent",
    "fromObject": "CreditParticipant",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 6 as const;
export const SDK_PACKAGE_NAME = "@itonami/engi-credits-contracts-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CreditParticipant": "entityId",
  "EnAccountingUnit": "entityId",
  "SignedTransferEvent": "entityId",
  "SettlementCheckpoint": "entityId",
  "ValueflowProjection": "entityId",
  "WrappedEnBridgeAccount": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-participant-identity": {
    "objectType": "CreditParticipant",
    "primaryKey": "entityId"
  },
  "create-signed-transfer": {
    "objectType": "SignedTransferEvent",
    "primaryKey": "entityId"
  },
  "record-settlement-checkpoint": {
    "objectType": "SettlementCheckpoint",
    "primaryKey": "entityId"
  },
  "compute-valueflow-projection": {
    "objectType": "ValueflowProjection",
    "primaryKey": "entityId"
  },
  "activate-wrapped-en-bridge": {
    "objectType": "WrappedEnBridgeAccount",
    "primaryKey": "entityId"
  },
  "verify-bridge-attestation": {
    "objectType": "WrappedEnBridgeAccount",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
