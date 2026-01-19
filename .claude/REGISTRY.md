# Plugin Registry

This file contains the registry of all available plugins in the Claude Plugin Marketplace.

## Registry Structure

Each plugin entry contains:
- Name and display name
- Version information
- Category
- Description
- Author information
- Installation instructions
- Usage examples

## Featured Plugins

### Slash Commands

#### Quick Search
- **Name**: quick-search
- **Version**: 1.0.0
- **Description**: Fast codebase search using slash commands
- **Commands**: `/search`, `/find-file`, `/grep`
- **Location**: `.claude/plugins/slash-commands/quick-search`

### Hooks

#### Context Hooks
- **Name**: context-hooks
- **Version**: 1.0.0
- **Description**: Hook into Claude's context lifecycle for enhanced processing
- **Hooks**: `pre-process`, `post-process`, `on-error`, `on-complete`
- **Location**: `.claude/plugins/hooks/context-hooks`

### Skills

#### Code Analyzer
- **Name**: code-analyzer
- **Version**: 1.0.0
- **Description**: Advanced code analysis skills for quality and security assessment
- **Features**: Quality metrics, complexity analysis, security scanning
- **Location**: `.claude/plugins/skills/code-analyzer`

### Agents

#### Task Orchestrator
- **Name**: task-orchestrator
- **Version**: 1.0.0
- **Description**: Intelligent agent for orchestrating complex multi-step tasks
- **Features**: Sequential/parallel execution, retry logic, progress tracking
- **Location**: `.claude/plugins/agents/task-orchestrator`

### Tools

#### Git Helper
- **Name**: git-helper
- **Version**: 1.0.0
- **Description**: Advanced Git operations and version control tools
- **Features**: Status checking, conventional commits, history analysis
- **Location**: `.claude/plugins/tools/git-helper`

### MCPs

#### File Context MCP
- **Name**: file-context
- **Version**: 1.0.0
- **Description**: Model Context Protocol for enhanced file and codebase context
- **Features**: File metadata, relationship mapping, semantic search
- **Location**: `.claude/plugins/mcps/file-context`

#### Chrome DevTools MCP
- **Name**: chrome-devtools-mcp
- **Version**: 1.0.0
- **Description**: MCP server for Chrome DevTools - enables AI agents to control Chrome browsers
- **Features**: Performance insights, debugging, automation, network inspection, screenshots
- **Location**: `.claude/plugins/mcps/chrome-devtools-mcp`
- **Repository**: [ChromeDevTools/chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp)

### Skills

#### Awesome Claude Skills
- **Name**: awesome-claude-skills
- **Version**: 1.0.0
- **Description**: Curated collection of practical Claude Skills with 500+ app integrations
- **Features**: Document processing, development tools, data analysis, connect-apps plugin
- **Location**: `.claude/plugins/skills/awesome-claude-skills`
- **Repository**: [ComposioHQ/awesome-claude-skills](https://github.com/ComposioHQ/awesome-claude-skills)

## External Marketplace Integrations

### wshobson/agents
- **Type**: Multi-Agent Orchestration
- **Description**: 100 specialized agents, 110 skills, 68 focused plugins
- **Category**: Agents
- **Features**: Full-stack development, security, infrastructure, data/AI workflows
- **Installation**: `/plugin marketplace add wshobson/agents`
- **Repository**: [wshobson/agents](https://github.com/wshobson/agents)
- **Location**: `.claude/plugins/agents/wshobson-agents`

### Claude Task Master
- **Type**: AI Task Management
- **Description**: AI-powered task management with MCP server and multi-provider support
- **Category**: Agents
- **Features**: Task tracking, multi-provider AI, IDE integration, workflow automation
- **Installation**: See plugin documentation for npm installation
- **Repository**: [eyaltoledano/claude-task-master](https://github.com/eyaltoledano/claude-task-master)
- **Location**: `.claude/plugins/agents/claude-task-master`

### Chrome DevTools MCP
- **Type**: Browser Automation
- **Description**: Chrome DevTools Model Context Protocol server
- **Category**: MCPs
- **Features**: Browser control, performance analysis, debugging, automation
- **Installation**: `npm i chrome-devtools-mcp` or `npx -y chrome-devtools-mcp@latest`
- **Repository**: [ChromeDevTools/chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp)
- **Location**: `.claude/plugins/mcps/chrome-devtools-mcp`

### Awesome Claude Skills
- **Type**: Skill Library
- **Description**: Curated collection of practical Claude Skills
- **Category**: Skills
- **Features**: 9 categories, 50+ skills, connect-apps for 500+ integrations
- **Installation**: `git clone https://github.com/ComposioHQ/awesome-claude-skills`
- **Repository**: [ComposioHQ/awesome-claude-skills](https://github.com/ComposioHQ/awesome-claude-skills)
- **Location**: `.claude/plugins/skills/awesome-claude-skills`

## Installation

To install a plugin, copy it to your local `.claude/plugins/[category]/` directory.

For external marketplace integrations:
1. Use the provided installation commands
2. Follow the integration plugin's README for setup
3. Configure API keys and settings as needed

## Submission

To submit a plugin to the registry:

1. Follow the [Plugin Development Guide](docs/PLUGIN_DEVELOPMENT.md)
2. Test thoroughly
3. Submit a pull request
4. Wait for review and approval

## Updates

Check this registry regularly for new and updated plugins. External marketplace integrations are maintained by their respective repositories.
