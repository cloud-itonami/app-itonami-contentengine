export const REPO_FULL_NAME = "cloud-itonami/app-itonami-contentengine" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-contentengine-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.contentengineedge" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiContentengine" as const;
export const ONTOLOGY_DISPLAY_NAME = "Content Engine Edge Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the personalised content engine edge layer, covering app views, MCP routing, build artifacts, and deployment targets for the Itonami content delivery platform." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/content-engine-edge-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AppView": "entityId",
  "McpRoute": "entityId",
  "BuildArtifact": "entityId",
  "DeploymentTarget": "entityId",
  "BlueprintDefinition": "entityId",
  "KotodamaSpec": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "freeze-app-view": {
    "objectType": "AppView",
    "primaryKey": "entityId"
  },
  "promote-build-artifact": {
    "objectType": "BuildArtifact",
    "primaryKey": "entityId"
  },
  "deactivate-mcp-route": {
    "objectType": "McpRoute",
    "primaryKey": "entityId"
  },
  "register-blueprint": {
    "objectType": "BlueprintDefinition",
    "primaryKey": "entityId"
  },
  "validate-kotodama-spec": {
    "objectType": "KotodamaSpec",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
