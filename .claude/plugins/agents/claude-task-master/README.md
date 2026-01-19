# Claude Task Master Integration

AI-powered task management system for software development with multi-provider AI support and MCP server integration.

## Overview

**Claude Task Master** streamlines software development by centralizing and automating development tasks, requirements, and workflows using natural language AI. It supports multiple AI providers and integrates seamlessly with modern IDEs through its Model Context Protocol (MCP) server.

## Key Features

- **Multi-Provider AI Support** - Claude, OpenAI, Gemini, Perplexity, Groq, XAI, Mistral, OpenRouter, Ollama, LM Studio
- **MCP Server** - Model Context Protocol server for IDE integration
- **IDE Integration** - Works with Cursor AI, Lovable, Windsurf, and more
- **Task Management** - Prioritization, dependency tracking, filtering, parallelization
- **CLI Automation** - Comprehensive CLI commands with loop automation
- **Flexible Installation** - Global, local, or npx (no installation required)

## Commands

### `/task-master-install [--global]`
Get installation instructions. Use `--global` flag for global installation.

**Example:**
```
/task-master-install --global
```

### `/task-master-init`
Initialize Task Master in the current project.

**Example:**
```
/task-master-init
```

### `/task-master-config`
Configure AI providers and settings.

**Example:**
```
/task-master-config
```

## Installation

### Global Installation (Recommended)
```bash
npm install -g task-master-ai
```

### Local Installation
```bash
npm install task-master-ai
```

### Run Without Installation
```bash
npx -y task-master-ai init
```

## Quick Start

1. **Install globally:**
   ```bash
   npm install -g task-master-ai
   ```

2. **Initialize project:**
   ```bash
   task-master init
   ```

3. **Configure API keys:**
   - Copy `.env.example` to `.env`
   - Add your API keys for desired providers

4. **Start using:**
   ```bash
   task-master list
   task-master add "Implement user authentication"
   task-master work
   ```

## Supported AI Providers

| Provider | Environment Variable | Notes |
|----------|---------------------|-------|
| Anthropic (Claude) | `ANTHROPIC_API_KEY` | Recommended |
| OpenAI | `OPENAI_API_KEY` | GPT-4, GPT-3.5 |
| Google (Gemini) | `GOOGLE_API_KEY` | Gemini Pro |
| Perplexity | `PERPLEXITY_API_KEY` | Research-focused |
| Groq | `GROQ_API_KEY` | Fast inference |
| XAI | `XAI_API_KEY` | Grok models |
| Mistral | `MISTRAL_API_KEY` | Mistral models |
| OpenRouter | `OPENROUTER_API_KEY` | Multiple models |
| Ollama | `OLLAMA_BASE_URL` | Local models |
| LM Studio | `LMSTUDIO_BASE_URL` | Local models |

## MCP Server Integration

The built-in MCP server enables communication between your IDE and AI models.

### Setup for Cursor AI
```bash
task-master mcp setup
```

Then in Cursor, the MCP server will be available for AI-powered task management.

### Supported IDEs
- **Cursor AI** - Full integration
- **Lovable** - Task automation
- **Windsurf** - Development workflows

## CLI Commands

```bash
# Task management
task-master list                    # List all tasks
task-master add "Task description"  # Add new task
task-master work                    # Work on next task
task-master complete [task-id]      # Mark task complete

# Filtering
task-master list --ready           # Show ready tasks
task-master list --blocking        # Show blocking tasks
task-master list --priority high   # Filter by priority

# Automation
task-master loop                   # Loop through task backlog
task-master status                 # Show project status
```

## Configuration

Create `.env` file with your API keys:

```env
# Anthropic (Claude) - Recommended
ANTHROPIC_API_KEY=sk-ant-...

# OpenAI
OPENAI_API_KEY=sk-...

# Google (Gemini)
GOOGLE_API_KEY=...

# Other providers
PERPLEXITY_API_KEY=...
GROQ_API_KEY=...
```

Configuration file: `.task-master/config.json`

## Features

### Task Prioritization
- Automatic priority assignment
- Manual priority override
- Priority-based task ordering

### Dependency Tracking
- Define task dependencies
- Automatic blocking detection
- Dependency resolution

### Parallel Execution
- Run independent tasks in parallel
- Optimize development workflow
- Resource management

### Advanced Filtering
- Filter by status (ready, blocking, complete)
- Filter by priority (high, medium, low)
- Custom filter expressions

## Documentation

- **Repository:** [github.com/eyaltoledano/claude-task-master](https://github.com/eyaltoledano/claude-task-master)
- **Installation Guide:** [Installation & Setup](https://deepwiki.com/eyaltoledano/claude-task-master/1.1-installation-and-setup)
- **Development Guide:** [Contributing](https://deepwiki.com/eyaltoledano/claude-task-master/8-development-guide)
- **Discussions:** [GitHub Discussions](https://github.com/eyaltoledano/claude-task-master/discussions)

## Requirements

- Node.js (LTS version recommended)
- npm package manager
- API keys for desired AI providers

## License

MIT - See repository for details

---

**Join the community on GitHub for support and feature requests!**
