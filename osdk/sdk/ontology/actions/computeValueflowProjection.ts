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
    flowType: {
      displayName: 'FlowType';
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
    immutableFlag: {
      displayName: 'ImmutableFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    projectedTimestamp: {
      displayName: 'ProjectedTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sourceEventId: {
      displayName: 'SourceEventId';
      multiplicity: false;
      nullable: false;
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
   * Project a signed transfer event into the Valueflows action behaviour table as a read-only, non-admitting projection.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flowType: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly immutableFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly projectedTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly sourceEventId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Project a signed transfer event into the Valueflows action behaviour table as a read-only, non-admitting projection.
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
 * Project a signed transfer event into the Valueflows action behaviour table as a read-only, non-admitting projection.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} flowType
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [immutableFlag]
 * @param {ActionParam.PrimitiveType<"timestamp">} projectedTimestamp
 * @param {ActionParam.PrimitiveType<"string">} sourceEventId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeValueflowProjection extends ActionDefinition<computeValueflowProjection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeValueflowProjection';
    description: 'Project a signed transfer event into the Valueflows action behaviour table as a read-only, non-admitting projection.';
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
