/**
 * Context Hooks Plugin
 * Provides lifecycle hooks for Claude's context processing
 */

class ContextHooks {
  constructor(context) {
    this.context = context;
    this.config = context.getConfiguration('context-hooks');
    this.hooks = new Map();
  }

  /**
   * Register available hooks
   */
  register() {
    return {
      'pre-process': this.preProcess.bind(this),
      'post-process': this.postProcess.bind(this),
      'on-error': this.onError.bind(this),
      'on-complete': this.onComplete.bind(this)
    };
  }

  /**
   * Pre-process hook - called before context processing
   */
  async preProcess(context) {
    if (!this.config.enablePreProcess) return context;

    // Enhance context with metadata
    context.metadata = {
      timestamp: Date.now(),
      source: 'context-hooks',
      version: '1.0.0'
    };

    return context;
  }

  /**
   * Post-process hook - called after context processing
   */
  async postProcess(result) {
    if (!this.config.enablePostProcess) return result;

    // Add processing metrics
    result.metrics = {
      processingTime: Date.now() - (result.context?.metadata?.timestamp || 0),
      hookVersion: '1.0.0'
    };

    return result;
  }

  /**
   * Error handling hook
   */
  async onError(error, context) {
    console.error('Context processing error:', error);
    
    return {
      handled: true,
      error: error.message,
      context: context.id
    };
  }

  /**
   * Completion hook
   */
  async onComplete(result) {
    console.log('Context processing complete');
    return result;
  }

  /**
   * Register a custom hook
   */
  registerHook(name, handler) {
    this.hooks.set(name, handler);
  }

  /**
   * Execute a hook
   */
  async executeHook(name, ...args) {
    const handler = this.hooks.get(name);
    if (handler) {
      return await handler(...args);
    }
    return args[0];
  }
}

module.exports = ContextHooks;
