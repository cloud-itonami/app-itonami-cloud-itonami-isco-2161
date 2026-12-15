import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateMaterialSpecification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    grade: {
      displayName: 'Grade';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isSubstitute: {
      displayName: 'IsSubstitute';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    materialName: {
      displayName: 'MaterialName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sustainabilityScore: {
      displayName: 'SustainabilityScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    unitCost: {
      displayName: 'UnitCost';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Robot updates material grade, cost, or sustainability metrics for a specification.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grade: ActionParam.PrimitiveType<'string'>;

    readonly isSubstitute?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly materialName: ActionParam.PrimitiveType<'string'>;

    readonly sustainabilityScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly unitCost: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Robot updates material grade, cost, or sustainability metrics for a specification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateMaterialSpecification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateMaterialSpecification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Robot updates material grade, cost, or sustainability metrics for a specification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} grade
 * @param {ActionParam.PrimitiveType<"boolean">} [isSubstitute]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"string">} materialName
 * @param {ActionParam.PrimitiveType<"double">} [sustainabilityScore]
 * @param {ActionParam.PrimitiveType<"double">} unitCost
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateMaterialSpecification extends ActionDefinition<updateMaterialSpecification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateMaterialSpecification';
    description: 'Robot updates material grade, cost, or sustainability metrics for a specification.';
    displayName: 'Update Material Specification';
    modifiedEntities: {
      MaterialSpecification: {
        created: true;
        modified: false;
      };
    };
    parameters: updateMaterialSpecification.ParamsDefinition;
    rid: 'ri.action.update-material-specification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-material-specification';

    signatures: updateMaterialSpecification.Signatures;
  };
  apiName: 'updateMaterialSpecification';
  type: 'action';
  unsanitizedApiName: 'update-material-specification';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateMaterialSpecification: updateMaterialSpecification = {
  apiName: 'updateMaterialSpecification',
  type: 'action',
  unsanitizedApiName: 'update-material-specification',
  osdkMetadata: $osdkMetadata,
};
