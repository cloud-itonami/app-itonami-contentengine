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
  description: "Common governed interface for cloud-itonami/app-itonami-contentengine under ADR-2608130100 and ADR-0093.",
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

export const objAppView = defineObject({
  apiName: "AppView",
  displayName: "App View",
  pluralDisplayName: "App Views",
  description: "A deployed frontend application view (e.g. contentengine-cten0001) that serves the landing page and proxies requests to the MCP router.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    viewId: str(),
    displayName: str(),
    framework: str(),
    isFrozen: bool(),
    lastMigrationTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMcpRoute = defineObject({
  apiName: "McpRoute",
  displayName: "MCP Route",
  pluralDisplayName: "MCP Routes",
  description: "An XRPC route definition that maps incoming requests to MCP router JSON-RPC tools/call invocations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    routePath: str(),
    targetNsid: str(),
    isActive: bool(),
    proxyMode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBuildArtifact = defineObject({
  apiName: "BuildArtifact",
  displayName: "Build Artifact",
  pluralDisplayName: "Build Artifacts",
  description: "A compiled build output produced by shadow-cljs or other build toolchains for deployment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactName: str(),
    buildTool: str(),
    buildTimestamp: ts(),
    artifactSizeBytes: int(),
    isStale: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeploymentTarget = defineObject({
  apiName: "DeploymentTarget",
  displayName: "Deployment Target",
  pluralDisplayName: "Deployment Targets",
  description: "A Cloudflare Workers or edge deployment target where build artifacts are published.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    targetName: str(),
    platform: str(),
    region: str(),
    isProduction: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBlueprintDefinition = defineObject({
  apiName: "BlueprintDefinition",
  displayName: "Blueprint Definition",
  pluralDisplayName: "Blueprint Definitions",
  description: "A blueprint.edn declaration that classifies the domain, ISIC code, and governance metadata for a content engine project.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    blueprintId: str(),
    isicCode: str(),
    domainSlug: str(),
    waveNumber: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotodamaSpec = defineObject({
  apiName: "KotodamaSpec",
  displayName: "Kotodama Specification",
  pluralDisplayName: "Kotodama Specifications",
  description: "A kotodama.jsonld specification file that defines S-form ontology constraints and governance rules for the content engine.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    specId: str(),
    schemaVersion: str(),
    invariantCount: int(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAppViewHasMcpRoute = defineLink({
  apiName: "appViewHasMcpRoute",
  one: {
    object: objAppView,
    metadata: {
      apiName: "mcpRoutes",
      displayName: "mcpRoutes",
      pluralDisplayName: "mcpRoutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMcpRoute,
    metadata: {
      apiName: "appViews",
      displayName: "appViews",
      pluralDisplayName: "appViews",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAppViewProducesBuildArtifact = defineLink({
  apiName: "appViewProducesBuildArtifact",
  one: {
    object: objAppView,
    metadata: {
      apiName: "buildArtifacts",
      displayName: "buildArtifacts",
      pluralDisplayName: "buildArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBuildArtifact,
    metadata: {
      apiName: "appViews",
      displayName: "appViews",
      pluralDisplayName: "appViews",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBuildArtifactDeployedTo = defineLink({
  apiName: "buildArtifactDeployedTo",
  one: {
    object: objBuildArtifact,
    metadata: {
      apiName: "deploymentTargets",
      displayName: "deploymentTargets",
      pluralDisplayName: "deploymentTargets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeploymentTarget,
    metadata: {
      apiName: "buildArtifacts",
      displayName: "buildArtifacts",
      pluralDisplayName: "buildArtifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBlueprintGovernsAppView = defineLink({
  apiName: "blueprintGovernsAppView",
  one: {
    object: objBlueprintDefinition,
    metadata: {
      apiName: "appViews",
      displayName: "appViews",
      pluralDisplayName: "appViews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppView,
    metadata: {
      apiName: "blueprint",
      displayName: "blueprint",
      pluralDisplayName: "blueprint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKotodamaSpecConstrainsBlueprint = defineLink({
  apiName: "kotodamaSpecConstrainsBlueprint",
  one: {
    object: objKotodamaSpec,
    metadata: {
      apiName: "blueprints",
      displayName: "blueprints",
      pluralDisplayName: "blueprints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBlueprintDefinition,
    metadata: {
      apiName: "kotodamaSpecs",
      displayName: "kotodamaSpecs",
      pluralDisplayName: "kotodamaSpecs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionFreezeAppView = defineCreateObjectAction({
  objectType: objAppView,
  apiName: "freeze-app-view",
  displayName: "Freeze App View",
  description: "Marks an AppView as frozen, preventing further edits and recording the migration timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    viewId: reqStr(),
    displayName: reqStr(),
    framework: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteBuildArtifact = defineCreateObjectAction({
  objectType: objBuildArtifact,
  apiName: "promote-build-artifact",
  displayName: "Promote Build Artifact",
  description: "Promotes a build artifact to a deployment target, updating its deployment status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactName: reqStr(),
    buildTool: reqStr(),
    buildTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateMcpRoute = defineCreateObjectAction({
  objectType: objMcpRoute,
  apiName: "deactivate-mcp-route",
  displayName: "Deactivate MCP Route",
  description: "Deactivates an MCP route, stopping request forwarding to the MCP router.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    routePath: reqStr(),
    targetNsid: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterBlueprint = defineCreateObjectAction({
  objectType: objBlueprintDefinition,
  apiName: "register-blueprint",
  displayName: "Register Blueprint",
  description: "Registers a new blueprint definition in the Itonami registry with ISIC classification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    blueprintId: reqStr(),
    isicCode: reqStr(),
    domainSlug: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateKotodamaSpec = defineCreateObjectAction({
  objectType: objKotodamaSpec,
  apiName: "validate-kotodama-spec",
  displayName: "Validate Kotodama Spec",
  description: "Runs validation checks on a Kotodama S-form specification against the current schema.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    specId: reqStr(),
    schemaVersion: reqStr(),
    invariantCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
