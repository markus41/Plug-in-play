/**
 * Chrome DevTools MCP Integration Plugin
 * 
 * Model Context Protocol server for Chrome DevTools
 * - Control and inspect live Chrome browsers from AI agents
 * - Performance insights and debugging
 * - Network analysis and screenshots
 * - Reliable automation with Puppeteer
 * 
 * Repository: https://github.com/ChromeDevTools/chrome-devtools-mcp
 * License: Apache-2.0
 */

class ChromeDevToolsMCP {
  constructor(context) {
    this.context = context;
    this.config = context.getConfiguration('chrome-devtools-mcp');
    this.repository = this.config.repository || 'https://github.com/ChromeDevTools/chrome-devtools-mcp';
  }

  register() {
    return {
      '/chrome-mcp-install': this.install.bind(this),
      '/chrome-mcp-config': this.configure.bind(this),
      '/chrome-mcp-features': this.listFeatures.bind(this)
    };
  }

  async install(args) {
    return {
      success: true,
      message: 'Chrome DevTools MCP Installation',
      data: {
        requirements: {
          node: 'Node.js v20.19+ (or higher LTS)',
          chrome: 'Current stable Chrome installation',
          npm: 'npm package manager'
        },
        installation: {
          npm: {
            command: 'npm i chrome-devtools-mcp',
            description: 'Install as project dependency'
          },
          npx: {
            command: 'npx -y chrome-devtools-mcp@latest',
            description: 'Run directly without installation'
          }
        },
        mcpConfiguration: {
          description: 'Add to your MCP client configuration',
          config: {
            mcpServers: {
              'chrome-devtools': {
                command: 'npx',
                args: ['-y', 'chrome-devtools-mcp@latest']
              }
            }
          }
        },
        claudeIntegration: {
          command: 'claude mcp add chrome-devtools npx chrome-devtools-mcp@latest',
          description: 'Add to Claude CLI'
        },
        repository: this.repository,
        documentation: 'https://developer.chrome.com/blog/chrome-devtools-mcp'
      }
    };
  }

  async configure(args) {
    const tool = args[0] || 'claude';
    
    const configurations = {
      claude: {
        name: 'Claude',
        command: 'claude mcp add chrome-devtools npx chrome-devtools-mcp@latest',
        configFile: '~/.claude/config.json'
      },
      cursor: {
        name: 'Cursor AI',
        configFile: '~/.cursor/settings.json',
        config: {
          'mcp.servers': {
            'chrome-devtools': {
              command: 'npx',
              args: ['-y', 'chrome-devtools-mcp@latest']
            }
          }
        }
      },
      generic: {
        name: 'Generic MCP Client',
        description: 'Add chrome-devtools-mcp to your MCP client configuration',
        config: {
          mcpServers: {
            'chrome-devtools': {
              command: 'npx',
              args: ['-y', 'chrome-devtools-mcp@latest']
            }
          }
        }
      }
    };

    const config = configurations[tool] || configurations.generic;

    return {
      success: true,
      message: `Configure Chrome DevTools MCP for ${config.name}`,
      data: {
        tool: config.name,
        command: config.command,
        configFile: config.configFile,
        configuration: config.config,
        description: config.description,
        documentation: this.repository
      }
    };
  }

  async listFeatures(args) {
    return {
      success: true,
      message: 'Chrome DevTools MCP Features',
      data: {
        capabilities: {
          performanceInsights: {
            name: 'Performance Insights',
            description: 'Collect DevTools traces and extract actionable performance data',
            useCase: 'Performance auditing and optimization'
          },
          advancedDebugging: {
            name: 'Advanced Debugging',
            description: 'Analyze network requests, take screenshots, inspect console output',
            useCase: 'Runtime error diagnosis and debugging'
          },
          reliableAutomation: {
            name: 'Reliable Automation',
            description: 'Uses Puppeteer for browser automation with state synchronization',
            useCase: 'User behavior simulation and testing'
          },
          networkInspection: {
            name: 'Network Inspection',
            description: 'Monitor and analyze all network requests and responses',
            useCase: 'API debugging and network optimization'
          },
          screenshots: {
            name: 'Screenshots',
            description: 'Capture page screenshots at any state',
            useCase: 'Visual regression testing and documentation'
          },
          consoleAnalysis: {
            name: 'Console Analysis',
            description: 'Capture and analyze browser console logs and errors',
            useCase: 'JavaScript error tracking and debugging'
          }
        },
        useCases: [
          'Real-time verification of AI-generated code in browser',
          'Automated diagnosis of runtime errors',
          'Performance auditing with DevTools tracing',
          'Network problem analysis',
          'Layout issue detection',
          'Continuous integration testing'
        ],
        securityNote: 'Exposes browser content and debug data to MCP clients. Avoid use with highly sensitive data.',
        documentation: {
          github: this.repository,
          blog: 'https://developer.chrome.com/blog/chrome-devtools-mcp',
          guide: 'https://dev.to/proflead/a-step-by-step-guide-to-chrome-devtools-mcp-for-ai-assistants-337f'
        }
      }
    };
  }
}

module.exports = ChromeDevToolsMCP;
