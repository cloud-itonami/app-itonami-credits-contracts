import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyBridgeAttestation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bridgeAddress: {
      displayName: 'BridgeAddress';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    bridgeCommitteeThreshold: {
      displayName: 'BridgeCommitteeThreshold';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    erc20TotalSupply: {
      displayName: 'Erc20TotalSupply';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastBridgeSyncTimestamp: {
      displayName: 'LastBridgeSyncTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    lockedEnBalance: {
      displayName: 'LockedEnBalance';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Records an independent bridge threshold committee attestation for a deposit or withdrawal, requiring a disjoint committee from the reserve threshold committee.
   */
  export interface Params {
    readonly bridgeAddress: ActionParam.PrimitiveType<'string'>;

    readonly bridgeCommitteeThreshold?: ActionParam.PrimitiveType<'integer'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly erc20TotalSupply: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastBridgeSyncTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly lockedEnBalance: ActionParam.PrimitiveType<'integer'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records an independent bridge threshold committee attestation for a deposit or withdrawal, requiring a disjoint committee from the reserve threshold committee.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyBridgeAttestation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyBridgeAttestation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records an independent bridge threshold committee attestation for a deposit or withdrawal, requiring a disjoint committee from the reserve threshold committee.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bridgeAddress
 * @param {ActionParam.PrimitiveType<"integer">} [bridgeCommitteeThreshold]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} erc20TotalSupply
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastBridgeSyncTimestamp]
 * @param {ActionParam.PrimitiveType<"integer">} lockedEnBalance
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyBridgeAttestation extends ActionDefinition<verifyBridgeAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyBridgeAttestation';
    description: 'Records an independent bridge threshold committee attestation for a deposit or withdrawal, requiring a disjoint committee from the reserve threshold committee.';
    displayName: 'Verify Bridge Attestation';
    modifiedEntities: {
      WrappedEnBridgeAccount: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyBridgeAttestation.ParamsDefinition;
    rid: 'ri.action.verify-bridge-attestation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-bridge-attestation';

    signatures: verifyBridgeAttestation.Signatures;
  };
  apiName: 'verifyBridgeAttestation';
  type: 'action';
  unsanitizedApiName: 'verify-bridge-attestation';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyBridgeAttestation: verifyBridgeAttestation = {
  apiName: 'verifyBridgeAttestation',
  type: 'action',
  unsanitizedApiName: 'verify-bridge-attestation',
  osdkMetadata: $osdkMetadata,
};
