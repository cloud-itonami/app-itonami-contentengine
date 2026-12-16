<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-contentengine — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-contentengine-v1`
- **Display Name**: ContentEngine Edge Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `contentengineEdgeOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `contentengineEdgeOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `AppView` (PK: `entityId`) — A frozen ClojureScript or SvelteKit application view serving as the edge UI for a content engine deployment.
- `BlueprintDefinition` (PK: `entityId`) — A declarative blueprint.edn specification that classifies and governs a content engine domain.
- `BuildArtifact` (PK: `entityId`) — A compiled build output produced from a ClojureScript or SvelteKit source tree, tracked for promotion and deployment.
- `DeploymentTarget` (PK: `entityId`) — A Cloudflare Workers or edge deployment destination that receives promoted build artifacts.
- `McpRoute` (PK: `entityId`) — An MCP router route definition that maps xrpc paths to JSON-RPC tools/call invocations.
- `KotodamaSpec` (PK: `entityId`) — A Kotoba S-form OaC specification document that governs ontology admission and validation rules.
