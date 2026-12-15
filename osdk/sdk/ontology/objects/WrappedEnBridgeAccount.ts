import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SettlementCheckpoint } from './SettlementCheckpoint.js';
import type { EnAccountingUnit } from './EnAccountingUnit.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace WrappedEnBridgeAccount {
  export type PropertyKeys =
    | 'activationTimestamp'
    | 'bridgeAccountDid'
    | 'bridgeThresholdCommitteeHash'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'erc20TokenAddress'
    | 'executionMode'
    | 'governanceStatus'
    | 'totalWrappedEn'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly checkpoint: $SingleLinkAccessor<SettlementCheckpoint>;
    readonly enReserveUnits: EnAccountingUnit.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActivationTimestamp'
     */
    readonly activationTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BridgeAccountDid'
     */
    readonly bridgeAccountDid: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BridgeThresholdCommitteeHash'
     */
    readonly bridgeThresholdCommitteeHash: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Erc20TokenAddress'
     */
    readonly erc20TokenAddress: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalWrappedEn'
     */
    readonly totalWrappedEn: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<WrappedEnBridgeAccount, WrappedEnBridgeAccount.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WrappedEnBridgeAccount.Props = keyof WrappedEnBridgeAccount.Props,
  > = $Osdk.Instance<WrappedEnBridgeAccount, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WrappedEnBridgeAccount.Props = keyof WrappedEnBridgeAccount.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WrappedEnBridgeAccount extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WrappedEnBridgeAccount';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WrappedEnBridgeAccount.ObjectSet;
    props: WrappedEnBridgeAccount.Props;
    linksType: WrappedEnBridgeAccount.Links;
    strictProps: WrappedEnBridgeAccount.StrictProps;
    requiredProps: 'entityId';
    apiName: 'WrappedEnBridgeAccount';
    description: 'A dedicated ENGI bridge account holding positive EN locked for the WrappedEN ERC-20 representation; cannot represent negative balances or mint past reported locked-EN reserve.';
    displayName: 'WrappedEN Bridge Account';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      checkpoint: $ObjectMetadata.Link<SettlementCheckpoint, false>;
      enReserveUnits: $ObjectMetadata.Link<EnAccountingUnit, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActivationTimestamp'
       */
      activationTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BridgeAccountDid'
       */
      bridgeAccountDid: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BridgeThresholdCommitteeHash'
       */
      bridgeThresholdCommitteeHash: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Erc20TokenAddress'
       */
      erc20TokenAddress: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalWrappedEn'
       */
      totalWrappedEn: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.WrappedEnBridgeAccount';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const WrappedEnBridgeAccount = {
  type: 'object',
  apiName: 'WrappedEnBridgeAccount',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WrappedEnBridgeAccount',
  },
} satisfies WrappedEnBridgeAccount & { internalDoNotUseMetadata: { rid: string } } as WrappedEnBridgeAccount;
