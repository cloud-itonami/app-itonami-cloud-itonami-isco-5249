import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deactivateSalesActor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeStatus: {
      displayName: 'ActiveStatus';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    actorId: {
      displayName: 'ActorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    actorName: {
      displayName: 'ActorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    actorRole: {
      displayName: 'ActorRole';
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
    lastActiveAt: {
      displayName: 'LastActiveAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Sets the active status of a sales actor to false, halting further action proposals.
   */
  export interface Params {
    readonly activeStatus: ActionParam.PrimitiveType<'boolean'>;

    readonly actorId: ActionParam.PrimitiveType<'string'>;

    readonly actorName: ActionParam.PrimitiveType<'string'>;

    readonly actorRole: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastActiveAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets the active status of a sales actor to false, halting further action proposals.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deactivateSalesActor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deactivateSalesActor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets the active status of a sales actor to false, halting further action proposals.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} activeStatus
 * @param {ActionParam.PrimitiveType<"string">} actorId
 * @param {ActionParam.PrimitiveType<"string">} actorName
 * @param {ActionParam.PrimitiveType<"string">} actorRole
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastActiveAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deactivateSalesActor extends ActionDefinition<deactivateSalesActor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivateSalesActor';
    description: 'Sets the active status of a sales actor to false, halting further action proposals.';
    displayName: 'Deactivate Sales Actor';
    modifiedEntities: {
      SalesActor: {
        created: true;
        modified: false;
      };
    };
    parameters: deactivateSalesActor.ParamsDefinition;
    rid: 'ri.action.deactivate-sales-actor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deactivate-sales-actor';

    signatures: deactivateSalesActor.Signatures;
  };
  apiName: 'deactivateSalesActor';
  type: 'action';
  unsanitizedApiName: 'deactivate-sales-actor';
  osdkMetadata: typeof $osdkMetadata;
}

export const deactivateSalesActor: deactivateSalesActor = {
  apiName: 'deactivateSalesActor',
  type: 'action',
  unsanitizedApiName: 'deactivate-sales-actor',
  osdkMetadata: $osdkMetadata,
};
