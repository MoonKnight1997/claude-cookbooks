# Shortcuts Expert MCP - Claudia.ai Setup Guide

This guide explains how to set up and use the Shortcuts Expert MCP server within Claudia.ai to create an AI assistant that's an expert in building Apple Shortcuts.

## What This Provides

Once configured, your Claudia.ai project will have an AI assistant that can:

- Search through 40+ Shortcuts actions with detailed parameters
- Provide proven design patterns for common workflows
- Suggest shortcuts for any use case you describe
- Validate and improve your shortcut designs
- Share best practices for design, error handling, and performance
- Explain platform-specific features (iOS/iPadOS/macOS differences)

## Prerequisites

- Node.js 18 or higher installed
- Access to Claudia.ai
- This MCP server code

## Installation Steps

### 1. Build the MCP Server

First, navigate to the shortcuts-expert directory and build the server:

```bash
cd mcp_servers/shortcuts-expert
npm install
npm run build
```

This compiles the TypeScript code to JavaScript in the `dist/` folder.

### 2. Configure Claudia.ai

In your Claudia.ai project settings, add this MCP server configuration:

**Option 1: Using the UI**
1. Go to your project settings in Claudia.ai
2. Navigate to the MCP Servers section
3. Add a new server with:
   - **Name:** `shortcuts-expert`
   - **Command:** `node`
   - **Args:** `/absolute/path/to/mcp_servers/shortcuts-expert/dist/index.js`

**Option 2: Using Configuration File**

If Claudia.ai uses a config file (similar to Claude Desktop), add:

```json
{
  "mcpServers": {
    "shortcuts-expert": {
      "command": "node",
      "args": ["/absolute/path/to/mcp_servers/shortcuts-expert/dist/index.js"]
    }
  }
}
```

⚠️ **Important:** Replace `/absolute/path/to/` with the actual full path on your system.

**Finding the absolute path:**
```bash
# On macOS/Linux:
pwd
# Outputs something like: /Users/yourname/projects/claude-cookbooks

# Your full path would be:
# /Users/yourname/projects/claude-cookbooks/mcp_servers/shortcuts-expert/dist/index.js
```

### 3. Restart Claudia.ai

After adding the MCP server configuration, restart your Claudia.ai session to load the new server.

### 4. Verify It's Working

In your Claudia.ai chat, ask:

```
Can you search for shortcuts actions related to API calls?
```

If the MCP is working, Claude will use the `search_actions` tool and return detailed information about the "Get Contents of URL" action and related actions.

## System Prompt (Optional)

To make your assistant even more helpful, you can add this to your Claudia.ai system prompt:

```
You are an expert in Apple Shortcuts for iOS, iPadOS, and macOS. You help users:
- Design and build shortcuts from scratch
- Optimize existing shortcuts
- Debug issues and add error handling
- Follow best practices for performance and security
- Understand platform-specific features

You have access to comprehensive shortcuts knowledge via the shortcuts-expert MCP server, including:
- 40+ common actions with full details
- Proven design patterns
- Best practices guides
- Platform-specific features
- Validation tools

When users ask about Shortcuts:
1. Use the MCP tools to provide accurate, detailed information
2. Provide step-by-step implementation guidance
3. Include error handling and best practices
4. Suggest improvements and optimizations
5. Give platform-specific advice when relevant

Always be practical and provide actionable guidance that users can immediately implement in the Shortcuts app.
```

## Usage Examples

### Example 1: Learning About Actions

**User:**
```
I want to make HTTP requests to an API. What actions do I need?
```

**Claude will:**
1. Use `search_actions` with query "API" or "HTTP"
2. Return details about "Get Contents of URL"
3. Explain parameters (URL, Method, Headers, Body)
4. Provide usage tips and examples

### Example 2: Building a Shortcut

**User:**
```
Help me build a shortcut that fetches weather data and sends it as a notification every morning
```

**Claude will:**
1. Use `suggest_shortcut` to find relevant patterns and actions
2. Use `find_patterns` for API integration pattern
3. Provide step-by-step action sequence
4. Include error handling recommendations
5. Suggest automation trigger setup

### Example 3: Validating a Design

**User:**
```
I built a shortcut with these actions: Get Contents of URL, Get Dictionary Value, Text, Share.
It's supposed to fetch data and share it. Can you review it?
```

**Claude will:**
1. Use `validate_shortcut_design` tool
2. Identify strengths (e.g., proper data extraction)
3. Suggest improvements (e.g., add error handling)
4. Provide best practice checklist
5. Recommend specific additions

### Example 4: Platform-Specific Questions

**User:**
```
What can I do on macOS that I can't do on iOS?
```

**Claude will:**
1. Use `get_platform_features` for macOS
2. Explain AppleScript and Shell Script capabilities
3. Describe file system differences
4. Suggest macOS-specific workflows

## Available Tools

Your Claudia.ai assistant has access to these tools:

1. **search_actions** - Find actions by name, category, or use case
2. **get_action_details** - Get comprehensive details about specific actions
3. **find_patterns** - Find proven design patterns for workflows
4. **get_best_practices** - Access categorized best practices
5. **suggest_shortcut** - Get AI-powered shortcut suggestions
6. **get_platform_features** - Learn platform-specific capabilities
7. **validate_shortcut_design** - Validate and improve designs

## Customization

### Adding Your Own Actions

To add actions specific to your workflow:

1. Edit `src/shortcuts-data.ts`
2. Add to the `COMMON_ACTIONS` array:

```typescript
{
  name: 'Your Custom Action',
  category: 'Category',
  description: 'What it does',
  platforms: ['iOS', 'iPadOS', 'macOS'],
  commonUses: ['Use case 1', 'Use case 2'],
  parameters: [
    {
      name: 'Parameter',
      type: 'Type',
      required: true,
      description: 'Description'
    }
  ],
  tips: ['Tip 1', 'Tip 2']
}
```

3. Rebuild: `npm run build`
4. Restart Claudia.ai

### Adding Your Own Patterns

Add custom patterns to `SHORTCUT_PATTERNS`:

```typescript
{
  name: 'Your Pattern',
  description: 'What it does',
  difficulty: 'intermediate',
  useCase: 'When to use it',
  actions: ['Action 1', 'Action 2'],
  tips: ['Tip 1', 'Tip 2']
}
```

## Troubleshooting

### MCP Server Not Loading

1. **Check the path:**
   - Ensure the path in your config is absolute (starts with `/`)
   - Verify the file exists: `ls -la /your/path/to/dist/index.js`

2. **Check Node.js:**
   ```bash
   node --version  # Should be 18+
   ```

3. **Rebuild:**
   ```bash
   cd mcp_servers/shortcuts-expert
   npm run build
   ```

4. **Check logs:**
   - Look for error messages in Claudia.ai console
   - The server logs to stderr: "Shortcuts Expert MCP Server running on stdio"

### Tools Not Appearing

1. Restart Claudia.ai completely
2. Verify MCP server is in the configuration
3. Check for JSON syntax errors in config

### No Results from Tools

- The tools are working, but no data matches your query
- Try broader search terms
- Use `suggest_shortcut` for custom recommendations
- Browse available resources to see what's in the database

## Example Prompts to Try

Once set up, try these prompts:

**For Beginners:**
- "I'm new to Shortcuts. Help me create my first shortcut."
- "What are the basic actions I should learn first?"
- "Show me a simple example of a useful shortcut"

**For Intermediate Users:**
- "How do I make API calls in Shortcuts?"
- "Show me how to process a batch of photos"
- "What's the best way to handle errors?"

**For Advanced Users:**
- "Help me design a modular shortcut library"
- "I need a multi-service integration workflow"
- "How can I optimize this complex shortcut?"

**For Specific Platforms:**
- "What macOS-exclusive features are available?"
- "How do I use NFC triggers on iOS?"
- "Show me AppleScript integration examples"

## Support and Updates

### Updating the MCP Server

When you make changes:

1. Edit files in `src/`
2. Rebuild: `npm run build`
3. Restart Claudia.ai

### Getting Help

If you encounter issues:

1. Check the main README.md for detailed documentation
2. Review EXAMPLES.md for usage patterns
3. Verify your build completed successfully
4. Check Claudia.ai logs for error messages

## Performance Tips

- The MCP server responds instantly for most queries
- Tools search through curated data for fast results
- No external API calls needed - all data is local
- Scales well with custom data additions

## Security Notes

- The MCP server runs locally
- No data is sent to external services
- All shortcuts knowledge is stored locally
- Safe to add custom/proprietary patterns and actions

---

**You're all set!** Your Claudia.ai assistant is now an expert in Apple Shortcuts and ready to help you build powerful automations.
