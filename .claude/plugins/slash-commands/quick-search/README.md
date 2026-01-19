# Quick Search Plugin

Fast codebase search capabilities via slash commands.

## Commands

### `/search <pattern> [options]`
Search for code patterns in the codebase.

**Example:**
```
/search "function handleSubmit"
/search "TODO" --max-results=100
```

### `/find-file <filename>`
Find files by name or path.

**Example:**
```
/find-file "config.json"
/find-file "*.tsx"
```

### `/grep <regex> [path]`
Advanced grep search with regex support.

**Example:**
```
/grep "class \w+Component" src/
/grep "^import.*React" 
```

## Configuration

- `maxResults`: Maximum number of results to return (default: 50)
- `caseSensitive`: Enable case-sensitive search (default: false)
- `includeHidden`: Include hidden files in search (default: false)
