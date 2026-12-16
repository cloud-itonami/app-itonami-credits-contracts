import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computeValueflowProjection {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    flowCategory: {
      displayName: 'FlowCategory';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    projectedFlowAmount: {
      displayName: 'ProjectedFlowAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    projectionIsReadonly: {
      displayName: 'ProjectionIsReadonly';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    projectionSourceId: {
      displayName: 'ProjectionSourceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    projectionTimestamp: {
      displayName: 'ProjectionTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Computes a read-only valueflow projection from the ws-valueflo-vocabulary action behaviour table seeded by a settlement checkpoint or journal entry.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flowCategory: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly projectedFlowAmount: ActionParam.PrimitiveType<'double'>;

    readonly projectionIsReadonly?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly projectionSourceId: ActionParam.PrimitiveType<'string'>;

    readonly projectionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Computes a read-only valueflow projection from the ws-valueflo-vocabulary action behaviour table seeded by a settlement checkpoint or journal entry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computeValueflowProjection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computeValueflowProjection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Computes a read-only valueflow projection from the ws-valueflo-vocabulary action behaviour table seeded by a settlement checkpoint or journal entry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} flowCategory
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} projectedFlowAmount
 * @param {ActionParam.PrimitiveType<"boolean">} [projectionIsReadonly]
 * @param {ActionParam.PrimitiveType<"string">} projectionSourceId
 * @param {ActionParam.PrimitiveType<"timestamp">} [projectionTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeValueflowProjection extends ActionDefinition<computeValueflowProjection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeValueflowProjection';
    description: 'Computes a read-only valueflow projection from the ws-valueflo-vocabulary action behaviour table seeded by a settlement checkpoint or journal entry.';
    displayName: 'Compute Valueflow Projection';
    modifiedEntities: {
      ValueflowProjection: {
        created: true;
        modified: false;
      };
    };
    parameters: computeValueflowProjection.ParamsDefinition;
    rid: 'ri.action.compute-valueflow-projection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-valueflow-projection';

    signatures: computeValueflowProjection.Signatures;
  };
  apiName: 'computeValueflowProjection';
  type: 'action';
  unsanitizedApiName: 'compute-valueflow-projection';
  osdkMetadata: typeof $osdkMetadata;
}

export const computeValueflowProjection: computeValueflowProjection = {
  apiName: 'computeValueflowProjection',
  type: 'action',
  unsanitizedApiName: 'compute-valueflow-projection',
  osdkMetadata: $osdkMetadata,
};
