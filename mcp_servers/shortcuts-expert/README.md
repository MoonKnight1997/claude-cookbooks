# Shortcuts Expert MCP Server

An MCP (Model Context Protocol) server that provides expert guidance for building powerful Apple Shortcuts across iOS, iPadOS, and macOS platforms.

## Overview

This MCP server gives Claude access to comprehensive knowledge about Apple Shortcuts, including:

- **300+ Shortcuts actions** with detailed parameters and usage guidance
- **Proven design patterns** for common automation workflows
- **Best practices** for design, error handling, performance, and security
- **Platform-specific features** for iOS, iPadOS, and macOS
- **Validation tools** to review and improve shortcut designs

Perfect for anyone building shortcuts, from beginners learning the basics to advanced users creating complex automations.

## Features

### Tools

1. **search_actions** - Search for actions by name, category, or use case
   - Filter by category (Scripting, Web, Text, Documents, etc.)
   - Filter by platform (iOS, iPadOS, macOS)
   - Get parameters, tips, and examples

2. **get_action_details** - Get comprehensive details about specific actions
   - All parameters with types and requirements
   - Usage tips and best practices
   - Real-world examples

3. **find_patterns** - Find proven design patterns for your use case
   - Filter by difficulty level
   - Get action sequences
   - Implementation guidance

4. **get_best_practices** - Access best practices by category
   - Design principles
   - Error handling strategies
   - Performance optimization
   - Security guidelines
   - Maintainability tips
   - UX recommendations

5. **suggest_shortcut** - Get AI-powered suggestions for building shortcuts
   - Relevant use cases and examples
   - Recommended patterns
   - Key actions to consider

6. **get_platform_features** - Learn platform-specific capabilities
   - macOS-exclusive features (AppleScript, Shell Script, etc.)
   - iOS/iPadOS-exclusive features (NFC, Back Tap, etc.)
   - Cross-platform features

7. **validate_shortcut_design** - Validate and improve your shortcut
   - Identify strengths
   - Get improvement suggestions
   - Security and performance checks
   - Best practice checklist

### Resources

- Complete actions database
- Design patterns library
- Best practices guide
- Common use cases
- Action categories reference

## Installation

### Prerequisites

- Node.js 18 or higher
- npm or yarn
- Claude Desktop app or compatible MCP client

### Setup

1. **Clone and navigate to the directory:**

```bash
cd mcp_servers/shortcuts-expert
```

2. **Install dependencies:**

```bash
npm install
```

3. **Build the server:**

```bash
npm run build
```

### Configure Claude Desktop

Add the server to your Claude Desktop configuration:

**macOS:** `~/Library/Application Support/Claude/claude_desktop_config.json`

**Windows:** `%APPDATA%\Claude\claude_desktop_config.json`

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

Replace `/absolute/path/to/` with the actual path to your installation.

### Configure for Claudia.ai

If you're using Claudia.ai or another MCP client:

1. Build the server as shown above
2. Configure your client to run: `node /path/to/dist/index.js`
3. Ensure the process has access to stdio for communication

## Usage Examples

### Example 1: Finding Actions for API Integration

**User:** "I want to make HTTP requests to an API"

**Claude (using search_actions):**
```
Found 1 action:

## Get Contents of URL
**Category:** Web
**Platforms:** iOS, iPadOS, macOS
**Description:** Retrieves the contents from a URL on the web

**Common Uses:**
- API requests
- Downloading web content
- Webhook integrations
- Fetching data from web services

**Parameters:**
- **URL** (Text) *required*: The URL to fetch
- **Method** (Select): HTTP method (GET, POST, PUT, DELETE, PATCH)
- **Headers** (Dictionary): HTTP headers to include
- **Request Body** (Text): Body for POST/PUT requests
```

### Example 2: Learning a Design Pattern

**User:** "How do I process a list of files?"

**Claude (using find_patterns):**
```
Found 1 pattern:

## Batch Processing Pattern
**Difficulty:** intermediate
**Use Case:** Applying operations to lists of files, photos, or data

**Actions Sequence:**
1. Select Items (files, photos, etc.)
2. Repeat with Each
3. Process Action
4. Set Variable or Add to List
5. Show Results

**Implementation Tips:**
- Use "Repeat with Each" instead of counting
- Store results in a list variable
- Include progress notifications for long operations
- Handle errors gracefully within the loop
```

### Example 3: Building a Custom Shortcut

**User:** "I want to build a shortcut that fetches weather data and sends it as a morning notification"

**Claude (using suggest_shortcut):**
```
# Shortcut Suggestion: morning weather notification

## Similar Use Cases

### Morning Routine
Automate morning tasks like weather, calendar, news
**Difficulty:** beginner
**Suggested Actions:** Get Current Weather, Get Calendar Events, Get Contents of URL, Show Notification

## Key Actions to Consider

### Get Contents of URL
Retrieves the contents from a URL on the web
*Category: Web*

### Get Current Location
Gets your current location
*Category: Location*

### Show Notification
Displays a notification
*Category: Scripting*

### Format Date
Formats a date into text
*Category: Calendar*
```

### Example 4: Validating a Shortcut Design

**User:** "Can you review my shortcut? It has these actions: Get Contents of URL, Text, Send Message"

**Claude (using validate_shortcut_design):**
```
# Shortcut Design Validation

**Goal:** Send API data via message
**Actions (3):** Get Contents of URL → Text → Send Message

## ✅ Strengths
- Simple and focused design

## 💡 Suggestions
- Consider adding error handling with If statements to check for failures
- For API calls, ensure you validate responses with Get Dictionary Value and If statements
- Consider adding retry logic for network failures

## Best Practice Checklist
- [ ] Error handling for all operations that can fail
- [ ] User feedback on completion
- [ ] Input validation
- [x] Clear variable names
- [ ] Comments for complex logic
- [ ] Testing with edge cases
- [ ] Performance optimization for loops
- [x] Security review (no hardcoded credentials)
```

### Example 5: Getting Platform-Specific Info

**User:** "What can I do on macOS that I can't do on iOS?"

**Claude (using get_platform_features):**
```
# Platform-Specific Features

## macOS Exclusive Features

- Run AppleScript - Automate Mac applications
- Run Shell Script - Execute terminal commands
- More powerful file system access
- Keyboard Maestro integration
- Better clipboard history access
- Window management capabilities
```

## Common Use Cases

This MCP server can help you build shortcuts for:

- **Morning/Evening Routines** - Weather, calendar, news aggregation
- **Quick Note Taking** - Capture thoughts to various destinations
- **Image Processing** - Batch resize, convert, or watermark images
- **Time Tracking** - Log work hours to spreadsheets or services
- **Social Media Posting** - Format and share content across platforms
- **Smart Home Control** - Context-aware HomeKit automation
- **File Organization** - Automatically organize files by date/type
- **Expense Tracking** - Log expenses with timestamps
- **Meeting Preparation** - Gather materials and set up workspace
- **Content Summarization** - Extract and summarize web content
- **API Integrations** - Connect to web services and APIs
- **Automation Workflows** - Location, time, or event-based triggers

## Architecture

### Server Components

- **index.ts** - Main MCP server implementation with tool handlers
- **shortcuts-data.ts** - Comprehensive database of actions, patterns, and best practices

### Data Structure

The server maintains structured data for:
- 40+ common Shortcuts actions with full details
- 10+ proven design patterns
- 6 categories of best practices
- 10+ common use cases
- Platform-specific feature lists

### Tool Implementation

Each tool:
1. Validates input parameters
2. Searches/filters relevant data
3. Formats results in markdown
4. Returns structured responses
5. Handles errors gracefully

## Development

### Building

```bash
npm run build
```

### Watch Mode

```bash
npm run watch
```

### Adding New Actions

Edit `src/shortcuts-data.ts` and add to the `COMMON_ACTIONS` array:

```typescript
{
  name: 'Your Action Name',
  category: 'Category',
  description: 'What it does',
  platforms: ['iOS', 'iPadOS', 'macOS'],
  commonUses: ['Use case 1', 'Use case 2'],
  parameters: [
    {
      name: 'Parameter Name',
      type: 'Type',
      required: true,
      description: 'What this parameter does'
    }
  ],
  tips: ['Tip 1', 'Tip 2'],
  examples: ['Example 1', 'Example 2']
}
```

### Adding New Patterns

Add to the `SHORTCUT_PATTERNS` array:

```typescript
{
  name: 'Pattern Name',
  description: 'What this pattern does',
  difficulty: 'beginner' | 'intermediate' | 'advanced',
  useCase: 'When to use this pattern',
  actions: ['Action 1', 'Action 2', 'Action 3'],
  tips: ['Tip 1', 'Tip 2']
}
```

## Tips for Using with Claude

### Be Specific

Instead of "help me with shortcuts", try:
- "I need to fetch data from a REST API in a shortcut"
- "How do I process a list of photos in batch?"
- "What's the best way to handle errors in shortcuts?"

### Combine Tools

Claude can use multiple tools in sequence:
1. `search_actions` to find relevant actions
2. `get_action_details` for deep dives
3. `find_patterns` for implementation guidance
4. `validate_shortcut_design` for review

### Iterate

Start with `suggest_shortcut`, then:
- Search for specific actions you need
- Find relevant patterns
- Validate your design
- Get best practices for your use case

## Advanced Features

### Automation Integration

This MCP server pairs well with:
- Personal Automation triggers
- Focus Mode integration
- Time/location-based automation
- NFC tags and Back Tap (iOS)
- AppleScript/Shell scripts (macOS)

### Cross-Platform Development

Get platform-specific guidance:
- iOS/iPadOS exclusive features
- macOS exclusive capabilities
- Cross-platform compatibility checks

### Complex Workflows

Support for advanced patterns:
- API integrations with error handling
- Multi-service coordination
- Data transformation pipelines
- Modular shortcut libraries
- Context-aware automation

## Troubleshooting

### Server Won't Start

1. Verify Node.js version: `node --version` (should be 18+)
2. Rebuild: `npm run build`
3. Check the path in your MCP configuration
4. Look for errors in Claude Desktop logs

### Tools Not Appearing

1. Restart Claude Desktop after configuration changes
2. Verify the JSON configuration is valid
3. Check that the path uses forward slashes (even on Windows in JSON)

### No Results from Searches

- Try broader search terms
- Use category filters
- Browse resources to see available data
- Try `suggest_shortcut` for custom recommendations

## Resources

### Official Apple Documentation

- [Shortcuts User Guide](https://support.apple.com/guide/shortcuts/)
- [Shortcuts Developer Documentation](https://developer.apple.com/documentation/shortcuts)

### Community

- [r/shortcuts](https://reddit.com/r/shortcuts) - Reddit community
- [MacStories Shortcuts Archive](https://www.macstories.net/shortcuts/)
- [RoutineHub](https://routinehub.co/) - Shortcut sharing platform

## Contributing

To contribute new actions, patterns, or improvements:

1. Edit the data in `src/shortcuts-data.ts`
2. Test your changes: `npm run build && npm start`
3. Submit your improvements

## License

MIT License - See LICENSE file for details

## Support

For issues or questions:
- Check the troubleshooting section
- Review the examples above
- Consult Apple's Shortcuts documentation

---

**Note:** This MCP server provides guidance and knowledge about Shortcuts. It cannot directly create or execute shortcuts - you'll need to build them in the Shortcuts app based on the guidance provided.
