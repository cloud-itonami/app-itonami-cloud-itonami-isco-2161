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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-2161 under ADR-2608130100 and ADR-0093.",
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

export const objDesignConcept = defineObject({
  apiName: "DesignConcept",
  displayName: "Design Concept",
  pluralDisplayName: "Design Concepts",
  description: "A robot-prepared design concept for a building project, including spatial layout, form, and structural intent.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectName: str(),
    conceptVersion: int(),
    designBrief: str(),
    structuralSpan: dbl(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaterialSpecification = defineObject({
  apiName: "MaterialSpecification",
  displayName: "Material Specification",
  pluralDisplayName: "Material Specifications",
  description: "A robot-prepared specification for building materials, including grade, sourcing, and sustainability metrics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    materialName: str(),
    grade: str(),
    unitCost: dbl(),
    sustainabilityScore: dbl(),
    isSubstitute: bool(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCodeComplianceAssessment = defineObject({
  apiName: "CodeComplianceAssessment",
  displayName: "Code Compliance Assessment",
  pluralDisplayName: "Code Compliance Assessments",
  description: "A robot-generated assessment of a design against building codes and regulatory requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdiction: str(),
    codeSection: str(),
    complianceStatus: str(),
    riskLevel: int(),
    requiresSeal: bool(),
    assessedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProjectRecord = defineObject({
  apiName: "ProjectRecord",
  displayName: "Project Record",
  pluralDisplayName: "Project Records",
  description: "The practice's own project record, tracking engagement, milestones, and deliverables for a building project.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectTitle: str(),
    siteAddress: str(),
    budgetEstimate: dbl(),
    isActive: bool(),
    startDate: ts(),
    targetCompletion: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSealedDrawing = defineObject({
  apiName: "SealedDrawing",
  displayName: "Sealed Drawing",
  pluralDisplayName: "Sealed Drawings",
  description: "A final construction drawing bearing the licensed architect's professional seal. Only the architect may produce these.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    drawingNumber: str(),
    sheetCount: int(),
    sealDate: ts(),
    isStamped: bool(),
    revisionCount: int(),
    issuedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorGate = defineObject({
  apiName: "GovernorGate",
  displayName: "Governor Gate",
  pluralDisplayName: "Governor Gates",
  description: "An Architecture Governor gate record that tracks approval or rejection of robot-proposed actions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateLevel: str(),
    decision: str(),
    rationale: str(),
    isSafetyCritical: bool(),
    decidedAt: ts(),
    escalationCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProjectHasDesignConcepts = defineLink({
  apiName: "projectHasDesignConcepts",
  one: {
    object: objProjectRecord,
    metadata: {
      apiName: "designConcepts",
      displayName: "designConcepts",
      pluralDisplayName: "designConcepts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDesignConcept,
    metadata: {
      apiName: "projectRecord",
      displayName: "projectRecord",
      pluralDisplayName: "projectRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDesignConceptUsesMaterial = defineLink({
  apiName: "designConceptUsesMaterial",
  one: {
    object: objDesignConcept,
    metadata: {
      apiName: "materialSpecifications",
      displayName: "materialSpecifications",
      pluralDisplayName: "materialSpecifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterialSpecification,
    metadata: {
      apiName: "designConcept",
      displayName: "designConcept",
      pluralDisplayName: "designConcept",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDesignConceptAssessedForCompliance = defineLink({
  apiName: "designConceptAssessedForCompliance",
  one: {
    object: objDesignConcept,
    metadata: {
      apiName: "complianceAssessments",
      displayName: "complianceAssessments",
      pluralDisplayName: "complianceAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCodeComplianceAssessment,
    metadata: {
      apiName: "designConcept",
      displayName: "designConcept",
      pluralDisplayName: "designConcept",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectProducesSealedDrawings = defineLink({
  apiName: "projectProducesSealedDrawings",
  one: {
    object: objProjectRecord,
    metadata: {
      apiName: "sealedDrawings",
      displayName: "sealedDrawings",
      pluralDisplayName: "sealedDrawings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSealedDrawing,
    metadata: {
      apiName: "projectRecord",
      displayName: "projectRecord",
      pluralDisplayName: "projectRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorGateReviewsAction = defineLink({
  apiName: "governorGateReviewsAction",
  one: {
    object: objGovernorGate,
    metadata: {
      apiName: "reviewedConcepts",
      displayName: "reviewedConcepts",
      pluralDisplayName: "reviewedConcepts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDesignConcept,
    metadata: {
      apiName: "governorGate",
      displayName: "governorGate",
      pluralDisplayName: "governorGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionGenerateDesignConcept = defineCreateObjectAction({
  objectType: objDesignConcept,
  apiName: "generate-design-concept",
  displayName: "Generate Design Concept",
  description: "Robot generates a new design concept for a project based on the brief and constraints.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    projectName: reqStr(),
    conceptVersion: reqInt(),
    designBrief: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitComplianceAssessment = defineCreateObjectAction({
  objectType: objCodeComplianceAssessment,
  apiName: "submit-compliance-assessment",
  displayName: "Submit Compliance Assessment",
  description: "Robot submits a building-code compliance assessment against a design concept.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdiction: reqStr(),
    codeSection: reqStr(),
    complianceStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorGate = defineCreateObjectAction({
  objectType: objGovernorGate,
  apiName: "approve-governor-gate",
  displayName: "Approve Governor Gate",
  description: "Architecture Governor approves a robot-proposed action at the designated gate level.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateLevel: reqStr(),
    decision: reqStr(),
    rationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealDrawing = defineCreateObjectAction({
  objectType: objSealedDrawing,
  apiName: "seal-drawing",
  displayName: "Seal Drawing",
  description: "Licensed architect applies professional seal to a construction drawing set. Restricted to architect identity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    drawingNumber: reqStr(),
    sheetCount: reqInt(),
    sealDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateMaterialSpecification = defineCreateObjectAction({
  objectType: objMaterialSpecification,
  apiName: "update-material-specification",
  displayName: "Update Material Specification",
  description: "Robot updates material grade, cost, or sustainability metrics for a specification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    materialName: reqStr(),
    grade: reqStr(),
    unitCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
