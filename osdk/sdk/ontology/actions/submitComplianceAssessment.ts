import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitComplianceAssessment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessedAt: {
      displayName: 'AssessedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    codeSection: {
      displayName: 'CodeSection';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    complianceStatus: {
      displayName: 'ComplianceStatus';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    jurisdiction: {
      displayName: 'Jurisdiction';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiresSeal: {
      displayName: 'RequiresSeal';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    riskLevel: {
      displayName: 'RiskLevel';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Robot submits a building-code compliance assessment against a design concept.
   */
  export interface Params {
    readonly assessedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly codeSection: ActionParam.PrimitiveType<'string'>;

    readonly complianceStatus: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdiction: ActionParam.PrimitiveType<'string'>;

    readonly requiresSeal?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly riskLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Robot submits a building-code compliance assessment against a design concept.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitComplianceAssessment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitComplianceAssessment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Robot submits a building-code compliance assessment against a design concept.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [assessedAt]
 * @param {ActionParam.PrimitiveType<"string">} codeSection
 * @param {ActionParam.PrimitiveType<"string">} complianceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jurisdiction
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresSeal]
 * @param {ActionParam.PrimitiveType<"integer">} [riskLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitComplianceAssessment extends ActionDefinition<submitComplianceAssessment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitComplianceAssessment';
    description: 'Robot submits a building-code compliance assessment against a design concept.';
    displayName: 'Submit Compliance Assessment';
    modifiedEntities: {
      CodeComplianceAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: submitComplianceAssessment.ParamsDefinition;
    rid: 'ri.action.submit-compliance-assessment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-compliance-assessment';

    signatures: submitComplianceAssessment.Signatures;
  };
  apiName: 'submitComplianceAssessment';
  type: 'action';
  unsanitizedApiName: 'submit-compliance-assessment';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitComplianceAssessment: submitComplianceAssessment = {
  apiName: 'submitComplianceAssessment',
  type: 'action',
  unsanitizedApiName: 'submit-compliance-assessment',
  osdkMetadata: $osdkMetadata,
};
