export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2161" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-216-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.buildingarchitecturedesignpractice" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2161" as const;
export const ONTOLOGY_DISPLAY_NAME = "Building Architecture Design Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an independent building architect's design-support robot practice, covering design concepts, material specifications, code compliance, and sealed-drawing governance under ISCO-08" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/building-architecture-design-practice-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DesignConcept": "entityId",
  "MaterialSpecification": "entityId",
  "CodeComplianceAssessment": "entityId",
  "ProjectRecord": "entityId",
  "SealedDrawing": "entityId",
  "GovernorGate": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "generate-design-concept": {
    "objectType": "DesignConcept",
    "primaryKey": "entityId"
  },
  "submit-compliance-assessment": {
    "objectType": "CodeComplianceAssessment",
    "primaryKey": "entityId"
  },
  "approve-governor-gate": {
    "objectType": "GovernorGate",
    "primaryKey": "entityId"
  },
  "seal-drawing": {
    "objectType": "SealedDrawing",
    "primaryKey": "entityId"
  },
  "update-material-specification": {
    "objectType": "MaterialSpecification",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
