# AI-assisted development

Use CelRift-UI as a browser-native component system, not a framework-specific collection. The machine-readable API contract identifies 60 component tags, observed attributes, properties, methods and events. The Custom Elements Manifest and declaration files provide additional editor and discovery metadata.

## Context resources

- [llms.txt](../llms.txt) for concise library context.
- [llms-full.txt](../llms-full.txt) for a combined API catalogue.
- [AGENTS.md](../AGENTS.md) for repository editing and verification instructions.
- [CelRift-UI skill](../skills/celrift-ui/SKILL.md) for reusable component guidance.
- [Custom Elements Manifest](../custom-elements.json) for tool-based component discovery.
- [API contract](api-contract.json) for machine-readable interface inventory.

AI coding tools can use these files as ordinary repository context. For tools that accept a skill directory, install only the reviewed skill files using that tool's documented workflow. No plugin installation or MCP server is implied by the presence of these resources.

## Safe generated examples

Request a single component, its documented tag and event, and a browser-only import. Ask the tool to preserve source notices and avoid assumptions about real AI, upload or authorization services. Use fictional values in demos. Validate generated HTML in a browser and compare method names against the component's API guide.

A future MCP integration may expose read-only component discovery and example metadata. It is optional; do not introduce network services into the zero-runtime-dependency component package merely to provide AI integration.
