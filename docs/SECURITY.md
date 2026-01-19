# Security Policy

## Supported Versions

We release patches for security vulnerabilities in the following versions:

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |

## Reporting a Vulnerability

We take the security of the Claude Plugin Marketplace seriously. If you discover a security vulnerability, please report it responsibly.

### How to Report

**DO NOT** create a public GitHub issue for security vulnerabilities.

Instead, please report security vulnerabilities by:

1. **Email**: Send details to security@example.com
2. **GitHub Security Advisory**: Use the [private vulnerability reporting](https://github.com/markus41/Plug-in-play/security/advisories/new) feature

### What to Include

Please include the following information:

- Type of vulnerability
- Full path of affected files
- Location of the affected code (tag/branch/commit)
- Step-by-step instructions to reproduce
- Proof-of-concept or exploit code (if possible)
- Impact of the vulnerability
- Suggested remediation (if any)

### Response Timeline

- **Initial Response**: Within 48 hours
- **Status Update**: Within 7 days
- **Fix Timeline**: Depends on severity
  - Critical: Within 7 days
  - High: Within 30 days
  - Medium: Within 90 days
  - Low: Next scheduled release

### Disclosure Policy

- We will confirm receipt of your vulnerability report
- We will provide regular updates on our progress
- We will notify you when the vulnerability is fixed
- We will publicly acknowledge your responsible disclosure (if desired)

## Security Best Practices for Plugin Development

### 1. Input Validation

Always validate and sanitize inputs:

```javascript
// Good
function processInput(input) {
  if (typeof input !== 'string') {
    throw new Error('Invalid input type');
  }
  
  const sanitized = input.trim().substring(0, 1000);
  return sanitized;
}

// Bad - No validation
function processInput(input) {
  return input;
}
```

### 2. Output Sanitization

Sanitize outputs to prevent injection attacks:

```javascript
// Good
function sanitizeOutput(text) {
  return text
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;');
}

// Bad - Raw output
function render(html) {
  element.innerHTML = html;  // XSS vulnerability
}
```

### 3. Secrets Management

Never hardcode secrets:

```javascript
// Bad - Hardcoded secret
const API_KEY = 'sk-1234567890abcdef';

// Good - Environment variable
const API_KEY = process.env.API_KEY;

// Better - Secure secret store
const API_KEY = await context.getSecret('api-key');
```

### 4. Permissions

Request only necessary permissions:

```json
{
  "permissions": ["read"]  // Minimal permissions
}
```

Avoid requesting broad permissions:

```json
{
  "permissions": ["read", "write", "execute", "network", "filesystem"]  // Too broad
}
```

### 5. Code Injection Prevention

Avoid `eval()` and similar functions:

```javascript
// Bad - Code injection risk
eval(userInput);
new Function(userInput)();

// Good - Use safe alternatives
const result = JSON.parse(userInput);
```

### 6. Path Traversal Prevention

Validate file paths:

```javascript
// Good
function safePath(userPath) {
  const path = require('path');
  const basePath = '/safe/directory';
  const fullPath = path.resolve(basePath, userPath);
  
  if (!fullPath.startsWith(basePath)) {
    throw new Error('Path traversal detected');
  }
  
  return fullPath;
}

// Bad - No validation
function unsafePath(userPath) {
  return `/safe/directory/${userPath}`;  // Vulnerable to ../../../etc/passwd
}
```

### 7. Command Injection Prevention

Sanitize shell commands:

```javascript
// Good - Use safe APIs
const { execFile } = require('child_process');
execFile('git', ['log', '--oneline'], callback);

// Bad - Command injection risk
exec(`git log --author="${userInput}"`);  // Vulnerable to "; rm -rf /"
```

### 8. SQL Injection Prevention

Use parameterized queries:

```javascript
// Good - Parameterized query
db.query('SELECT * FROM users WHERE id = ?', [userId]);

// Bad - String concatenation
db.query(`SELECT * FROM users WHERE id = ${userId}`);
```

### 9. Rate Limiting

Implement rate limiting for expensive operations:

```javascript
class RateLimitedPlugin {
  constructor(context) {
    this.requestCounts = new Map();
    this.maxRequests = 100;
    this.timeWindow = 60000; // 1 minute
  }

  async checkRateLimit(userId) {
    const now = Date.now();
    const userRequests = this.requestCounts.get(userId) || [];
    
    // Remove old requests
    const recentRequests = userRequests.filter(
      time => now - time < this.timeWindow
    );
    
    if (recentRequests.length >= this.maxRequests) {
      throw new Error('Rate limit exceeded');
    }
    
    recentRequests.push(now);
    this.requestCounts.set(userId, recentRequests);
  }
}
```

### 10. Dependency Security

Keep dependencies updated and scan for vulnerabilities:

```bash
# Check for vulnerabilities
npm audit

# Update dependencies
npm update

# Fix vulnerabilities
npm audit fix
```

## Plugin Security Checklist

Before submitting a plugin, ensure:

- [ ] All inputs are validated
- [ ] All outputs are sanitized
- [ ] No hardcoded secrets or credentials
- [ ] Minimal permissions requested
- [ ] No use of `eval()` or `Function()`
- [ ] Safe file path handling
- [ ] Safe command execution
- [ ] Dependencies are up-to-date
- [ ] No known security vulnerabilities
- [ ] Security testing performed

## Common Vulnerabilities

### Cross-Site Scripting (XSS)

**Risk**: Malicious scripts executed in user's browser

**Prevention**:
```javascript
// Sanitize HTML content
function sanitizeHTML(html) {
  const div = document.createElement('div');
  div.textContent = html;
  return div.innerHTML;
}
```

### SQL Injection

**Risk**: Unauthorized database access or manipulation

**Prevention**:
```javascript
// Use parameterized queries
db.query('SELECT * FROM users WHERE email = ?', [email]);
```

### Command Injection

**Risk**: Arbitrary command execution on the system

**Prevention**:
```javascript
// Use safe APIs with argument arrays
execFile('command', [arg1, arg2]);
```

### Path Traversal

**Risk**: Unauthorized file access outside intended directory

**Prevention**:
```javascript
// Validate and normalize paths
const safePath = path.normalize(userPath).replace(/^(\.\.[\/\\])+/, '');
```

### Insecure Deserialization

**Risk**: Code execution through malicious serialized objects

**Prevention**:
```javascript
// Validate JSON structure
const schema = { type: 'object', properties: {...} };
validate(JSON.parse(data), schema);
```

## Security Updates

Subscribe to security updates:

- Watch the repository for security advisories
- Enable GitHub security alerts
- Follow release notes

## Bug Bounty Program

We currently do not have a formal bug bounty program, but we greatly appreciate responsible disclosure of security vulnerabilities.

## Contact

For security concerns:

- Email: security@example.com
- GitHub Security Advisory: [Create Advisory](https://github.com/markus41/Plug-in-play/security/advisories/new)

---

Thank you for helping keep the Claude Plugin Marketplace secure!
