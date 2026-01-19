# wshobson/agents Integration

Comprehensive multi-agent orchestration system for Claude Code featuring 100 specialized agents, 110 skills, and 68 focused plugins.

## Overview

This integration provides access to the **wshobson/agents** ecosystem - a production-ready system combining specialized AI agents, multi-agent workflow orchestrators, agent skills, and development tools organized into focused, single-purpose plugins.

## Key Features

- **100 Specialized AI Agents** - Domain experts across architecture, languages, infrastructure, security, quality, data/AI, documentation, and business operations
- **110 Agent Skills** - Modular knowledge packages with progressive disclosure
- **68 Focused Plugins** - Granular, single-purpose plugins optimized for minimal token usage
- **15 Workflow Orchestrators** - Multi-agent coordination systems for complex operations  
- **76 Development Tools** - Optimized utilities including scaffolding, security scanning, and automation

## Installation

### Step 1: Add the Marketplace

```
/plugin marketplace add wshobson/agents
```

This makes all 68 plugins available for installation without loading any agents into context.

### Step 2: Install Specific Plugins

Browse available plugins:
```
/wshobson-plugins
```

Install plugins for your needs:
```bash
# Essential development
/plugin install python-development          # Python with 5 specialized skills
/plugin install javascript-typescript       # JS/TS with 4 specialized skills
/plugin install backend-development         # Backend APIs

# Infrastructure
/plugin install kubernetes-operations       # K8s with 4 deployment skills
/plugin install cloud-infrastructure        # AWS/Azure/GCP

# Quality & Security
/plugin install security-scanning           # Security analysis
/plugin install code-review-ai             # AI-powered code review

# Orchestration
/plugin install full-stack-orchestration   # Multi-agent workflows
```

## Commands

### `/wshobson-install`
Get installation instructions and overview.

### `/wshobson-plugins [category]`
List available plugins by category.

**Categories:** architecture, languages, infrastructure, security, quality, data-ai, workflows, business, seo

### `/wshobson-agents [category]`
List specialized agents by domain.

### `/wshobson-skills [category]`
List available agent skills.

## Plugin Categories

### Architecture (2 plugins)
- architecture, data-architecture

### Languages (10 plugins)
- python-development, javascript-typescript, go-development, rust-development, java-development, cpp-development, ruby-development, php-development, swift-ios, kotlin-android

### Infrastructure (6 plugins)
- kubernetes-operations, cloud-infrastructure, terraform-iac, docker-containers, cicd-automation, observability

### Security (3 plugins)
- security-scanning, security-compliance, incident-response

### Quality (3 plugins)
- code-review-ai, comprehensive-review, test-automation

### Data & AI (3 plugins)
- llm-applications, data-engineering, mlops-workflows

### Workflows (4 plugins)
- full-stack-orchestration, security-hardening, ml-pipeline, incident-response-workflow

## Three-Tier Model Strategy

| Tier | Model | Agents | Use Case |
|------|-------|--------|----------|
| **Tier 1** | Opus 4.5 | 42 | Critical architecture, security, code review |
| **Tier 2** | Inherit | 42 | Complex tasks (user chooses model) |
| **Tier 3** | Sonnet 4.5 | 51 | Intelligent support tasks |
| **Tier 4** | Haiku 4.5 | 18 | Fast operational tasks |

## Use Cases

### Full-Stack Development
```bash
/plugin install full-stack-orchestration
/plugin install python-development
/plugin install javascript-typescript
/full-stack-orchestration:full-stack-feature "user authentication"
```

### Security Hardening
```bash
/plugin install security-hardening
/plugin install security-scanning
/security-hardening:security-assessment
```

### ML/AI Development
```bash
/plugin install llm-applications
/plugin install mlops-workflows
/ml-pipeline:end-to-end "recommendation system"
```

## Documentation

- **Repository:** [github.com/wshobson/agents](https://github.com/wshobson/agents)
- **Plugin Reference:** [docs/plugins.md](https://github.com/wshobson/agents/blob/main/docs/plugins.md)
- **Agent Reference:** [docs/agents.md](https://github.com/wshobson/agents/blob/main/docs/agents.md)
- **Agent Skills:** [docs/agent-skills.md](https://github.com/wshobson/agents/blob/main/docs/agent-skills.md)

## License

MIT - See repository for details

---

**Stars:** 25,000+ | **Forks:** 2,800+ | **License:** MIT
