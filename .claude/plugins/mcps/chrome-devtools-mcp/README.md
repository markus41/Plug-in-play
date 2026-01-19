# Chrome DevTools MCP Integration

Model Context Protocol server that enables AI agents to control and inspect live Chrome browsers for debugging, performance analysis, and automation.

## Overview

**Chrome DevTools MCP** bridges AI coding assistants (Gemini, Claude, Cursor, GitHub Copilot) with Chrome DevTools, enabling real-time browser control, performance insights, advanced debugging, and reliable automation.

## Key Features

- **Performance Insights** - Collect DevTools traces and extract actionable performance data
- **Advanced Debugging** - Analyze network requests, take screenshots, inspect console output
- **Reliable Automation** - Uses Puppeteer for automation with browser state synchronization
- **Network Inspection** - Monitor and analyze all network activity
- **Screenshots** - Capture page state at any time
- **Console Analysis** - Track JavaScript errors and logs

## Commands

### `/chrome-mcp-install`
Get installation instructions for Chrome DevTools MCP.

### `/chrome-mcp-config [tool]`
Configure Chrome DevTools MCP for your AI tool (claude, cursor, or generic).

**Example:**
```
/chrome-mcp-config claude
/chrome-mcp-config cursor
```

### `/chrome-mcp-features`
List all features and capabilities.

## Installation

### Requirements
- Node.js v20.19+ (or higher LTS)
- Current stable Chrome installation
- npm package manager

### Install via npm
```bash
npm i chrome-devtools-mcp
```

### Run Directly with npx
```bash
npx -y chrome-devtools-mcp@latest
```

## Configuration

### For Claude CLI
```bash
claude mcp add chrome-devtools npx chrome-devtools-mcp@latest
```

### For Generic MCP Client
Add to your MCP client configuration:

```json
{
  "mcpServers": {
    "chrome-devtools": {
      "command": "npx",
      "args": ["-y", "chrome-devtools-mcp@latest"]
    }
  }
}
```

### For Cursor AI
Add to `~/.cursor/settings.json`:

```json
{
  "mcp.servers": {
    "chrome-devtools": {
      "command": "npx",
      "args": ["-y", "chrome-devtools-mcp@latest"]
    }
  }
}
```

## Features & Capabilities

### 1. Performance Insights
- Collect Chrome DevTools performance traces
- Extract Core Web Vitals metrics
- Identify performance bottlenecks
- Generate performance reports
- Compare performance over time

### 2. Advanced Debugging
- **Network Analysis**
  - Monitor all HTTP/HTTPS requests
  - Inspect request/response headers
  - Analyze payload sizes
  - Identify failed requests
  - Track API calls

- **Console Monitoring**
  - Capture console.log output
  - Track JavaScript errors
  - Monitor warnings and info messages
  - Export console history

- **Screenshots**
  - Full-page screenshots
  - Element-specific screenshots
  - Screenshot comparison
  - Visual regression testing

### 3. Reliable Automation
- **Puppeteer Integration**
  - Navigate to URLs
  - Click elements
  - Fill forms
  - Execute JavaScript
  - Wait for network idle
  - Handle popups and alerts

- **State Synchronization**
  - Wait for page load
  - Wait for element visibility
  - Wait for network requests
  - Custom wait conditions

### 4. Real-Time Verification
- Verify AI-generated code in browser
- Test changes immediately
- Validate styling and layout
- Check responsiveness
- Confirm functionality

## Use Cases

### For AI-Generated Code
```
Ask Claude: "Create a responsive navigation bar and verify it works in Chrome"
```
Claude can generate the code and immediately test it using Chrome DevTools MCP.

### For Performance Optimization
```
Ask Claude: "Analyze the performance of example.com and suggest improvements"
```
Claude can collect performance traces and provide data-driven recommendations.

### For Debugging
```
Ask Claude: "Debug the network errors on my application at localhost:3000"
```
Claude can inspect network requests, console errors, and diagnose issues.

### For Automated Testing
```
Ask Claude: "Test the login flow on my app and report any issues"
```
Claude can automate the test and report results with screenshots.

## Security Note

⚠️ **Important:** Chrome DevTools MCP exposes the content and debug data from Chrome to MCP clients (AI agents). **Avoid using it where highly sensitive data is present.**

- Use separate Chrome profiles for development
- Don't use with banking or sensitive accounts
- Be cautious with production environments
- Review what data is accessible to AI

## What AI Agents Can Do

With Chrome DevTools MCP, your AI assistant can:

- ✅ Navigate to any URL
- ✅ Take screenshots
- ✅ Inspect network requests
- ✅ Read console output
- ✅ Execute JavaScript
- ✅ Click and interact with pages
- ✅ Collect performance metrics
- ✅ Analyze page structure
- ✅ Test responsiveness
- ✅ Validate accessibility
- ✅ Check SEO elements
- ✅ Debug runtime errors

## Documentation

- **Repository:** [github.com/ChromeDevTools/chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp)
- **Blog Post:** [Chrome DevTools (MCP) for your AI agent](https://developer.chrome.com/blog/chrome-devtools-mcp)
- **Tutorial:** [Step-by-Step Guide to Chrome DevTools MCP](https://dev.to/proflead/a-step-by-step-guide-to-chrome-devtools-mcp-for-ai-assistants-337f)
- **npm Package:** [chrome-devtools-mcp](https://www.npmjs.com/package/chrome-devtools-mcp)

## Examples

### Performance Analysis
```javascript
// AI can collect and analyze performance
const trace = await chrome.collectTrace('https://example.com');
const metrics = await chrome.analyzeMetrics(trace);
console.log(`LCP: ${metrics.lcp}ms, FCP: ${metrics.fcp}ms`);
```

### Network Debugging
```javascript
// AI can monitor network requests
await chrome.navigate('https://example.com');
const requests = await chrome.getNetworkLog();
const failedRequests = requests.filter(r => r.status >= 400);
```

### Automated Testing
```javascript
// AI can automate user interactions
await chrome.navigate('https://example.com/login');
await chrome.fill('#username', 'testuser');
await chrome.fill('#password', 'testpass');
await chrome.click('#login-button');
await chrome.waitForNavigation();
const screenshot = await chrome.screenshot();
```

## Requirements

| Requirement | Version |
|-------------|---------|
| Node.js | 20.19+ |
| Chrome | Current stable |
| npm | Latest |

## License

Apache-2.0 - See repository for details

---

**Official Chrome DevTools project by the Chrome team**
