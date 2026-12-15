export const REPO_FULL_NAME = "cloud-itonami/app-itonami-credits-contracts" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-credits-contracts-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.engicreditsubstrate" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCreditsContracts" as const;
export const ONTOLOGY_DISPLAY_NAME = "ENGI Mutual-Credit Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the ENGI decentralised mutual-credit substrate covering EN accounting units, signed transfer events, valueflow projections, settlement checkpoints, and the WrappedEN FEVM bridge." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/engi-credit-substrate-osdk/1" as const;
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
  "ValueflowProjection": "entityId",
  "SettlementCheckpoint": "entityId",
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
  "compute-valueflow-projection": {
    "objectType": "ValueflowProjection",
    "primaryKey": "entityId"
  },
  "record-settlement-checkpoint": {
    "objectType": "SettlementCheckpoint",
    "primaryKey": "entityId"
  },
  "activate-wrapped-en-bridge": {
    "objectType": "WrappedEnBridgeAccount",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
