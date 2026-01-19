# Plugin Development Guide

This guide will help you develop plugins for the Claude Plugin Marketplace.

## Table of Contents

1. [Introduction](#introduction)
2. [Plugin Architecture](#plugin-architecture)
3. [Development Setup](#development-setup)
4. [Plugin Categories](#plugin-categories)
5. [Creating Your First Plugin](#creating-your-first-plugin)
6. [Testing](#testing)
7. [Best Practices](#best-practices)
8. [Publishing](#publishing)

## Introduction

Claude plugins extend Claude's capabilities by providing custom commands, hooks, skills, agents, tools, and context protocols. Each plugin is self-contained and follows a standard structure.

## Plugin Architecture

### Core Components

Every plugin consists of:

1. **Manifest (`manifest.json`)** - Plugin metadata and configuration
2. **Entry Point (`index.js`)** - Main plugin logic
3. **README (`README.md`)** - Documentation
4. **Tests (optional)** - Unit and integration tests

### Plugin Lifecycle

```
Initialize → Register → Execute → Cleanup
```

1. **Initialize**: Plugin constructor is called with context
2. **Register**: Plugin registers its capabilities
3. **Execute**: Plugin methods are called as needed
4. **Cleanup**: Plugin resources are released

## Development Setup

### Prerequisites

```bash
# Install Node.js 18+
node --version  # Should be >= 18.0.0

# Clone the repository
git clone https://github.com/markus41/Plug-in-play.git
cd Plug-in-play
```

### Environment Setup

```bash
# Create plugin directory
export PLUGIN_NAME="my-awesome-plugin"
export PLUGIN_CATEGORY="tools"  # or slash-commands, hooks, skills, agents, mcps

mkdir -p .claude/plugins/${PLUGIN_CATEGORY}/${PLUGIN_NAME}
cd .claude/plugins/${PLUGIN_CATEGORY}/${PLUGIN_NAME}
```

## Plugin Categories

### 1. Slash Commands

Quick-access commands invoked with `/` prefix.

**Use Cases:**
- Search operations
- File navigation
- Quick actions

**Example:**
```javascript
class MyCommand {
  register() {
    return {
      '/mycommand': this.execute.bind(this)
    };
  }

  async execute(args) {
    // Command implementation
  }
}
```

### 2. Hooks

Lifecycle event handlers.

**Use Cases:**
- Pre/post processing
- Event monitoring
- Logging and analytics

**Example:**
```javascript
class MyHook {
  register() {
    return {
      'pre-process': this.preProcess.bind(this),
      'post-process': this.postProcess.bind(this)
    };
  }

  async preProcess(context) {
    // Pre-processing logic
    return context;
  }
}
```

### 3. Skills

Advanced capabilities and algorithms.

**Use Cases:**
- Code analysis
- Refactoring
- Pattern detection

**Example:**
```javascript
class MySkill {
  async analyze(code) {
    // Analysis logic
    return { insights: [] };
  }
}
```

### 4. Agents

Autonomous task orchestrators.

**Use Cases:**
- Multi-step workflows
- Task automation
- Decision-making

**Example:**
```javascript
class MyAgent {
  async orchestrate(task) {
    // Orchestration logic
    return { status: 'completed' };
  }
}
```

### 5. Tools

External tool integrations.

**Use Cases:**
- Git operations
- Build systems
- Testing frameworks

**Example:**
```javascript
class MyTool {
  async execute(command, options) {
    // Tool execution logic
    return { result: 'success' };
  }
}
```

### 6. MCPs (Model Context Protocols)

Enhanced context providers.

**Use Cases:**
- File context
- Codebase understanding
- Semantic search

**Example:**
```javascript
class MyMCP {
  async getContext(query) {
    // Context retrieval logic
    return { context: {} };
  }
}
```

## Creating Your First Plugin

### Step 1: Create Manifest

Create `manifest.json`:

```json
{
  "$schema": "../../schemas/plugin-manifest.schema.json",
  "name": "hello-world",
  "version": "1.0.0",
  "displayName": "Hello World",
  "description": "A simple hello world plugin",
  "category": "slash-commands",
  "author": {
    "name": "Your Name",
    "email": "you@example.com"
  },
  "license": "MIT",
  "main": "index.js",
  "entrypoint": "HelloWorld",
  "keywords": ["hello", "example"],
  "permissions": ["read"],
  "commands": [
    {
      "name": "/hello",
      "description": "Says hello",
      "usage": "/hello [name]"
    }
  ],
  "configuration": {
    "defaultGreeting": "Hello"
  }
}
```

### Step 2: Implement Plugin

Create `index.js`:

```javascript
/**
 * Hello World Plugin
 * A simple example plugin
 */

class HelloWorld {
  constructor(context) {
    this.context = context;
    this.config = context.getConfiguration('hello-world');
  }

  /**
   * Register commands
   */
  register() {
    return {
      '/hello': this.sayHello.bind(this)
    };
  }

  /**
   * Say hello to someone
   */
  async sayHello(args) {
    const name = args[0] || 'World';
    const greeting = this.config.defaultGreeting || 'Hello';
    
    return {
      message: `${greeting}, ${name}!`,
      timestamp: Date.now()
    };
  }
}

module.exports = HelloWorld;
```

### Step 3: Document Plugin

Create `README.md`:

```markdown
# Hello World Plugin

A simple example plugin that demonstrates the basic structure.

## Usage

```
/hello          # Returns: "Hello, World!"
/hello Alice    # Returns: "Hello, Alice!"
```

## Configuration

- `defaultGreeting`: The greeting to use (default: "Hello")

## Examples

```javascript
// Using the plugin
const result = await plugin.sayHello(['Alice']);
console.log(result.message);  // "Hello, Alice!"
```
```

### Step 4: Test Plugin

Create `test.js`:

```javascript
const HelloWorld = require('./index');

// Mock context
const context = {
  getConfiguration: (name) => ({
    defaultGreeting: 'Hello'
  })
};

// Test plugin
async function test() {
  const plugin = new HelloWorld(context);
  
  // Test 1: Basic hello
  const result1 = await plugin.sayHello([]);
  console.assert(result1.message === 'Hello, World!', 'Test 1 failed');
  
  // Test 2: Hello with name
  const result2 = await plugin.sayHello(['Alice']);
  console.assert(result2.message === 'Hello, Alice!', 'Test 2 failed');
  
  console.log('All tests passed!');
}

test();
```

## Testing

### Unit Tests

```javascript
// Use standard testing frameworks
const assert = require('assert');

describe('HelloWorld Plugin', () => {
  it('should say hello', async () => {
    const plugin = new HelloWorld(mockContext);
    const result = await plugin.sayHello(['Test']);
    assert.equal(result.message, 'Hello, Test!');
  });
});
```

### Integration Tests

Test your plugin in the full Claude environment:

```bash
# Load plugin in development mode
claude-dev --load-plugin .claude/plugins/slash-commands/hello-world

# Test command
/hello Test
```

## Best Practices

### 1. Error Handling

Always handle errors gracefully:

```javascript
async execute(args) {
  try {
    // Plugin logic
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
}
```

### 2. Configuration

Use configuration for flexibility:

```javascript
constructor(context) {
  this.context = context;
  this.config = context.getConfiguration('plugin-name');
}
```

### 3. Documentation

Document all public methods:

```javascript
/**
 * Execute the plugin
 * @param {Array} args - Command arguments
 * @param {Object} options - Execution options
 * @returns {Promise<Object>} Execution result
 */
async execute(args, options) {
  // Implementation
}
```

### 4. Permissions

Request only necessary permissions:

```json
{
  "permissions": ["read"]  // Not ["read", "write", "execute"]
}
```

### 5. Performance

- Cache expensive operations
- Use async/await properly
- Avoid blocking operations

### 6. Security

- Validate all inputs
- Sanitize outputs
- Never expose secrets
- Follow principle of least privilege

## Publishing

### 1. Validation

Validate your plugin:

```bash
# Validate manifest
claude-validate .claude/plugins/[category]/[plugin-name]/manifest.json

# Run tests
npm test
```

### 2. Documentation

Ensure complete documentation:

- [ ] README.md with usage examples
- [ ] Inline code comments
- [ ] Configuration options documented
- [ ] Permissions explained

### 3. Versioning

Follow semantic versioning:

- `1.0.0` - Major release
- `1.1.0` - Minor features
- `1.1.1` - Bug fixes

### 4. Submission

Submit to the marketplace:

```bash
# Package plugin
claude-package .claude/plugins/[category]/[plugin-name]

# Submit to marketplace
claude-publish ./plugin-name-1.0.0.cpkg
```

## Advanced Topics

### Custom Configuration Schema

Define configuration schema:

```json
{
  "configuration": {
    "type": "object",
    "properties": {
      "timeout": {
        "type": "number",
        "default": 5000
      }
    }
  }
}
```

### Plugin Dependencies

Declare dependencies:

```json
{
  "dependencies": {
    "other-plugin": "^1.0.0"
  }
}
```

### Internationalization

Support multiple languages:

```javascript
class I18nPlugin {
  constructor(context) {
    this.locale = context.getLocale();
    this.messages = require(`./locales/${this.locale}.json`);
  }
}
```

## Resources

- [API Reference](API_REFERENCE.md)
- [Plugin Examples](.claude/plugins/)
- [Community Plugins](https://github.com/markus41/Plug-in-play/discussions)
- [Issue Tracker](https://github.com/markus41/Plug-in-play/issues)

## Support

Need help? Reach out:

- GitHub Discussions
- Issue Tracker
- Community Discord

---

Happy Plugin Development! 🚀
