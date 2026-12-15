import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-5249 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSalesActor = defineObject({
  apiName: "SalesActor",
  displayName: "Sales Actor",
  pluralDisplayName: "Sales Actors",
  description: "The actor entity that proposes actions on the sales floor and manages fulfillment workflows under governor oversight.",
  primaryKeyPropertyApiName: "actorId",
  titlePropertyApiName: "actorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    actorId: str(),
    actorName: str(),
    actorRole: str(),
    activeStatus: bool(),
    lastActiveAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSalesGovernor = defineObject({
  apiName: "SalesGovernor",
  displayName: "Sales Governor",
  pluralDisplayName: "Sales Governors",
  description: "The independent governance entity that gates high-risk or safety-critical actions proposed by sales actors.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    governorName: str(),
    governanceLevel: str(),
    enforcementEnabled: bool(),
    lastPolicyUpdateAt: ts(),
    actorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductShelf = defineObject({
  apiName: "ProductShelf",
  displayName: "Product Shelf",
  pluralDisplayName: "Product Shelfs",
  description: "A physical shelf or display area in the sales floor that holds products and requires restocking.",
  primaryKeyPropertyApiName: "shelfId",
  titlePropertyApiName: "shelfId",
  implementsInterfaces: interfaceMapping,
  properties: {
    shelfId: str(),
    shelfLabel: str(),
    capacityUnits: int(),
    currentStock: int(),
    lastRestockedAt: ts(),
    fulfillmentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFulfillmentRecord = defineObject({
  apiName: "FulfillmentRecord",
  displayName: "Fulfillment Record",
  pluralDisplayName: "Fulfillment Records",
  description: "A record of a product retrieval or fulfillment event performed by the sales-floor-assist robot.",
  primaryKeyPropertyApiName: "fulfillmentId",
  titlePropertyApiName: "fulfillmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    fulfillmentId: str(),
    productSku: str(),
    quantityFulfilled: int(),
    fulfilledAt: ts(),
    requiresApproval: bool(),
    actorId: str(),
    gateId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceGate = defineObject({
  apiName: "GovernanceGate",
  displayName: "Governance Gate",
  pluralDisplayName: "Governance Gates",
  description: "A gate entry that records whether a proposed action was approved or denied by the sales governor.",
  primaryKeyPropertyApiName: "gateId",
  titlePropertyApiName: "gateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    gateId: str(),
    actionType: str(),
    decisionOutcome: str(),
    decidedAt: ts(),
    riskScore: dbl(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkActorProposesToGovernor = defineLink({
  apiName: "actorProposesToGovernor",
  one: {
    object: objSalesActor,
    metadata: {
      apiName: "governorOversight",
      displayName: "governorOversight",
      pluralDisplayName: "governorOversight",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSalesGovernor,
    metadata: {
      apiName: "proposingActors",
      displayName: "proposingActors",
      pluralDisplayName: "proposingActors",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "actorId",
});

export const linkActorExecutesFulfillment = defineLink({
  apiName: "actorExecutesFulfillment",
  one: {
    object: objSalesActor,
    metadata: {
      apiName: "fulfillmentRecords",
      displayName: "fulfillmentRecords",
      pluralDisplayName: "fulfillmentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFulfillmentRecord,
    metadata: {
      apiName: "executingActor",
      displayName: "executingActor",
      pluralDisplayName: "executingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "actorId",
});

export const linkFulfillmentTargetsShelf = defineLink({
  apiName: "fulfillmentTargetsShelf",
  one: {
    object: objFulfillmentRecord,
    metadata: {
      apiName: "shelvesServed",
      displayName: "shelvesServed",
      pluralDisplayName: "shelvesServed",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductShelf,
    metadata: {
      apiName: "servingFulfillments",
      displayName: "servingFulfillments",
      pluralDisplayName: "servingFulfillments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "fulfillmentId",
});

export const linkGovernorReviewsGate = defineLink({
  apiName: "governorReviewsGate",
  one: {
    object: objSalesGovernor,
    metadata: {
      apiName: "gateEntries",
      displayName: "gateEntries",
      pluralDisplayName: "gateEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceGate,
    metadata: {
      apiName: "reviewingGovernor",
      displayName: "reviewingGovernor",
      pluralDisplayName: "reviewingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkGateLinkedToFulfillment = defineLink({
  apiName: "gateLinkedToFulfillment",
  one: {
    object: objGovernanceGate,
    metadata: {
      apiName: "relatedFulfillments",
      displayName: "relatedFulfillments",
      pluralDisplayName: "relatedFulfillments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFulfillmentRecord,
    metadata: {
      apiName: "gatingGate",
      displayName: "gatingGate",
      pluralDisplayName: "gatingGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "gateId",
});

export const actionProposeRestockShelf = defineCreateObjectAction({
  objectType: objSalesActor,
  apiName: "propose-restock-shelf",
  displayName: "Propose Shelf Restock",
  description: "Allows a sales actor to propose a restocking action for a product shelf, which is then routed through the governance gate.",
  status: "active",
  parameterConfiguration: {
    actorId: reqStr(),
    actorName: reqStr(),
    actorRole: reqStr(),
    activeStatus: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernanceGate = defineCreateObjectAction({
  objectType: objGovernanceGate,
  apiName: "approve-governance-gate",
  displayName: "Approve Governance Gate",
  description: "Allows the sales governor to approve a pending governance gate entry, permitting the associated action to proceed.",
  status: "active",
  parameterConfiguration: {
    gateId: reqStr(),
    actionType: reqStr(),
    decisionOutcome: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordFulfillmentEvent = defineCreateObjectAction({
  objectType: objFulfillmentRecord,
  apiName: "record-fulfillment-event",
  displayName: "Record Fulfillment Event",
  description: "Creates a new fulfillment record capturing a product retrieval event performed by the sales-floor-assist robot.",
  status: "active",
  parameterConfiguration: {
    fulfillmentId: reqStr(),
    productSku: reqStr(),
    quantityFulfilled: reqInt(),
    fulfilledAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateShelfInventory = defineCreateObjectAction({
  objectType: objProductShelf,
  apiName: "update-shelf-inventory",
  displayName: "Update Shelf Inventory",
  description: "Updates the current stock count and last restocked timestamp for a product shelf.",
  status: "active",
  parameterConfiguration: {
    shelfId: reqStr(),
    shelfLabel: reqStr(),
    capacityUnits: reqInt(),
    currentStock: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateSalesActor = defineCreateObjectAction({
  objectType: objSalesActor,
  apiName: "deactivate-sales-actor",
  displayName: "Deactivate Sales Actor",
  description: "Sets the active status of a sales actor to false, halting further action proposals.",
  status: "active",
  parameterConfiguration: {
    actorId: reqStr(),
    actorName: reqStr(),
    actorRole: reqStr(),
    activeStatus: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
