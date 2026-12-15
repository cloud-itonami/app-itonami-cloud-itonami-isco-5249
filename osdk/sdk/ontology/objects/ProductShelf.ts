import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FulfillmentRecord } from './FulfillmentRecord.js';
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

export namespace ProductShelf {
  export type PropertyKeys =
    | 'capacityUnits'
    | 'createdAt'
    | 'currentStock'
    | 'egressPermitted'
    | 'executionMode'
    | 'fulfillmentId'
    | 'governanceStatus'
    | 'lastRestockedAt'
    | 'shelfId'
    | 'shelfLabel'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly servingFulfillments: $SingleLinkAccessor<FulfillmentRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CapacityUnits'
     */
    readonly capacityUnits: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CurrentStock'
     */
    readonly currentStock: $PropType['integer'] | undefined;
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
     *   display name: 'FulfillmentId'
     */
    readonly fulfillmentId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastRestockedAt'
     */
    readonly lastRestockedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShelfId'
     */
    readonly shelfId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ShelfLabel'
     */
    readonly shelfLabel: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ProductShelf, ProductShelf.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProductShelf.Props = keyof ProductShelf.Props,
  > = $Osdk.Instance<ProductShelf, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProductShelf.Props = keyof ProductShelf.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProductShelf extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProductShelf';
  primaryKeyApiName: 'shelfId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProductShelf.ObjectSet;
    props: ProductShelf.Props;
    linksType: ProductShelf.Links;
    strictProps: ProductShelf.StrictProps;
    requiredProps: 'shelfId';
    apiName: 'ProductShelf';
    description: 'A physical shelf or display area in the sales floor that holds products and requires restocking.';
    displayName: 'Product Shelf';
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
      servingFulfillments: $ObjectMetadata.Link<FulfillmentRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'shelfId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CapacityUnits'
       */
      capacityUnits: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CurrentStock'
       */
      currentStock: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'FulfillmentId'
       */
      fulfillmentId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastRestockedAt'
       */
      lastRestockedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShelfId'
       */
      shelfId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShelfLabel'
       */
      shelfLabel: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ProductShelf';
    status: 'ACTIVE';
    titleProperty: 'shelfId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProductShelf = {
  type: 'object',
  apiName: 'ProductShelf',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'shelfId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProductShelf',
  },
} satisfies ProductShelf & { internalDoNotUseMetadata: { rid: string } } as ProductShelf;
