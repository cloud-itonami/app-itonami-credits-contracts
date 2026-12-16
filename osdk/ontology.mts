import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCreditParticipant = defineObject({
  apiName: "CreditParticipant",
  displayName: "Credit Participant",
  pluralDisplayName: "Credit Participants",
  description: "An identity registered on the ENGI substrate capable of creating and transferring EN accounting units. Participants hold no privileged mint key and are subject to the constitutiona",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didIdentifier: str(),
    webauthnCredentialHash: str(),
    registrationTimestamp: ts(),
    identityActive: bool(),
    participantRole: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEnAccountingUnit = defineObject({
  apiName: "EnAccountingUnit",
  displayName: "EN Accounting Unit",
  pluralDisplayName: "EN Accounting Units",
  description: "An integer accounting unit created between participants when a real exchange is signed by both sides. EN is not an ERC-20, has no owner, pays no interest, and grants no governance",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    unitAmount: int(),
    originatingTransferId: str(),
    lockedReserveAmount: int(),
    lastUpdatedTimestamp: ts(),
    supplyNeutral: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSignedTransferEvent = defineObject({
  apiName: "SignedTransferEvent",
  displayName: "Signed Transfer Event",
  pluralDisplayName: "Signed Transfer Events",
  description: "A cryptographically signed bilateral transfer record that creates an equal debit and credit between two participants, preserving the zero-net-supply constitutional invariant.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    senderParticipantId: str(),
    receiverParticipantId: str(),
    transferAmount: int(),
    signatureDigest: str(),
    signedTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSettlementCheckpoint = defineObject({
  apiName: "SettlementCheckpoint",
  displayName: "Settlement Checkpoint",
  pluralDisplayName: "Settlement Checkpoints",
  description: "An immutable checkpoint recording the state of the ENGI ledger at a specific block height or epoch, used for audit, replay, and cross-chain settlement verification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkpointHeight: int(),
    totalEnCirculation: int(),
    lockedReserveTotal: int(),
    checkpointTimestamp: ts(),
    checkpointVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objValueflowProjection = defineObject({
  apiName: "ValueflowProjection",
  displayName: "Valueflow Projection",
  pluralDisplayName: "Valueflow Projections",
  description: "A read-only projection of ENGI valueflows derived from the ws-valueflo-vocabulary action behaviour table. Projection is not admission and does not alter the constitutional boundary",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectionSourceId: str(),
    projectedFlowAmount: dbl(),
    flowCategory: str(),
    projectionTimestamp: ts(),
    projectionIsReadonly: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWrappedEnBridgeAccount = defineObject({
  apiName: "WrappedEnBridgeAccount",
  displayName: "WrappedEN Bridge Account",
  pluralDisplayName: "WrappedEN Bridge Accounts",
  description: "A dedicated ENGI bridge account holding positive EN locked for the WrappedEN ERC-20 representation on FEVM/EVM. Deposit and withdrawal attestations require an independent bridge th",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bridgeAddress: str(),
    lockedEnBalance: int(),
    erc20TotalSupply: int(),
    bridgeCommitteeThreshold: int(),
    lastBridgeSyncTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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

export const linkTransferEnUnits = defineLink({
  apiName: "transferEnUnits",
  one: {
    object: objSignedTransferEvent,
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
      apiName: "originatingTransfer",
      displayName: "originatingTransfer",
      pluralDisplayName: "originatingTransfer",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCheckpointSettlementRecords = defineLink({
  apiName: "checkpointSettlementRecords",
  one: {
    object: objSettlementCheckpoint,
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
      apiName: "sourceCheckpoint",
      displayName: "sourceCheckpoint",
      pluralDisplayName: "sourceCheckpoint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBridgeAccountLockedUnits = defineLink({
  apiName: "bridgeAccountLockedUnits",
  one: {
    object: objWrappedEnBridgeAccount,
    metadata: {
      apiName: "lockedEnUnits",
      displayName: "lockedEnUnits",
      pluralDisplayName: "lockedEnUnits",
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

export const linkParticipantBridgeAttestations = defineLink({
  apiName: "participantBridgeAttestations",
  one: {
    object: objCreditParticipant,
    metadata: {
      apiName: "bridgeAttestations",
      displayName: "bridgeAttestations",
      pluralDisplayName: "bridgeAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWrappedEnBridgeAccount,
    metadata: {
      apiName: "attestingParticipant",
      displayName: "attestingParticipant",
      pluralDisplayName: "attestingParticipant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "engiCreditsContractsToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "engiCreditsContractsGovernedRecords",
      displayName: "engiCreditsContractsGovernedRecords",
      pluralDisplayName: "engiCreditsContractsGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCreditParticipant,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "engiCreditsContractsToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "engiCreditsContractsDomainItems",
      displayName: "engiCreditsContractsDomainItems",
      pluralDisplayName: "engiCreditsContractsDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCreditParticipant,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterParticipantIdentity = defineCreateObjectAction({
  objectType: objCreditParticipant,
  apiName: "register-participant-identity",
  displayName: "Register Participant Identity",
  description: "Registers a new participant identity on the ENGI substrate with a DID and WebAuthn credential, activating the participant for bilateral EN transfers.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    didIdentifier: reqStr(),
    webauthnCredentialHash: reqStr(),
    registrationTimestamp: reqTs(),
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
  description: "Creates a cryptographically signed bilateral transfer event between two participants, enforcing the equal debit/credit invariant and zero-net-supply constitutional boundary.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    senderParticipantId: reqStr(),
    receiverParticipantId: reqStr(),
    transferAmount: reqInt(),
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
  description: "Records an immutable settlement checkpoint at a given block height, capturing total EN circulation and locked reserve state for audit and replay verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkpointHeight: reqInt(),
    totalEnCirculation: reqInt(),
    lockedReserveTotal: reqInt(),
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
  description: "Computes a read-only valueflow projection from the ws-valueflo-vocabulary action behaviour table seeded by a settlement checkpoint or journal entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    projectionSourceId: reqStr(),
    projectedFlowAmount: reqDbl(),
    flowCategory: reqStr(),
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
  description: "Activates the WrappedEN FEVM/EVM bridge account by locking positive EN into the dedicated bridge reserve and deploying the ERC-20 representation contract.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bridgeAddress: reqStr(),
    lockedEnBalance: reqInt(),
    erc20TotalSupply: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyBridgeAttestation = defineCreateObjectAction({
  objectType: objWrappedEnBridgeAccount,
  apiName: "verify-bridge-attestation",
  displayName: "Verify Bridge Attestation",
  description: "Records an independent bridge threshold committee attestation for a deposit or withdrawal, requiring a disjoint committee from the reserve threshold committee.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bridgeAddress: reqStr(),
    lockedEnBalance: reqInt(),
    erc20TotalSupply: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
