import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordFulfillmentEvent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorId: {
      displayName: 'ActorId';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fulfilledAt: {
      displayName: 'FulfilledAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    fulfillmentId: {
      displayName: 'FulfillmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateId: {
      displayName: 'GateId';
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
    productSku: {
      displayName: 'ProductSku';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantityFulfilled: {
      displayName: 'QuantityFulfilled';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    requiresApproval: {
      displayName: 'RequiresApproval';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Creates a new fulfillment record capturing a product retrieval event performed by the sales-floor-assist robot.
   */
  export interface Params {
    readonly actorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fulfilledAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly fulfillmentId: ActionParam.PrimitiveType<'string'>;

    readonly gateId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly productSku: ActionParam.PrimitiveType<'string'>;

    readonly quantityFulfilled: ActionParam.PrimitiveType<'integer'>;

    readonly requiresApproval?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new fulfillment record capturing a product retrieval event performed by the sales-floor-assist robot.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordFulfillmentEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordFulfillmentEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new fulfillment record capturing a product retrieval event performed by the sales-floor-assist robot.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [actorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} fulfilledAt
 * @param {ActionParam.PrimitiveType<"string">} fulfillmentId
 * @param {ActionParam.PrimitiveType<"string">} [gateId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} productSku
 * @param {ActionParam.PrimitiveType<"integer">} quantityFulfilled
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresApproval]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordFulfillmentEvent extends ActionDefinition<recordFulfillmentEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordFulfillmentEvent';
    description: 'Creates a new fulfillment record capturing a product retrieval event performed by the sales-floor-assist robot.';
    displayName: 'Record Fulfillment Event';
    modifiedEntities: {
      FulfillmentRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordFulfillmentEvent.ParamsDefinition;
    rid: 'ri.action.record-fulfillment-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-fulfillment-event';

    signatures: recordFulfillmentEvent.Signatures;
  };
  apiName: 'recordFulfillmentEvent';
  type: 'action';
  unsanitizedApiName: 'record-fulfillment-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordFulfillmentEvent: recordFulfillmentEvent = {
  apiName: 'recordFulfillmentEvent',
  type: 'action',
  unsanitizedApiName: 'record-fulfillment-event',
  osdkMetadata: $osdkMetadata,
};
