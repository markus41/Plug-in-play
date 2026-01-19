# Contributing to Claude Plugin Marketplace

Thank you for your interest in contributing to the Claude Plugin Marketplace! This document provides guidelines for contributing.

## Table of Contents

1. [Code of Conduct](#code-of-conduct)
2. [Getting Started](#getting-started)
3. [How to Contribute](#how-to-contribute)
4. [Plugin Guidelines](#plugin-guidelines)
5. [Development Process](#development-process)
6. [Pull Request Process](#pull-request-process)
7. [Community](#community)

## Code of Conduct

### Our Pledge

We are committed to providing a welcoming and inspiring community for all.

### Our Standards

**Positive behavior includes:**

- Using welcoming and inclusive language
- Being respectful of differing viewpoints
- Gracefully accepting constructive criticism
- Focusing on what is best for the community
- Showing empathy towards others

**Unacceptable behavior includes:**

- Harassment or discriminatory language
- Trolling or insulting comments
- Personal or political attacks
- Publishing others' private information
- Other conduct which could be considered inappropriate

## Getting Started

### Prerequisites

- Node.js 18 or higher
- Git
- A GitHub account

### Setup

1. Fork the repository
2. Clone your fork:
   ```bash
   git clone https://github.com/YOUR_USERNAME/Plug-in-play.git
   cd Plug-in-play
   ```
3. Add upstream remote:
   ```bash
   git remote add upstream https://github.com/markus41/Plug-in-play.git
   ```

## How to Contribute

### Types of Contributions

We welcome various types of contributions:

1. **New Plugins** - Create plugins for the marketplace
2. **Bug Fixes** - Fix issues in existing plugins
3. **Documentation** - Improve docs and examples
4. **Tests** - Add or improve test coverage
5. **Features** - Enhance the plugin system
6. **Reviews** - Review pull requests

### Finding Issues

- Check the [issue tracker](https://github.com/markus41/Plug-in-play/issues)
- Look for issues labeled `good first issue` or `help wanted`
- Join discussions in [GitHub Discussions](https://github.com/markus41/Plug-in-play/discussions)

## Plugin Guidelines

### Quality Standards

All plugins must meet these standards:

1. **Functionality**
   - Works as documented
   - Handles errors gracefully
   - Performs efficiently

2. **Code Quality**
   - Clean, readable code
   - Proper error handling
   - Follows JavaScript best practices

3. **Documentation**
   - Complete README.md
   - Inline code comments
   - Usage examples

4. **Security**
   - No security vulnerabilities
   - Proper input validation
   - Minimal permissions

5. **Testing**
   - Unit tests included
   - Integration tests where applicable
   - All tests passing

### Plugin Categories

Choose the appropriate category:

- **slash-commands** - Quick access commands
- **hooks** - Lifecycle event handlers
- **skills** - Advanced capabilities
- **agents** - Autonomous task orchestrators
- **tools** - External tool integrations
- **mcps** - Model Context Protocols

### Naming Conventions

- Plugin names: lowercase with hyphens (e.g., `my-plugin`)
- Display names: Title Case (e.g., "My Plugin")
- File names: lowercase (e.g., `index.js`, `manifest.json`)
- Class names: PascalCase (e.g., `MyPlugin`)
- Method names: camelCase (e.g., `executeTask`)

## Development Process

### 1. Create a Branch

```bash
git checkout -b feature/my-new-plugin
# or
git checkout -b fix/bug-description
```

Branch naming:
- `feature/` - New features or plugins
- `fix/` - Bug fixes
- `docs/` - Documentation changes
- `test/` - Test additions/changes
- `refactor/` - Code refactoring

### 2. Develop Your Plugin

Follow the [Plugin Development Guide](PLUGIN_DEVELOPMENT.md):

```bash
# Create plugin structure
mkdir -p .claude/plugins/[category]/[plugin-name]

# Create manifest.json
# Create index.js
# Create README.md
# Create tests
```

### 3. Test Your Changes

```bash
# Run tests
npm test

# Validate manifest
npm run validate

# Test plugin locally
npm run test-plugin [plugin-name]
```

### 4. Commit Your Changes

Write clear commit messages:

```bash
git add .
git commit -m "feat(slash-commands): add quick-search plugin

- Implement /search command
- Add /find-file command
- Add /grep command with regex support
- Include comprehensive tests
"
```

Commit message format:
```
type(scope): subject

body

footer
```

Types:
- `feat` - New feature
- `fix` - Bug fix
- `docs` - Documentation
- `test` - Tests
- `refactor` - Code refactoring
- `style` - Formatting
- `chore` - Maintenance

### 5. Push to Your Fork

```bash
git push origin feature/my-new-plugin
```

## Pull Request Process

### 1. Create Pull Request

- Go to your fork on GitHub
- Click "New Pull Request"
- Select your branch
- Fill in the PR template

### 2. PR Description

Include:

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] New plugin
- [ ] Bug fix
- [ ] Documentation
- [ ] Feature enhancement

## Plugin Category
- [ ] slash-commands
- [ ] hooks
- [ ] skills
- [ ] agents
- [ ] tools
- [ ] mcps

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex code
- [ ] Documentation updated
- [ ] Tests added/updated
- [ ] All tests passing
- [ ] No security vulnerabilities

## Testing
Describe testing performed

## Screenshots (if applicable)
Add screenshots for UI changes
```

### 3. Review Process

1. Automated checks run
2. Maintainer reviews code
3. Address feedback
4. Approval and merge

### 4. Addressing Feedback

```bash
# Make changes based on feedback
git add .
git commit -m "fix: address review feedback"
git push origin feature/my-new-plugin
```

## Plugin Review Criteria

Reviewers check for:

### Functionality
- [ ] Plugin works as described
- [ ] All commands/features functional
- [ ] Error handling works
- [ ] Edge cases handled

### Code Quality
- [ ] Clean, readable code
- [ ] Proper structure
- [ ] No code duplication
- [ ] Follows best practices

### Documentation
- [ ] README complete
- [ ] Usage examples clear
- [ ] Configuration documented
- [ ] Comments where needed

### Security
- [ ] Input validation
- [ ] No security vulnerabilities
- [ ] Appropriate permissions
- [ ] No exposed secrets

### Testing
- [ ] Tests included
- [ ] Good test coverage
- [ ] All tests passing
- [ ] Edge cases tested

### Performance
- [ ] No performance issues
- [ ] Efficient algorithms
- [ ] Resource cleanup

## Style Guide

### JavaScript

```javascript
// Use modern JavaScript
class MyPlugin {
  constructor(context) {
    this.context = context;
  }

  async execute(args) {
    // Use async/await
    const result = await this.process(args);
    return result;
  }
}

// Use const/let, not var
const config = {...};
let counter = 0;

// Use template literals
const message = `Hello, ${name}!`;

// Use arrow functions for callbacks
array.map(item => item.value);
```

### JSON

```json
{
  "name": "plugin-name",
  "version": "1.0.0",
  "description": "Brief description",
  "author": {
    "name": "Your Name"
  }
}
```

### Documentation

- Use clear, concise language
- Include code examples
- Add usage examples
- Document all options

## Community

### Communication Channels

- **GitHub Issues** - Bug reports and feature requests
- **GitHub Discussions** - Questions and discussions
- **Pull Requests** - Code contributions

### Getting Help

Need help? Here's how:

1. Check existing documentation
2. Search closed issues
3. Ask in GitHub Discussions
4. Create a new issue

### Recognition

Contributors are recognized:

- Listed in README.md
- Mentioned in release notes
- Credited in plugin documentation

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

## Questions?

Don't hesitate to ask questions:

- Open a discussion
- Comment on an issue
- Reach out to maintainers

---

Thank you for contributing! 🎉
