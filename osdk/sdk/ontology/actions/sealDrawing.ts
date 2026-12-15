import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace sealDrawing {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    drawingNumber: {
      displayName: 'DrawingNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isStamped: {
      displayName: 'IsStamped';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    revisionCount: {
      displayName: 'RevisionCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    sealDate: {
      displayName: 'SealDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sheetCount: {
      displayName: 'SheetCount';
      multiplicity: false;
      nullable: false;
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
   * Licensed architect applies professional seal to a construction drawing set. Restricted to architect identity.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly drawingNumber: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isStamped?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly revisionCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly sealDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly sheetCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Licensed architect applies professional seal to a construction drawing set. Restricted to architect identity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: sealDrawing.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<sealDrawing.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Licensed architect applies professional seal to a construction drawing set. Restricted to architect identity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} drawingNumber
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isStamped]
 * @param {ActionParam.PrimitiveType<"timestamp">} [issuedAt]
 * @param {ActionParam.PrimitiveType<"integer">} [revisionCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} sealDate
 * @param {ActionParam.PrimitiveType<"integer">} sheetCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface sealDrawing extends ActionDefinition<sealDrawing.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'sealDrawing';
    description: 'Licensed architect applies professional seal to a construction drawing set. Restricted to architect identity.';
    displayName: 'Seal Drawing';
    modifiedEntities: {
      SealedDrawing: {
        created: true;
        modified: false;
      };
    };
    parameters: sealDrawing.ParamsDefinition;
    rid: 'ri.action.seal-drawing';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'seal-drawing';

    signatures: sealDrawing.Signatures;
  };
  apiName: 'sealDrawing';
  type: 'action';
  unsanitizedApiName: 'seal-drawing';
  osdkMetadata: typeof $osdkMetadata;
}

export const sealDrawing: sealDrawing = {
  apiName: 'sealDrawing',
  type: 'action',
  unsanitizedApiName: 'seal-drawing',
  osdkMetadata: $osdkMetadata,
};
