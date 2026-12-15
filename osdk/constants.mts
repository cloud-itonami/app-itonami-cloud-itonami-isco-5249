export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-5249" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-524-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.generalsalesisco5249" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco5249" as const;
export const ONTOLOGY_DISPLAY_NAME = "Independent Sales Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an ISCO-08 5249 sales-floor-assist robot practice where a governor-gated actor manages product retrieval, restocking, and fulfillment records." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/general-sales-isco-5249-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SalesActor": "actorId",
  "SalesGovernor": "governorId",
  "ProductShelf": "shelfId",
  "FulfillmentRecord": "fulfillmentId",
  "GovernanceGate": "gateId"
} as const;
export const ACTION_BINDINGS = {
  "propose-restock-shelf": {
    "objectType": "SalesActor",
    "primaryKey": "actorId"
  },
  "approve-governance-gate": {
    "objectType": "GovernanceGate",
    "primaryKey": "gateId"
  },
  "record-fulfillment-event": {
    "objectType": "FulfillmentRecord",
    "primaryKey": "fulfillmentId"
  },
  "update-shelf-inventory": {
    "objectType": "ProductShelf",
    "primaryKey": "shelfId"
  },
  "deactivate-sales-actor": {
    "objectType": "SalesActor",
    "primaryKey": "actorId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
