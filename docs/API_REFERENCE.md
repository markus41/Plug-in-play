# API Reference

Complete API reference for the Claude Plugin Marketplace.

## Table of Contents

1. [Plugin Context API](#plugin-context-api)
2. [Plugin Manifest Schema](#plugin-manifest-schema)
3. [Configuration API](#configuration-api)
4. [Command API](#command-api)
5. [Hook API](#hook-api)
6. [MCP Protocol](#mcp-protocol)

## Plugin Context API

The `context` object is provided to every plugin constructor and provides access to the Claude environment.

### Methods

#### `getConfiguration(pluginName)`

Get plugin configuration.

```javascript
const config = context.getConfiguration('my-plugin');
```

**Parameters:**
- `pluginName` (string) - Name of the plugin

**Returns:** Object containing plugin configuration

---

#### `getLocale()`

Get current locale.

```javascript
const locale = context.getLocale();  // 'en-US'
```

**Returns:** String representing current locale

---

#### `emit(event, data)`

Emit an event to the plugin system.

```javascript
context.emit('plugin:ready', { pluginName: 'my-plugin' });
```

**Parameters:**
- `event` (string) - Event name
- `data` (Object) - Event data

---

#### `on(event, handler)`

Listen for events.

```javascript
context.on('context:updated', (data) => {
  console.log('Context updated:', data);
});
```

**Parameters:**
- `event` (string) - Event name
- `handler` (Function) - Event handler

---

#### `getPlugin(name)`

Get another plugin instance.

```javascript
const otherPlugin = context.getPlugin('other-plugin');
```

**Parameters:**
- `name` (string) - Plugin name

**Returns:** Plugin instance or null

---

#### `log(level, message, meta)`

Log a message.

```javascript
context.log('info', 'Plugin initialized', { pluginName: 'my-plugin' });
```

**Parameters:**
- `level` (string) - Log level: 'debug', 'info', 'warn', 'error'
- `message` (string) - Log message
- `meta` (Object) - Additional metadata

---

## Plugin Manifest Schema

### Required Fields

```json
{
  "name": "plugin-name",
  "version": "1.0.0",
  "displayName": "Plugin Name",
  "description": "Brief description",
  "category": "tools",
  "author": {
    "name": "Author Name"
  },
  "license": "MIT",
  "main": "index.js",
  "entrypoint": "PluginClass"
}
```

### Optional Fields

```json
{
  "keywords": ["keyword1", "keyword2"],
  "repository": {
    "type": "git",
    "url": "https://github.com/user/plugin"
  },
  "dependencies": {
    "other-plugin": "^1.0.0"
  },
  "permissions": ["read", "write"],
  "commands": [
    {
      "name": "/command",
      "description": "Command description",
      "usage": "/command [args]"
    }
  ],
  "configuration": {
    "option1": "default-value"
  }
}
```

### Field Descriptions

#### `name`
- Type: string
- Pattern: `^[a-z0-9-]+$`
- Description: Unique plugin identifier

#### `version`
- Type: string
- Pattern: `^\d+\.\d+\.\d+$`
- Description: Semantic version

#### `category`
- Type: string
- Enum: `slash-commands`, `hooks`, `skills`, `agents`, `tools`, `mcps`
- Description: Plugin category

#### `permissions`
- Type: array of strings
- Valid values: `read`, `write`, `execute`, `network`, `filesystem`
- Description: Required permissions

## Configuration API

### Default Configuration

Plugins can specify default configuration in manifest:

```json
{
  "configuration": {
    "timeout": 5000,
    "maxRetries": 3,
    "enabled": true
  }
}
```

### User Configuration Override

Users can override in `.claude/config.json`:

```json
{
  "plugins": {
    "my-plugin": {
      "timeout": 10000,
      "maxRetries": 5
    }
  }
}
```

### Accessing Configuration

```javascript
class MyPlugin {
  constructor(context) {
    this.config = context.getConfiguration('my-plugin');
    console.log(this.config.timeout);  // 10000 (user override)
  }
}
```

## Command API

### Slash Commands

#### Registration

```javascript
class SlashCommandPlugin {
  register() {
    return {
      '/mycommand': this.handleCommand.bind(this),
      '/another': this.handleAnother.bind(this)
    };
  }

  async handleCommand(args, options) {
    // args: array of command arguments
    // options: command options
    return {
      success: true,
      message: 'Command executed',
      data: {}
    };
  }
}
```

#### Command Arguments

```javascript
// User types: /mycommand arg1 arg2 --flag=value
async handleCommand(args, options) {
  const [arg1, arg2] = args;  // ['arg1', 'arg2']
  const flag = options.flag;   // 'value'
}
```

#### Response Format

```javascript
return {
  success: true,           // Required: boolean
  message: 'Success',      // Required: string
  data: {},               // Optional: any data
  error: null,            // Optional: error message
  timestamp: Date.now()   // Optional: timestamp
};
```

## Hook API

### Available Hooks

#### Pre-Process Hook

Called before context processing.

```javascript
async preProcess(context) {
  // Modify context before processing
  context.metadata = { timestamp: Date.now() };
  return context;
}
```

#### Post-Process Hook

Called after context processing.

```javascript
async postProcess(result) {
  // Modify result after processing
  result.metrics = { duration: Date.now() - result.startTime };
  return result;
}
```

#### Error Hook

Called when errors occur.

```javascript
async onError(error, context) {
  // Handle errors
  console.error('Error:', error);
  return {
    handled: true,
    recovery: 'attempted'
  };
}
```

#### Complete Hook

Called when processing completes.

```javascript
async onComplete(result) {
  // Perform cleanup or logging
  console.log('Processing complete');
  return result;
}
```

### Hook Registration

```javascript
class HookPlugin {
  register() {
    return {
      'pre-process': this.preProcess.bind(this),
      'post-process': this.postProcess.bind(this),
      'on-error': this.onError.bind(this),
      'on-complete': this.onComplete.bind(this)
    };
  }
}
```

### Hook Execution Order

Multiple hooks of the same type execute in order:

1. Plugin priority (higher priority first)
2. Registration order (FIFO)

## MCP Protocol

Model Context Protocol for enhanced context provision.

### Protocol Methods

#### `initialize()`

Initialize MCP connection.

```javascript
async initialize() {
  return {
    protocol: 'mcp/1.0',
    capabilities: {
      fileContext: true,
      semanticSearch: true
    }
  };
}
```

#### `getContext(query)`

Retrieve context for a query.

```javascript
async getContext(query) {
  return {
    context: {},
    metadata: {},
    relationships: []
  };
}
```

#### `updateContext(context)`

Update context information.

```javascript
async updateContext(context) {
  return {
    success: true,
    updated: true
  };
}
```

### Context Object Structure

```javascript
{
  type: 'file' | 'codebase' | 'semantic',
  data: {
    // Context-specific data
  },
  metadata: {
    timestamp: Date.now(),
    source: 'plugin-name',
    version: '1.0.0'
  },
  relationships: [
    {
      type: 'imports',
      target: 'file.js'
    }
  ]
}
```

## Event System

### System Events

#### `plugin:loaded`

Emitted when a plugin is loaded.

```javascript
context.on('plugin:loaded', (event) => {
  console.log(`Plugin loaded: ${event.pluginName}`);
});
```

#### `plugin:unloaded`

Emitted when a plugin is unloaded.

```javascript
context.on('plugin:unloaded', (event) => {
  console.log(`Plugin unloaded: ${event.pluginName}`);
});
```

#### `context:updated`

Emitted when context is updated.

```javascript
context.on('context:updated', (event) => {
  console.log('Context updated:', event.context);
});
```

#### `command:executed`

Emitted when a command is executed.

```javascript
context.on('command:executed', (event) => {
  console.log(`Command: ${event.command}, Result: ${event.result}`);
});
```

### Custom Events

Plugins can emit custom events:

```javascript
// Emit
context.emit('my-plugin:event', { data: 'value' });

// Listen
context.on('my-plugin:event', (event) => {
  console.log('Custom event:', event.data);
});
```

## Error Handling

### Error Types

#### `PluginError`

Base error class for plugin errors.

```javascript
class PluginError extends Error {
  constructor(message, code) {
    super(message);
    this.code = code;
    this.name = 'PluginError';
  }
}
```

#### `ConfigurationError`

Configuration-related errors.

```javascript
throw new ConfigurationError('Invalid configuration');
```

#### `PermissionError`

Permission-related errors.

```javascript
throw new PermissionError('Insufficient permissions');
```

### Error Handling Pattern

```javascript
async execute(args) {
  try {
    // Plugin logic
    return { success: true };
  } catch (error) {
    context.log('error', error.message, { plugin: 'my-plugin' });
    return {
      success: false,
      error: error.message
    };
  }
}
```

## Utility Functions

### Validation

```javascript
// Validate input
function validateArgs(args, schema) {
  // Validation logic
  return { valid: true, errors: [] };
}
```

### Sanitization

```javascript
// Sanitize output
function sanitize(input) {
  return input.replace(/[<>]/g, '');
}
```

### Caching

```javascript
class CachedPlugin {
  constructor(context) {
    this.cache = new Map();
  }

  async getCached(key, fetcher) {
    if (this.cache.has(key)) {
      return this.cache.get(key);
    }
    const value = await fetcher();
    this.cache.set(key, value);
    return value;
  }
}
```

## Best Practices

### 1. Always Handle Errors

```javascript
async execute(args) {
  try {
    return await this.process(args);
  } catch (error) {
    return { success: false, error: error.message };
  }
}
```

### 2. Validate Inputs

```javascript
async execute(args) {
  if (!args || args.length === 0) {
    return { success: false, error: 'Missing arguments' };
  }
  // Process
}
```

### 3. Use Async/Await

```javascript
// Good
async execute(args) {
  const result = await this.fetch();
  return result;
}

// Avoid
execute(args) {
  return this.fetch().then(result => result);
}
```

### 4. Clean Up Resources

```javascript
class ResourcePlugin {
  async execute(args) {
    const resource = await this.acquire();
    try {
      return await this.process(resource);
    } finally {
      await this.release(resource);
    }
  }
}
```

### 5. Log Important Events

```javascript
async execute(args) {
  context.log('info', 'Executing command', { args });
  const result = await this.process(args);
  context.log('info', 'Command completed', { result });
  return result;
}
```

## Examples

See the example plugins in `.claude/plugins/` for complete implementations:

- [Quick Search](/.claude/plugins/slash-commands/quick-search) - Slash commands
- [Context Hooks](/.claude/plugins/hooks/context-hooks) - Lifecycle hooks
- [Code Analyzer](/.claude/plugins/skills/code-analyzer) - Skills
- [Task Orchestrator](/.claude/plugins/agents/task-orchestrator) - Agents
- [Git Helper](/.claude/plugins/tools/git-helper) - Tools
- [File Context](/.claude/plugins/mcps/file-context) - MCPs

---

For more information, see the [Plugin Development Guide](PLUGIN_DEVELOPMENT.md).
