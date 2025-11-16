# MCP Servers

This directory contains example MCP (Model Context Protocol) servers that extend Claude's capabilities with specialized knowledge and tools.

## What is MCP?

The Model Context Protocol (MCP) is an open protocol that enables AI assistants like Claude to securely access external tools, data sources, and services. MCP servers provide:

- **Tools** - Functions that Claude can call to perform actions
- **Resources** - Data that Claude can read and reference
- **Prompts** - Reusable prompt templates

## Available MCP Servers

### Shortcuts Expert

**Location:** `shortcuts-expert/`

An expert system for building Apple Shortcuts across iOS, iPadOS, and macOS.

**Capabilities:**
- Search 40+ Shortcuts actions with detailed parameters
- Find proven design patterns for common workflows
- Get best practices for design, error handling, and performance
- Suggest shortcuts for any use case
- Validate and improve shortcut designs
- Learn platform-specific features

**Use Cases:**
- Building shortcuts from scratch
- Optimizing existing shortcuts
- Learning Shortcuts automation
- Debugging and troubleshooting
- Cross-platform development

**Quick Start:**
```bash
cd shortcuts-expert
npm install
npm run build
```

See [shortcuts-expert/README.md](shortcuts-expert/README.md) for full documentation.

See [shortcuts-expert/CLAUDIA_SETUP.md](shortcuts-expert/CLAUDIA_SETUP.md) for Claudia.ai setup instructions.

## Using MCP Servers

### With Claude Desktop

Add to your Claude Desktop configuration file:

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

### With Claudia.ai

See the specific MCP server's documentation for Claudia.ai setup instructions.

### With Other MCP Clients

MCP servers use stdio for communication. Configure your client to run:

```bash
node /path/to/mcp-server/dist/index.js
```

## Creating Your Own MCP Server

### Structure

A typical MCP server includes:

```
my-mcp-server/
├── src/
│   ├── index.ts          # Main server implementation
│   └── data.ts           # Data and knowledge base
├── package.json          # Dependencies and scripts
├── tsconfig.json         # TypeScript configuration
├── README.md            # Documentation
└── LICENSE              # License file
```

### Basic Template

```typescript
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';

const server = new Server(
  {
    name: 'my-mcp-server',
    version: '1.0.0',
  },
  {
    capabilities: {
      tools: {},
      resources: {},
    },
  }
);

// List available tools
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: 'my_tool',
        description: 'What this tool does',
        inputSchema: {
          type: 'object',
          properties: {
            query: {
              type: 'string',
              description: 'Input parameter',
            },
          },
          required: ['query'],
        },
      },
    ],
  };
});

// Handle tool calls
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  if (name === 'my_tool') {
    // Implement tool logic
    return {
      content: [
        {
          type: 'text',
          text: 'Tool result',
        },
      ],
    };
  }

  throw new Error(`Unknown tool: ${name}`);
});

// Start server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('MCP Server running on stdio');
}

main();
```

### Best Practices

1. **Clear Tool Descriptions** - Make it easy for Claude to know when to use your tools
2. **Structured Data** - Organize knowledge in searchable, filterable structures
3. **Error Handling** - Gracefully handle errors and provide helpful messages
4. **Documentation** - Include comprehensive README and examples
5. **Testing** - Test all tools and edge cases
6. **Performance** - Optimize for quick responses

## Resources

### Official MCP Documentation
- [MCP Specification](https://modelcontextprotocol.io/)
- [MCP SDK Documentation](https://github.com/modelcontextprotocol/typescript-sdk)

### Example MCP Servers
- [Official Examples](https://github.com/modelcontextprotocol/servers)
- This directory's servers

## Contributing

To contribute a new MCP server:

1. Create a new directory under `mcp_servers/`
2. Follow the structure shown above
3. Include comprehensive documentation
4. Add setup instructions for both Claude Desktop and Claudia.ai
5. Test thoroughly
6. Submit a pull request

## License

Each MCP server may have its own license. See individual directories for details.

---

**Note:** MCP servers run locally on your machine and do not send data to external services unless explicitly designed to do so.
