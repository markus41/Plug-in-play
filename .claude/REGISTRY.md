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

## Installation

To install a plugin, copy it to your local `.claude/plugins/[category]/` directory.

## Submission

To submit a plugin to the registry:

1. Follow the [Plugin Development Guide](docs/PLUGIN_DEVELOPMENT.md)
2. Test thoroughly
3. Submit a pull request
4. Wait for review and approval

## Updates

Check this registry regularly for new and updated plugins.
