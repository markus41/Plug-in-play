# Awesome Claude Skills Integration

Curated collection of practical Claude Skills for Claude.ai, Claude Code, and Claude API with 500+ app integrations through connect-apps plugin.

## Overview

**Awesome Claude Skills** is a comprehensive repository of modular, reusable workflows, scripts, and integrations that extend Claude's capabilities. Each skill is designed to enhance productivity across document processing, development, data analysis, business automation, and more.

## Key Features

- **Comprehensive Skill Library** - Curated skills across 9 categories
- **Connect-Apps Plugin** - Integrate with 500+ popular apps and services
- **Modular Design** - Each skill is self-contained and reusable
- **Easy Integration** - Simple SKILL.md files for quick adoption
- **Community-Driven** - Open source with active contributions
- **Production-Ready** - Battle-tested workflows and automation

## Commands

### `/skills-browse [category]`
Browse available Claude Skills by category.

**Examples:**
```
/skills-browse                       # List all categories
/skills-browse document-processing   # Browse document skills
/skills-browse development-code      # Browse coding skills
```

### `/skills-connect-apps`
Setup connect-apps plugin for 500+ app integrations.

**Example:**
```
/skills-connect-apps
```

### `/skills-install`
Install Awesome Claude Skills repository.

**Example:**
```
/skills-install
```

## Installation

### Clone Repository
```bash
git clone https://github.com/ComposioHQ/awesome-claude-skills
cd awesome-claude-skills
```

### Explore Skills
```bash
cat README.md    # View categorized list
ls -la           # Browse skill directories
```

### Use with Claude
1. Navigate to a skill directory
2. Open the `SKILL.md` file
3. Copy the skill content
4. Paste into Claude conversation
5. Follow the skill's instructions

## Skill Categories

### 1. Document Processing (6+ skills)
- **docx** - Create, edit, analyze Word documents
- **pdf-processor** - Process and extract data from PDFs
- **spreadsheet-analyzer** - Analyze Excel and CSV files
- **presentation-generator** - Create PowerPoint presentations
- **document-converter** - Convert between document formats
- **form-filler** - Automate form filling

### 2. Development & Code (6+ skills)
- **code-reviewer** - AI-powered code review
- **changelog-generator** - Auto-generate changelogs
- **dependency-updater** - Update project dependencies
- **test-generator** - Generate unit tests
- **documentation-generator** - Create documentation
- **api-client-generator** - Generate API clients

### 3. Data & Analysis (6+ skills)
- **data-visualizer** - Create data visualizations
- **csv-analyzer** - Analyze CSV data
- **json-processor** - Process JSON data
- **sql-query-builder** - Build SQL queries
- **data-cleaner** - Clean and normalize data
- **statistics-calculator** - Calculate statistics

### 4. Business & Marketing (6+ skills)
- **competitive-ads-extractor** - Extract ad data
- **seo-analyzer** - Analyze SEO metrics
- **content-optimizer** - Optimize content
- **email-campaign-builder** - Build email campaigns
- **social-media-scheduler** - Schedule posts
- **analytics-reporter** - Generate analytics reports

### 5. Communication & Writing (6+ skills)
- **email-composer** - Compose professional emails
- **meeting-insights-analyzer** - Analyze meeting notes
- **translation-assistant** - Translate content
- **grammar-checker** - Check grammar and style
- **content-rewriter** - Rewrite content
- **summarizer** - Summarize long documents

### 6. Creative & Media (6+ skills)
- **image-enhancer** - Enhance images
- **video-downloader** - Download videos
- **thumbnail-generator** - Generate thumbnails
- **subtitle-generator** - Generate subtitles
- **audio-transcriber** - Transcribe audio
- **meme-generator** - Create memes

### 7. Productivity (6+ skills)
- **task-organizer** - Organize tasks
- **calendar-optimizer** - Optimize schedules
- **note-taker** - Take structured notes
- **bookmark-manager** - Manage bookmarks
- **file-organizer** - Organize files
- **reminder-setter** - Set reminders

### 8. Security (5+ skills)
- **password-generator** - Generate secure passwords
- **security-auditor** - Audit security
- **vulnerability-scanner** - Scan for vulnerabilities
- **encryption-helper** - Encrypt/decrypt data
- **access-control-checker** - Check access controls

### 9. Project Management (6+ skills)
- **sprint-planner** - Plan sprints
- **issue-tracker** - Track issues
- **resource-allocator** - Allocate resources
- **timeline-generator** - Generate timelines
- **burndown-chart** - Create burndown charts
- **status-reporter** - Generate status reports

## Connect-Apps Plugin - 500+ Integrations

The **connect-apps** plugin is the crown jewel of Awesome Claude Skills, enabling Claude to interact with 500+ popular apps and services.

### Supported Integrations

#### Communication
- 📧 **Email:** Gmail, Outlook, SendGrid
- 💬 **Chat:** Slack, Teams, Discord, Telegram
- 📞 **Video:** Zoom, Google Meet

#### Development
- 🐙 **Version Control:** GitHub, GitLab, Bitbucket
- 🐛 **Issue Tracking:** Jira, Linear, Asana, Trello
- 🚀 **CI/CD:** GitHub Actions, CircleCI, Jenkins

#### Cloud & Infrastructure
- ☁️ **Cloud Providers:** AWS, GCP, Azure
- 🐳 **Containers:** Docker, Kubernetes
- 📊 **Monitoring:** Datadog, New Relic, Grafana

#### Data & Productivity
- 📊 **Spreadsheets:** Google Sheets, Excel, Airtable
- 📅 **Calendar:** Google Calendar, Outlook Calendar
- 📝 **Documents:** Google Docs, Notion, Confluence

#### Business Tools
- 💰 **CRM:** Salesforce, HubSpot, Pipedrive
- 💳 **Payments:** Stripe, PayPal
- 📈 **Analytics:** Google Analytics, Mixpanel

### Setup Connect-Apps

1. **Clone Repository**
   ```bash
   git clone https://github.com/ComposioHQ/awesome-claude-skills
   cd awesome-claude-skills/connect-apps
   ```

2. **Install Plugin**
   Follow instructions in `connect-apps/README.md`

3. **Setup & Authenticate**
   - Provide API key
   - Authenticate required apps
   - Configure permissions

4. **Start Using**
   ```
   "Send email to team@company.com about the release"
   "Create GitHub issue for authentication bug"
   "Post deployment summary to #engineering"
   ```

### Connect-Apps Examples

#### Send Email
```
"Send email to john@company.com with subject 'Meeting Notes' 
and attach the document we just created"
```

#### Create GitHub Issue
```
"Create a GitHub issue in repo 'myapp' titled 'Fix login bug'
with description from the error analysis we just did"
```

#### Post to Slack
```
"Post the deployment summary to #engineering channel on Slack"
```

#### Schedule Meeting
```
"Schedule a meeting for tomorrow at 2pm with the engineering team
titled 'Sprint Planning'"
```

#### Update Spreadsheet
```
"Add the performance metrics to the Google Sheet named 'Q1 Dashboard'
in the 'Weekly Data' tab"
```

## Using Skills

### Individual Skills
1. Browse skill categories with `/skills-browse`
2. Navigate to skill directory
3. Read `SKILL.md` for instructions
4. Copy skill content to Claude
5. Follow skill-specific usage

### Combining Skills
Create workflows by combining multiple skills:

```
1. Use data-visualizer to analyze sales data
2. Use content-optimizer to write summary
3. Use email-composer to draft report
4. Use connect-apps to send via Gmail
```

### Customizing Skills
Skills are modular and can be customized:

1. Copy skill template
2. Modify for specific use case
3. Add custom logic or steps
4. Save as new skill
5. Share with community

## Skill Structure

Each skill folder contains:

- `SKILL.md` - Main skill documentation and instructions
- `README.md` - Overview and usage examples (optional)
- Scripts/templates - Automation files (for advanced skills)
- Examples - Sample inputs/outputs

### Typical SKILL.md Format
```markdown
# Skill Name

## Purpose
What this skill does

## Usage
How to activate and use the skill

## Parameters
Required inputs

## Output
Expected results

## Examples
Sample use cases
```

## Contributing

Awesome Claude Skills is community-driven! Contribute by:

1. **Creating New Skills**
   - Identify a use case
   - Create skill directory
   - Write SKILL.md
   - Add examples
   - Submit PR

2. **Improving Existing Skills**
   - Test skills
   - Report issues
   - Suggest improvements
   - Submit PRs

3. **Sharing Use Cases**
   - Document workflows
   - Share combinations
   - Write tutorials

## Documentation

- **Repository:** [github.com/ComposioHQ/awesome-claude-skills](https://github.com/ComposioHQ/awesome-claude-skills)
- **Connect-Apps:** [connect-apps/README.md](https://github.com/ComposioHQ/awesome-claude-skills/tree/main/connect-apps)
- **Contributing:** [CONTRIBUTING.md](https://github.com/ComposioHQ/awesome-claude-skills/blob/main/CONTRIBUTING.md)

## Community

- **GitHub:** Star the repository and follow updates
- **Issues:** Report bugs or request skills
- **Discussions:** Share ideas and use cases
- **Pull Requests:** Contribute new skills

## Requirements

- Claude.ai, Claude Code, or Claude API access
- Git (for cloning repository)
- API keys (for connect-apps plugin)
- App access (for specific integrations)

## License

MIT - See repository for details

---

**Join the community and enhance Claude with practical, production-ready skills!**
