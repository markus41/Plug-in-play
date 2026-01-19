/**
 * Task Orchestrator Plugin
 * Intelligent agent for orchestrating complex multi-step tasks
 */

class TaskOrchestrator {
  constructor(context) {
    this.context = context;
    this.config = context.getConfiguration('task-orchestrator');
    this.tasks = new Map();
    this.executionQueue = [];
  }

  /**
   * Create a new task
   */
  createTask(name, steps, options = {}) {
    const task = {
      id: this.generateTaskId(),
      name,
      steps,
      status: 'pending',
      currentStep: 0,
      results: [],
      options: {
        timeout: options.timeout || this.config.taskTimeout,
        retries: options.retries || this.config.retryAttempts,
        parallel: options.parallel || false
      },
      createdAt: Date.now()
    };

    this.tasks.set(task.id, task);
    return task;
  }

  /**
   * Execute a task
   */
  async executeTask(taskId) {
    const task = this.tasks.get(taskId);
    if (!task) throw new Error(`Task ${taskId} not found`);

    task.status = 'running';
    task.startedAt = Date.now();

    try {
      if (task.options.parallel) {
        await this.executeParallel(task);
      } else {
        await this.executeSequential(task);
      }

      task.status = 'completed';
      task.completedAt = Date.now();
    } catch (error) {
      task.status = 'failed';
      task.error = error.message;
      
      if (task.currentRetry < task.options.retries) {
        task.currentRetry = (task.currentRetry || 0) + 1;
        await this.executeTask(taskId);
      }
    }

    return task;
  }

  /**
   * Execute steps sequentially
   */
  async executeSequential(task) {
    for (let i = 0; i < task.steps.length; i++) {
      task.currentStep = i;
      const step = task.steps[i];
      
      const result = await this.executeStep(step, task);
      task.results.push(result);
    }
  }

  /**
   * Execute steps in parallel
   */
  async executeParallel(task) {
    const maxConcurrent = this.config.maxConcurrentTasks;
    const results = await Promise.all(
      task.steps.map(step => this.executeStep(step, task))
    );
    task.results = results;
  }

  /**
   * Execute a single step
   */
  async executeStep(step, task) {
    const startTime = Date.now();
    
    try {
      // Simulate step execution
      const result = await step.execute(this.context);
      
      return {
        step: step.name,
        status: 'success',
        result,
        duration: Date.now() - startTime
      };
    } catch (error) {
      return {
        step: step.name,
        status: 'failed',
        error: error.message,
        duration: Date.now() - startTime
      };
    }
  }

  /**
   * Get task status
   */
  getTaskStatus(taskId) {
    const task = this.tasks.get(taskId);
    if (!task) return null;

    return {
      id: task.id,
      name: task.name,
      status: task.status,
      progress: task.currentStep / task.steps.length,
      results: task.results
    };
  }

  /**
   * Cancel a task
   */
  cancelTask(taskId) {
    const task = this.tasks.get(taskId);
    if (task && task.status === 'running') {
      task.status = 'cancelled';
      return true;
    }
    return false;
  }

  /**
   * Generate unique task ID
   */
  generateTaskId() {
    return `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}

module.exports = TaskOrchestrator;
