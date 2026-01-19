/**
 * Claude Task Master Integration Plugin
 * 
 * AI-powered task management system for software development
 * - Multi-provider AI support (Claude, OpenAI, Gemini, Perplexity, etc.)
 * - MCP server for IDE integration (Cursor, Lovable, Windsurf)
 * - Task prioritization and dependency tracking
 * - CLI automation and workflow management
 * 
 * Repository: https://github.com/eyaltoledano/claude-task-master
 * License: MIT
 */

class ClaudeTaskMaster {
  constructor(context) {
    this.context = context;
    this.config = context.getConfiguration('claude-task-master');
    this.repository = this.config.repository || 'https://github.com/eyaltoledano/claude-task-master';
  }

  register() {
    return {
      '/task-master-init': this.init.bind(this),
      '/task-master-install': this.install.bind(this),
      '/task-master-config': this.configure.bind(this)
    };
  }

  async install(args) {
    const isGlobal = args.includes('--global');
    
    return {
      success: true,
      message: 'Claude Task Master Installation',
      data: {
        installation: {
          global: {
            command: 'npm install -g task-master-ai',
            description: 'Recommended for system-wide access'
          },
          local: {
            command: 'npm install task-master-ai',
            description: 'Project-specific installation'
          },
          npx: {
            command: 'npx -y task-master-ai init',
            description: 'Run without installation'
          }
        },
        requirements: {
          node: 'Node.js (LTS version recommended)',
          npm: 'npm package manager'
        },
        nextSteps: [
          'Run: task-master init',
          'Configure API keys in .env file',
          'Start using: task-master [command]'
        ],
        repository: this.repository,
        documentation: `${this.repository}/blob/main/README-task-master.md`
      }
    };
  }

  async init(args) {
    return {
      success: true,
      message: 'Initialize Task Master in Current Project',
      data: {
        command: 'task-master init',
        steps: [
          '1. Creates .task-master/ directory',
          '2. Generates .env.example file',
          '3. Sets up project configuration',
          '4. Creates initial task structure'
        ],
        configuration: {
          envVariables: [
            'ANTHROPIC_API_KEY',
            'OPENAI_API_KEY',
            'GOOGLE_API_KEY',
            'PERPLEXITY_API_KEY'
          ],
          configFile: '.task-master/config.json'
        },
        features: [
          'Multi-provider AI support',
          'MCP server integration',
          'Task dependency tracking',
          'CLI automation',
          'IDE integration'
        ]
      }
    };
  }

  async configure(args) {
    return {
      success: true,
      message: 'Configure Task Master AI Providers',
      data: {
        supportedProviders: {
          anthropic: { name: 'Anthropic Claude', key: 'ANTHROPIC_API_KEY' },
          openai: { name: 'OpenAI', key: 'OPENAI_API_KEY' },
          google: { name: 'Google Gemini', key: 'GOOGLE_API_KEY' },
          perplexity: { name: 'Perplexity', key: 'PERPLEXITY_API_KEY' },
          groq: { name: 'Groq', key: 'GROQ_API_KEY' },
          xai: { name: 'xAI', key: 'XAI_API_KEY' },
          mistral: { name: 'Mistral', key: 'MISTRAL_API_KEY' },
          openrouter: { name: 'OpenRouter', key: 'OPENROUTER_API_KEY' },
          ollama: { name: 'Ollama (Local)', key: 'OLLAMA_BASE_URL' },
          lmstudio: { name: 'LM Studio (Local)', key: 'LMSTUDIO_BASE_URL' }
        },
        mcpServer: {
          description: 'Model Context Protocol server for IDE integration',
          supportedIDEs: ['Cursor AI', 'Lovable', 'Windsurf'],
          setupCommand: 'task-master mcp setup'
        },
        documentation: `${this.repository}#configuration`
      }
    };
  }
}

module.exports = ClaudeTaskMaster;
