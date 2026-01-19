/**
 * Awesome Claude Skills Integration Plugin
 * 
 * Curated collection of practical Claude Skills
 * - Document processing and editing
 * - Development and code tools
 * - Data analysis and visualization
 * - Business and marketing automation
 * - connect-apps plugin for 500+ app integrations
 * 
 * Repository: https://github.com/ComposioHQ/awesome-claude-skills
 * License: MIT
 */

class AwesomeClaudeSkills {
  constructor(context) {
    this.context = context;
    this.config = context.getConfiguration('awesome-claude-skills');
    this.repository = this.config.repository || 'https://github.com/ComposioHQ/awesome-claude-skills';
    
    // Skill categories
    this.categories = {
      'document-processing': [
        'docx', 'pdf-processor', 'spreadsheet-analyzer', 'presentation-generator',
        'document-converter', 'form-filler'
      ],
      'development-code': [
        'code-reviewer', 'changelog-generator', 'dependency-updater',
        'test-generator', 'documentation-generator', 'api-client-generator'
      ],
      'data-analysis': [
        'data-visualizer', 'csv-analyzer', 'json-processor',
        'sql-query-builder', 'data-cleaner', 'statistics-calculator'
      ],
      'business-marketing': [
        'competitive-ads-extractor', 'seo-analyzer', 'content-optimizer',
        'email-campaign-builder', 'social-media-scheduler', 'analytics-reporter'
      ],
      'communication-writing': [
        'email-composer', 'meeting-insights-analyzer', 'translation-assistant',
        'grammar-checker', 'content-rewriter', 'summarizer'
      ],
      'creative-media': [
        'image-enhancer', 'video-downloader', 'thumbnail-generator',
        'subtitle-generator', 'audio-transcriber', 'meme-generator'
      ],
      'productivity': [
        'task-organizer', 'calendar-optimizer', 'note-taker',
        'bookmark-manager', 'file-organizer', 'reminder-setter'
      ],
      'security': [
        'password-generator', 'security-auditor', 'vulnerability-scanner',
        'encryption-helper', 'access-control-checker'
      ],
      'project-management': [
        'sprint-planner', 'issue-tracker', 'resource-allocator',
        'timeline-generator', 'burndown-chart', 'status-reporter'
      ]
    };
  }

  register() {
    return {
      '/skills-browse': this.browse.bind(this),
      '/skills-connect-apps': this.connectApps.bind(this),
      '/skills-install': this.install.bind(this)
    };
  }

  async install(args) {
    return {
      success: true,
      message: 'Install Awesome Claude Skills',
      data: {
        installation: {
          clone: {
            command: 'git clone https://github.com/ComposioHQ/awesome-claude-skills',
            description: 'Clone the repository to access all skills'
          },
          explore: {
            command: 'cd awesome-claude-skills && cat README.md',
            description: 'Browse available skills'
          }
        },
        structure: {
          skillsDirectory: 'Each skill has its own folder',
          skillFile: 'SKILL.md contains usage instructions',
          scripts: 'Some skills include automation scripts'
        },
        usage: {
          individual: 'Copy SKILL.md content to Claude',
          workflow: 'Combine multiple skills for complex workflows',
          customize: 'Modify skills for specific use cases'
        },
        repository: this.repository,
        categories: Object.keys(this.categories).length,
        totalSkills: Object.values(this.categories).flat().length
      }
    };
  }

  async browse(args) {
    const category = args[0];
    
    if (category && this.categories[category]) {
      return {
        success: true,
        category,
        skills: this.categories[category],
        count: this.categories[category].length,
        description: this.getCategoryDescription(category)
      };
    }

    // List all categories
    const summary = Object.entries(this.categories).map(([cat, skills]) => ({
      category: cat,
      count: skills.length,
      examples: skills.slice(0, 3),
      description: this.getCategoryDescription(cat)
    }));

    return {
      success: true,
      message: 'Awesome Claude Skills Categories',
      data: {
        totalCategories: Object.keys(this.categories).length,
        totalSkills: Object.values(this.categories).flat().length,
        categories: summary,
        usage: 'Use /skills-browse [category] to see skills in a category',
        repository: this.repository
      }
    };
  }

  async connectApps(args) {
    return {
      success: true,
      message: 'Connect-Apps Plugin - 500+ App Integrations',
      data: {
        description: 'Enable Claude to interact with 500+ popular apps and services',
        capabilities: [
          'Send emails via Gmail, Outlook',
          'Create GitHub issues and PRs',
          'Post to Slack, Teams, Discord',
          'Manage Jira, Linear, Asana tasks',
          'Update Google Sheets, Airtable',
          'Schedule Calendar events',
          'Deploy to AWS, GCP, Azure',
          'Query databases',
          'Trigger webhooks',
          'And 490+ more integrations'
        ],
        installation: {
          step1: {
            command: 'Clone repository',
            action: 'git clone https://github.com/ComposioHQ/awesome-claude-skills'
          },
          step2: {
            command: 'Install connect-apps plugin',
            action: 'Follow instructions in connect-apps/README.md'
          },
          step3: {
            command: 'Setup and authenticate',
            action: 'Provide API key and authenticate apps'
          },
          step4: {
            command: 'Start using',
            action: 'Ask Claude to perform actions across integrated apps'
          }
        },
        examples: [
          'Send email: "Send email to team@company.com about the new release"',
          'Create issue: "Create GitHub issue for bug in authentication module"',
          'Post to Slack: "Post deployment summary to #engineering channel"',
          'Schedule meeting: "Schedule meeting for tomorrow at 2pm"'
        ],
        documentation: `${this.repository}/tree/main/connect-apps`,
        note: 'Requires API keys for the apps you want to integrate'
      }
    };
  }

  getCategoryDescription(category) {
    const descriptions = {
      'document-processing': 'Create, edit, and analyze documents in various formats',
      'development-code': 'Code tools for development, review, and documentation',
      'data-analysis': 'Analyze, visualize, and process data from various sources',
      'business-marketing': 'Business automation and marketing optimization tools',
      'communication-writing': 'Enhance communication and writing tasks',
      'creative-media': 'Create and enhance media content',
      'productivity': 'Boost productivity with organization and automation',
      'security': 'Security tools and best practices',
      'project-management': 'Manage projects, sprints, and resources'
    };
    return descriptions[category] || 'Various Claude skills';
  }

  getSkillsByUseCase(useCase) {
    const useCaseMap = {
      'development': ['code-reviewer', 'test-generator', 'documentation-generator'],
      'content': ['content-optimizer', 'grammar-checker', 'summarizer'],
      'automation': ['email-composer', 'task-organizer', 'calendar-optimizer'],
      'analysis': ['data-visualizer', 'csv-analyzer', 'statistics-calculator']
    };
    return useCaseMap[useCase] || [];
  }
}

module.exports = AwesomeClaudeSkills;
