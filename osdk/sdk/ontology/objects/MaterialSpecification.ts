import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DesignConcept } from './DesignConcept.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace MaterialSpecification {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'grade'
    | 'isSubstitute'
    | 'lastUpdated'
    | 'materialName'
    | 'sustainabilityScore'
    | 'unitCost'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly designConcept: $SingleLinkAccessor<DesignConcept>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Grade'
     */
    readonly grade: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsSubstitute'
     */
    readonly isSubstitute: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastUpdated'
     */
    readonly lastUpdated: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaterialName'
     */
    readonly materialName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SustainabilityScore'
     */
    readonly sustainabilityScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UnitCost'
     */
    readonly unitCost: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MaterialSpecification, MaterialSpecification.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MaterialSpecification.Props = keyof MaterialSpecification.Props,
  > = $Osdk.Instance<MaterialSpecification, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MaterialSpecification.Props = keyof MaterialSpecification.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MaterialSpecification extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MaterialSpecification';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MaterialSpecification.ObjectSet;
    props: MaterialSpecification.Props;
    linksType: MaterialSpecification.Links;
    strictProps: MaterialSpecification.StrictProps;
    requiredProps: 'entityId';
    apiName: 'MaterialSpecification';
    description: 'A robot-prepared specification for building materials, including grade, sourcing, and sustainability metrics.';
    displayName: 'Material Specification';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      designConcept: $ObjectMetadata.Link<DesignConcept, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Grade'
       */
      grade: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsSubstitute'
       */
      isSubstitute: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastUpdated'
       */
      lastUpdated: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaterialName'
       */
      materialName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SustainabilityScore'
       */
      sustainabilityScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UnitCost'
       */
      unitCost: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.MaterialSpecification';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const MaterialSpecification = {
  type: 'object',
  apiName: 'MaterialSpecification',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MaterialSpecification',
  },
} satisfies MaterialSpecification & { internalDoNotUseMetadata: { rid: string } } as MaterialSpecification;
