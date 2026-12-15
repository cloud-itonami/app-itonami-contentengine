import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deactivateMcpRoute {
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    proxyMode: {
      displayName: 'ProxyMode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    routePath: {
      displayName: 'RoutePath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetNsid: {
      displayName: 'TargetNsid';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Deactivates an MCP route, stopping request forwarding to the MCP router.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly proxyMode?: ActionParam.PrimitiveType<'string'> | null;

    readonly routePath: ActionParam.PrimitiveType<'string'>;

    readonly targetNsid: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Deactivates an MCP route, stopping request forwarding to the MCP router.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deactivateMcpRoute.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deactivateMcpRoute.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Deactivates an MCP route, stopping request forwarding to the MCP router.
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
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"string">} [proxyMode]
 * @param {ActionParam.PrimitiveType<"string">} routePath
 * @param {ActionParam.PrimitiveType<"string">} targetNsid
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deactivateMcpRoute extends ActionDefinition<deactivateMcpRoute.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivateMcpRoute';
    description: 'Deactivates an MCP route, stopping request forwarding to the MCP router.';
    displayName: 'Deactivate MCP Route';
    modifiedEntities: {
      McpRoute: {
        created: true;
        modified: false;
      };
    };
    parameters: deactivateMcpRoute.ParamsDefinition;
    rid: 'ri.action.deactivate-mcp-route';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deactivate-mcp-route';

    signatures: deactivateMcpRoute.Signatures;
  };
  apiName: 'deactivateMcpRoute';
  type: 'action';
  unsanitizedApiName: 'deactivate-mcp-route';
  osdkMetadata: typeof $osdkMetadata;
}

export const deactivateMcpRoute: deactivateMcpRoute = {
  apiName: 'deactivateMcpRoute',
  type: 'action',
  unsanitizedApiName: 'deactivate-mcp-route',
  osdkMetadata: $osdkMetadata,
};
