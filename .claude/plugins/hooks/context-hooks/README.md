# Context Hooks Plugin

Hook into Claude's context lifecycle for enhanced processing.

## Available Hooks

### `pre-process`
Called before context processing begins. Use this to enhance or modify the context.

### `post-process`
Called after context processing completes. Use this to add metrics or transform results.

### `on-error`
Called when an error occurs during processing. Use this for custom error handling.

### `on-complete`
Called when processing completes successfully.

## Usage

```javascript
const hooks = new ContextHooks(context);

// Register hooks
hooks.registerHook('custom-validation', async (context) => {
  // Validate context
  return context;
});

// Execute hooks
const result = await hooks.executeHook('pre-process', context);
```

## Configuration

- `enablePreProcess`: Enable pre-processing hooks (default: true)
- `enablePostProcess`: Enable post-processing hooks (default: true)
- `maxHookTimeout`: Maximum execution time for hooks in ms (default: 5000)
