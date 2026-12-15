import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SalesActor } from './SalesActor.js';
import type { ProductShelf } from './ProductShelf.js';
import type { GovernanceGate } from './GovernanceGate.js';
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

export namespace FulfillmentRecord {
  export type PropertyKeys =
    | 'actorId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'fulfilledAt'
    | 'fulfillmentId'
    | 'gateId'
    | 'governanceStatus'
    | 'productSku'
    | 'quantityFulfilled'
    | 'requiresApproval'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly executingActor: $SingleLinkAccessor<SalesActor>;
    readonly gatingGate: $SingleLinkAccessor<GovernanceGate>;
    readonly shelvesServed: ProductShelf.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActorId'
     */
    readonly actorId: $PropType['string'] | undefined;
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
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FulfilledAt'
     */
    readonly fulfilledAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FulfillmentId'
     */
    readonly fulfillmentId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'GateId'
     */
    readonly gateId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProductSku'
     */
    readonly productSku: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QuantityFulfilled'
     */
    readonly quantityFulfilled: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiresApproval'
     */
    readonly requiresApproval: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<FulfillmentRecord, FulfillmentRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FulfillmentRecord.Props = keyof FulfillmentRecord.Props,
  > = $Osdk.Instance<FulfillmentRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FulfillmentRecord.Props = keyof FulfillmentRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FulfillmentRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FulfillmentRecord';
  primaryKeyApiName: 'fulfillmentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FulfillmentRecord.ObjectSet;
    props: FulfillmentRecord.Props;
    linksType: FulfillmentRecord.Links;
    strictProps: FulfillmentRecord.StrictProps;
    requiredProps: 'fulfillmentId';
    apiName: 'FulfillmentRecord';
    description: 'A record of a product retrieval or fulfillment event performed by the sales-floor-assist robot.';
    displayName: 'Fulfillment Record';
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
      executingActor: $ObjectMetadata.Link<SalesActor, false>;
      gatingGate: $ObjectMetadata.Link<GovernanceGate, false>;
      shelvesServed: $ObjectMetadata.Link<ProductShelf, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'fulfillmentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActorId'
       */
      actorId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FulfilledAt'
       */
      fulfilledAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FulfillmentId'
       */
      fulfillmentId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GateId'
       */
      gateId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProductSku'
       */
      productSku: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QuantityFulfilled'
       */
      quantityFulfilled: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiresApproval'
       */
      requiresApproval: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.FulfillmentRecord';
    status: 'ACTIVE';
    titleProperty: 'fulfillmentId';
    type: 'object';
    visibility: undefined;
  };
}

export const FulfillmentRecord = {
  type: 'object',
  apiName: 'FulfillmentRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'fulfillmentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FulfillmentRecord',
  },
} satisfies FulfillmentRecord & { internalDoNotUseMetadata: { rid: string } } as FulfillmentRecord;
