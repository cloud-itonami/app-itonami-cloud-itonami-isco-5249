import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateShelfInventory {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capacityUnits: {
      displayName: 'CapacityUnits';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentStock: {
      displayName: 'CurrentStock';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fulfillmentId: {
      displayName: 'FulfillmentId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastRestockedAt: {
      displayName: 'LastRestockedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    shelfId: {
      displayName: 'ShelfId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shelfLabel: {
      displayName: 'ShelfLabel';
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
   * Updates the current stock count and last restocked timestamp for a product shelf.
   */
  export interface Params {
    readonly capacityUnits: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentStock: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fulfillmentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastRestockedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly shelfId: ActionParam.PrimitiveType<'string'>;

    readonly shelfLabel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the current stock count and last restocked timestamp for a product shelf.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateShelfInventory.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateShelfInventory.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the current stock count and last restocked timestamp for a product shelf.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} capacityUnits
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} currentStock
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [fulfillmentId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRestockedAt]
 * @param {ActionParam.PrimitiveType<"string">} shelfId
 * @param {ActionParam.PrimitiveType<"string">} shelfLabel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateShelfInventory extends ActionDefinition<updateShelfInventory.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateShelfInventory';
    description: 'Updates the current stock count and last restocked timestamp for a product shelf.';
    displayName: 'Update Shelf Inventory';
    modifiedEntities: {
      ProductShelf: {
        created: true;
        modified: false;
      };
    };
    parameters: updateShelfInventory.ParamsDefinition;
    rid: 'ri.action.update-shelf-inventory';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-shelf-inventory';

    signatures: updateShelfInventory.Signatures;
  };
  apiName: 'updateShelfInventory';
  type: 'action';
  unsanitizedApiName: 'update-shelf-inventory';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateShelfInventory: updateShelfInventory = {
  apiName: 'updateShelfInventory',
  type: 'action',
  unsanitizedApiName: 'update-shelf-inventory',
  osdkMetadata: $osdkMetadata,
};
