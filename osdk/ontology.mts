import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-credits-contracts under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCreditParticipant = defineObject({
  apiName: "CreditParticipant",
  displayName: "Credit Participant",
  pluralDisplayName: "Credit Participants",
  description: "An identity (DID) that participates in ENGI mutual-credit exchanges; holds no privileged mint key and has no admin balance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didIdentifier: str(),
    webauthnCredentialHash: str(),
    enrollmentTimestamp: ts(),
    activeStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEnAccountingUnit = defineObject({
  apiName: "EnAccountingUnit",
  displayName: "EN Accounting Unit",
  pluralDisplayName: "EN Accounting Units",
  description: "An integer accounting unit created between participants when a real exchange is signed by both sides; not an ERC-20, has no owner, pays no interest.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    enBalance: int(),
    netSupplyDelta: int(),
    creationTimestamp: ts(),
    lockedReserveAmount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSignedTransferEvent = defineObject({
  apiName: "SignedTransferEvent",
  displayName: "Signed Transfer Event",
  pluralDisplayName: "Signed Transfer Events",
  description: "A cryptographically signed event representing a bilateral EN transfer; both parties sign the same event and (DID, nonce) can be consumed only once.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventNonce: str(),
    senderDid: str(),
    receiverDid: str(),
    enAmount: int(),
    signatureTimestamp: ts(),
    endorsementCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objValueflowProjection = defineObject({
  apiName: "ValueflowProjection",
  displayName: "Valueflow Projection",
  pluralDisplayName: "Valueflow Projections",
  description: "A read-only projection of ENGI events into the Valueflows action behaviour table; projection is not admission and does not alter the constitutional boundary.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flowType: str(),
    sourceEventId: str(),
    projectedTimestamp: ts(),
    immutableFlag: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSettlementCheckpoint = defineObject({
  apiName: "SettlementCheckpoint",
  displayName: "Settlement Checkpoint",
  pluralDisplayName: "Settlement Checkpoints",
  description: "An independently reported reserve checkpoint requiring a disjoint reserve threshold committee; used for FEVM bridge reserve verification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkpointNonce: str(),
    reserveThresholdCommitteeHash: str(),
    totalLockedEn: int(),
    checkpointTimestamp: ts(),
    verificationStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWrappedEnBridgeAccount = defineObject({
  apiName: "WrappedEnBridgeAccount",
  displayName: "WrappedEN Bridge Account",
  pluralDisplayName: "WrappedEN Bridge Accounts",
  description: "A dedicated ENGI bridge account holding positive EN locked for the WrappedEN ERC-20 representation; cannot represent negative balances or mint past reported locked-EN reserve.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bridgeAccountDid: str(),
    erc20TokenAddress: str(),
    bridgeThresholdCommitteeHash: str(),
    totalWrappedEn: int(),
    activationTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkParticipantTransferEvents = defineLink({
  apiName: "participantTransferEvents",
  one: {
    object: objCreditParticipant,
    metadata: {
      apiName: "transferEvents",
      displayName: "transferEvents",
      pluralDisplayName: "transferEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSignedTransferEvent,
    metadata: {
      apiName: "participant",
      displayName: "participant",
      pluralDisplayName: "participant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTransferValueflowProjections = defineLink({
  apiName: "transferValueflowProjections",
  one: {
    object: objSignedTransferEvent,
    metadata: {
      apiName: "valueflowProjections",
      displayName: "valueflowProjections",
      pluralDisplayName: "valueflowProjections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objValueflowProjection,
    metadata: {
      apiName: "sourceEvent",
      displayName: "sourceEvent",
      pluralDisplayName: "sourceEvent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkParticipantEnUnits = defineLink({
  apiName: "participantEnUnits",
  one: {
    object: objCreditParticipant,
    metadata: {
      apiName: "enUnits",
      displayName: "enUnits",
      pluralDisplayName: "enUnits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEnAccountingUnit,
    metadata: {
      apiName: "participant",
      displayName: "participant",
      pluralDisplayName: "participant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCheckpointBridgeAccounts = defineLink({
  apiName: "checkpointBridgeAccounts",
  one: {
    object: objSettlementCheckpoint,
    metadata: {
      apiName: "bridgeAccounts",
      displayName: "bridgeAccounts",
      pluralDisplayName: "bridgeAccounts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWrappedEnBridgeAccount,
    metadata: {
      apiName: "checkpoint",
      displayName: "checkpoint",
      pluralDisplayName: "checkpoint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBridgeAccountEnReserve = defineLink({
  apiName: "bridgeAccountEnReserve",
  one: {
    object: objWrappedEnBridgeAccount,
    metadata: {
      apiName: "enReserveUnits",
      displayName: "enReserveUnits",
      pluralDisplayName: "enReserveUnits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEnAccountingUnit,
    metadata: {
      apiName: "bridgeAccount",
      displayName: "bridgeAccount",
      pluralDisplayName: "bridgeAccount",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterParticipantIdentity = defineCreateObjectAction({
  objectType: objCreditParticipant,
  apiName: "register-participant-identity",
  displayName: "Register Participant Identity",
  description: "Register a new participant by DID and WebAuthn credential hash; no privileged mint key is assigned.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    didIdentifier: reqStr(),
    webauthnCredentialHash: reqStr(),
    enrollmentTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCreateSignedTransfer = defineCreateObjectAction({
  objectType: objSignedTransferEvent,
  apiName: "create-signed-transfer",
  displayName: "Create Signed Transfer",
  description: "Create a bilateral EN transfer event requiring both sender and receiver signatures; (DID, nonce) is consumed once.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventNonce: reqStr(),
    senderDid: reqStr(),
    receiverDid: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputeValueflowProjection = defineCreateObjectAction({
  objectType: objValueflowProjection,
  apiName: "compute-valueflow-projection",
  displayName: "Compute Valueflow Projection",
  description: "Project a signed transfer event into the Valueflows action behaviour table as a read-only, non-admitting projection.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flowType: reqStr(),
    sourceEventId: reqStr(),
    projectedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordSettlementCheckpoint = defineCreateObjectAction({
  objectType: objSettlementCheckpoint,
  apiName: "record-settlement-checkpoint",
  displayName: "Record Settlement Checkpoint",
  description: "Record an independently reported reserve checkpoint requiring a disjoint reserve threshold committee.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkpointNonce: reqStr(),
    reserveThresholdCommitteeHash: reqStr(),
    totalLockedEn: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateWrappedEnBridge = defineCreateObjectAction({
  objectType: objWrappedEnBridgeAccount,
  apiName: "activate-wrapped-en-bridge",
  displayName: "Activate WrappedEN Bridge",
  description: "Activate the FEVM bridge account for WrappedEN ERC-20 representation; deposit/withdrawal attestations require independent bridge threshold committee.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bridgeAccountDid: reqStr(),
    erc20TokenAddress: reqStr(),
    bridgeThresholdCommitteeHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
