import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateWrappedEnBridge {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activationTimestamp: {
      displayName: 'ActivationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    bridgeAccountDid: {
      displayName: 'BridgeAccountDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    bridgeThresholdCommitteeHash: {
      displayName: 'BridgeThresholdCommitteeHash';
      multiplicity: false;
      nullable: false;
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
    erc20TokenAddress: {
      displayName: 'Erc20TokenAddress';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    totalWrappedEn: {
      displayName: 'TotalWrappedEn';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Activate the FEVM bridge account for WrappedEN ERC-20 representation; deposit/withdrawal attestations require independent bridge threshold committee.
   */
  export interface Params {
    readonly activationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly bridgeAccountDid: ActionParam.PrimitiveType<'string'>;

    readonly bridgeThresholdCommitteeHash: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly erc20TokenAddress: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly totalWrappedEn?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activate the FEVM bridge account for WrappedEN ERC-20 representation; deposit/withdrawal attestations require independent bridge threshold committee.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateWrappedEnBridge.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateWrappedEnBridge.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Activate the FEVM bridge account for WrappedEN ERC-20 representation; deposit/withdrawal attestations require independent bridge threshold committee.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [activationTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} bridgeAccountDid
 * @param {ActionParam.PrimitiveType<"string">} bridgeThresholdCommitteeHash
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} erc20TokenAddress
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [totalWrappedEn]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateWrappedEnBridge extends ActionDefinition<activateWrappedEnBridge.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateWrappedEnBridge';
    description: 'Activate the FEVM bridge account for WrappedEN ERC-20 representation; deposit/withdrawal attestations require independent bridge threshold committee.';
    displayName: 'Activate WrappedEN Bridge';
    modifiedEntities: {
      WrappedEnBridgeAccount: {
        created: true;
        modified: false;
      };
    };
    parameters: activateWrappedEnBridge.ParamsDefinition;
    rid: 'ri.action.activate-wrapped-en-bridge';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-wrapped-en-bridge';

    signatures: activateWrappedEnBridge.Signatures;
  };
  apiName: 'activateWrappedEnBridge';
  type: 'action';
  unsanitizedApiName: 'activate-wrapped-en-bridge';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateWrappedEnBridge: activateWrappedEnBridge = {
  apiName: 'activateWrappedEnBridge',
  type: 'action',
  unsanitizedApiName: 'activate-wrapped-en-bridge',
  osdkMetadata: $osdkMetadata,
};
