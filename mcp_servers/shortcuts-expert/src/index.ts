#!/usr/bin/env node

/**
 * Shortcuts Expert MCP Server
 *
 * Provides expert guidance and tools for building Apple Shortcuts
 * across iOS, iPadOS, and macOS platforms.
 */

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  ListResourcesRequestSchema,
  ReadResourceRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';

import {
  COMMON_ACTIONS,
  SHORTCUT_PATTERNS,
  BEST_PRACTICES,
  COMMON_USE_CASES,
  PLATFORM_SPECIFIC_FEATURES,
  SHORTCUT_CATEGORIES,
  type ShortcutAction,
  type ShortcutPattern,
} from './shortcuts-data.js';

// Server setup
const server = new Server(
  {
    name: 'shortcuts-expert',
    version: '1.0.0',
  },
  {
    capabilities: {
      tools: {},
      resources: {},
    },
  }
);

/**
 * List all available tools
 */
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: 'search_actions',
        description: 'Search for Shortcuts actions by name, category, or use case. Returns detailed information about matching actions including parameters, tips, and examples.',
        inputSchema: {
          type: 'object',
          properties: {
            query: {
              type: 'string',
              description: 'Search term (action name, category, or use case)',
            },
            category: {
              type: 'string',
              description: 'Filter by category (Scripting, Web, Text, Documents, Calendar, etc.)',
              enum: [...SHORTCUT_CATEGORIES],
            },
            platform: {
              type: 'string',
              description: 'Filter by platform',
              enum: ['iOS', 'iPadOS', 'macOS', 'all'],
            },
          },
          required: ['query'],
        },
      },
      {
        name: 'get_action_details',
        description: 'Get comprehensive details about a specific Shortcuts action including all parameters, usage tips, and examples.',
        inputSchema: {
          type: 'object',
          properties: {
            action_name: {
              type: 'string',
              description: 'Exact or partial name of the action',
            },
          },
          required: ['action_name'],
        },
      },
      {
        name: 'find_patterns',
        description: 'Find shortcut design patterns and workflows for specific use cases. Returns proven patterns with action sequences and implementation tips.',
        inputSchema: {
          type: 'object',
          properties: {
            use_case: {
              type: 'string',
              description: 'Describe what you want to accomplish',
            },
            difficulty: {
              type: 'string',
              description: 'Desired difficulty level',
              enum: ['beginner', 'intermediate', 'advanced', 'any'],
            },
          },
          required: ['use_case'],
        },
      },
      {
        name: 'get_best_practices',
        description: 'Get best practices and guidelines for building shortcuts. Covers design, error handling, performance, security, maintainability, and UX.',
        inputSchema: {
          type: 'object',
          properties: {
            category: {
              type: 'string',
              description: 'Specific category of best practices',
              enum: ['Design', 'Error Handling', 'Performance', 'Security', 'Maintainability', 'User Experience', 'all'],
            },
          },
        },
      },
      {
        name: 'suggest_shortcut',
        description: 'Get suggestions for building a shortcut for a specific use case. Returns recommended actions, patterns, and implementation guidance.',
        inputSchema: {
          type: 'object',
          properties: {
            description: {
              type: 'string',
              description: 'Describe what the shortcut should do',
            },
            platform: {
              type: 'string',
              description: 'Target platform(s)',
              enum: ['iOS', 'iPadOS', 'macOS', 'all'],
            },
          },
          required: ['description'],
        },
      },
      {
        name: 'get_platform_features',
        description: 'Get platform-specific features and capabilities for iOS, iPadOS, or macOS.',
        inputSchema: {
          type: 'object',
          properties: {
            platform: {
              type: 'string',
              description: 'Platform to get features for',
              enum: ['macOS', 'iOS', 'iPadOS', 'all'],
            },
          },
          required: ['platform'],
        },
      },
      {
        name: 'validate_shortcut_design',
        description: 'Validate a shortcut design and get suggestions for improvements, error handling, and optimization.',
        inputSchema: {
          type: 'object',
          properties: {
            actions: {
              type: 'array',
              description: 'List of actions in the shortcut',
              items: {
                type: 'string',
              },
            },
            description: {
              type: 'string',
              description: 'What the shortcut is supposed to do',
            },
          },
          required: ['actions', 'description'],
        },
      },
    ],
  };
});

/**
 * List available resources
 */
server.setRequestHandler(ListResourcesRequestSchema, async () => {
  return {
    resources: [
      {
        uri: 'shortcuts://actions/all',
        mimeType: 'application/json',
        name: 'All Shortcuts Actions',
        description: 'Complete database of common Shortcuts actions',
      },
      {
        uri: 'shortcuts://patterns/all',
        mimeType: 'application/json',
        name: 'Shortcut Design Patterns',
        description: 'Proven patterns and workflows for building shortcuts',
      },
      {
        uri: 'shortcuts://best-practices',
        mimeType: 'application/json',
        name: 'Best Practices Guide',
        description: 'Comprehensive best practices for shortcut development',
      },
      {
        uri: 'shortcuts://use-cases',
        mimeType: 'application/json',
        name: 'Common Use Cases',
        description: 'Popular use cases and suggested implementations',
      },
      {
        uri: 'shortcuts://categories',
        mimeType: 'application/json',
        name: 'Action Categories',
        description: 'List of all action categories',
      },
    ],
  };
});

/**
 * Read resources
 */
server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
  const uri = request.params.uri;

  if (uri === 'shortcuts://actions/all') {
    return {
      contents: [
        {
          uri,
          mimeType: 'application/json',
          text: JSON.stringify(COMMON_ACTIONS, null, 2),
        },
      ],
    };
  }

  if (uri === 'shortcuts://patterns/all') {
    return {
      contents: [
        {
          uri,
          mimeType: 'application/json',
          text: JSON.stringify(SHORTCUT_PATTERNS, null, 2),
        },
      ],
    };
  }

  if (uri === 'shortcuts://best-practices') {
    return {
      contents: [
        {
          uri,
          mimeType: 'application/json',
          text: JSON.stringify(BEST_PRACTICES, null, 2),
        },
      ],
    };
  }

  if (uri === 'shortcuts://use-cases') {
    return {
      contents: [
        {
          uri,
          mimeType: 'application/json',
          text: JSON.stringify(COMMON_USE_CASES, null, 2),
        },
      ],
    };
  }

  if (uri === 'shortcuts://categories') {
    return {
      contents: [
        {
          uri,
          mimeType: 'application/json',
          text: JSON.stringify(SHORTCUT_CATEGORIES, null, 2),
        },
      ],
    };
  }

  throw new Error(`Unknown resource: ${uri}`);
});

/**
 * Handle tool calls
 */
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    if (name === 'search_actions') {
      const { query, category, platform } = args as {
        query: string;
        category?: string;
        platform?: string;
      };

      let results = COMMON_ACTIONS;

      // Filter by category
      if (category) {
        results = results.filter((action) => action.category === category);
      }

      // Filter by platform
      if (platform && platform !== 'all') {
        results = results.filter((action) =>
          action.platforms.includes(platform as any)
        );
      }

      // Search by query
      const searchLower = query.toLowerCase();
      results = results.filter(
        (action) =>
          action.name.toLowerCase().includes(searchLower) ||
          action.description.toLowerCase().includes(searchLower) ||
          action.category.toLowerCase().includes(searchLower) ||
          action.commonUses.some((use) => use.toLowerCase().includes(searchLower))
      );

      if (results.length === 0) {
        return {
          content: [
            {
              type: 'text',
              text: `No actions found matching "${query}". Try:\n- Different search terms\n- Browsing by category\n- Checking platform compatibility`,
            },
          ],
        };
      }

      const formatted = results
        .map((action) => {
          let text = `## ${action.name}\n`;
          text += `**Category:** ${action.category}\n`;
          text += `**Platforms:** ${action.platforms.join(', ')}\n`;
          text += `**Description:** ${action.description}\n\n`;
          text += `**Common Uses:**\n${action.commonUses.map((use) => `- ${use}`).join('\n')}\n`;

          if (action.parameters && action.parameters.length > 0) {
            text += `\n**Parameters:**\n`;
            action.parameters.forEach((param) => {
              text += `- **${param.name}** (${param.type})${param.required ? ' *required*' : ''}: ${param.description}\n`;
            });
          }

          if (action.tips && action.tips.length > 0) {
            text += `\n**Tips:**\n${action.tips.map((tip) => `- ${tip}`).join('\n')}\n`;
          }

          if (action.examples && action.examples.length > 0) {
            text += `\n**Examples:**\n${action.examples.map((ex) => `- ${ex}`).join('\n')}\n`;
          }

          return text;
        })
        .join('\n---\n\n');

      return {
        content: [
          {
            type: 'text',
            text: `Found ${results.length} action(s):\n\n${formatted}`,
          },
        ],
      };
    }

    if (name === 'get_action_details') {
      const { action_name } = args as { action_name: string };

      const searchLower = action_name.toLowerCase();
      const action = COMMON_ACTIONS.find((a) =>
        a.name.toLowerCase().includes(searchLower)
      );

      if (!action) {
        return {
          content: [
            {
              type: 'text',
              text: `Action "${action_name}" not found. Use search_actions to find available actions.`,
            },
          ],
        };
      }

      let text = `# ${action.name}\n\n`;
      text += `**Category:** ${action.category}\n`;
      text += `**Platforms:** ${action.platforms.join(', ')}\n\n`;
      text += `## Description\n${action.description}\n\n`;
      text += `## Common Uses\n${action.commonUses.map((use) => `- ${use}`).join('\n')}\n\n`;

      if (action.parameters && action.parameters.length > 0) {
        text += `## Parameters\n`;
        action.parameters.forEach((param) => {
          text += `### ${param.name}\n`;
          text += `- **Type:** ${param.type}\n`;
          text += `- **Required:** ${param.required ? 'Yes' : 'No'}\n`;
          text += `- **Description:** ${param.description}\n\n`;
        });
      }

      if (action.tips && action.tips.length > 0) {
        text += `## Tips & Best Practices\n${action.tips.map((tip) => `- ${tip}`).join('\n')}\n\n`;
      }

      if (action.examples && action.examples.length > 0) {
        text += `## Example Use Cases\n${action.examples.map((ex) => `- ${ex}`).join('\n')}\n`;
      }

      return {
        content: [{ type: 'text', text }],
      };
    }

    if (name === 'find_patterns') {
      const { use_case, difficulty } = args as {
        use_case: string;
        difficulty?: string;
      };

      let results = SHORTCUT_PATTERNS;

      // Filter by difficulty
      if (difficulty && difficulty !== 'any') {
        results = results.filter((pattern) => pattern.difficulty === difficulty);
      }

      // Search by use case
      const searchLower = use_case.toLowerCase();
      results = results.filter(
        (pattern) =>
          pattern.name.toLowerCase().includes(searchLower) ||
          pattern.description.toLowerCase().includes(searchLower) ||
          pattern.useCase.toLowerCase().includes(searchLower)
      );

      if (results.length === 0) {
        return {
          content: [
            {
              type: 'text',
              text: `No patterns found for "${use_case}". Try using the suggest_shortcut tool for custom guidance.`,
            },
          ],
        };
      }

      const formatted = results
        .map((pattern) => {
          let text = `## ${pattern.name}\n`;
          text += `**Difficulty:** ${pattern.difficulty}\n`;
          text += `**Use Case:** ${pattern.useCase}\n\n`;
          text += `**Description:** ${pattern.description}\n\n`;
          text += `**Actions Sequence:**\n${pattern.actions.map((action, i) => `${i + 1}. ${action}`).join('\n')}\n\n`;
          text += `**Implementation Tips:**\n${pattern.tips.map((tip) => `- ${tip}`).join('\n')}\n`;
          return text;
        })
        .join('\n---\n\n');

      return {
        content: [
          {
            type: 'text',
            text: `Found ${results.length} pattern(s):\n\n${formatted}`,
          },
        ],
      };
    }

    if (name === 'get_best_practices') {
      const { category } = args as { category?: string };

      let results = BEST_PRACTICES;

      if (category && category !== 'all') {
        results = results.filter((bp) => bp.category === category);
      }

      const formatted = results
        .map((bp) => {
          let text = `## ${bp.category}\n\n`;
          text += bp.practices.map((practice) => `- ${practice}`).join('\n');
          return text;
        })
        .join('\n\n');

      return {
        content: [
          {
            type: 'text',
            text: `# Shortcuts Best Practices\n\n${formatted}`,
          },
        ],
      };
    }

    if (name === 'suggest_shortcut') {
      const { description, platform } = args as {
        description: string;
        platform?: string;
      };

      // Find relevant use cases
      const searchLower = description.toLowerCase();
      const relevantUseCases = COMMON_USE_CASES.filter(
        (uc) =>
          uc.name.toLowerCase().includes(searchLower) ||
          uc.description.toLowerCase().includes(searchLower)
      );

      // Find relevant patterns
      const relevantPatterns = SHORTCUT_PATTERNS.filter(
        (pattern) =>
          pattern.name.toLowerCase().includes(searchLower) ||
          pattern.description.toLowerCase().includes(searchLower) ||
          pattern.useCase.toLowerCase().includes(searchLower)
      );

      // Find relevant actions
      const relevantActions = COMMON_ACTIONS.filter((action) => {
        const matchesSearch =
          action.name.toLowerCase().includes(searchLower) ||
          action.commonUses.some((use) => use.toLowerCase().includes(searchLower));

        const matchesPlatform =
          !platform ||
          platform === 'all' ||
          action.platforms.includes(platform as any);

        return matchesSearch && matchesPlatform;
      });

      let text = `# Shortcut Suggestion: ${description}\n\n`;

      if (platform && platform !== 'all') {
        text += `**Target Platform:** ${platform}\n\n`;
      }

      if (relevantUseCases.length > 0) {
        text += `## Similar Use Cases\n\n`;
        relevantUseCases.forEach((uc) => {
          text += `### ${uc.name}\n`;
          text += `${uc.description}\n`;
          text += `**Difficulty:** ${uc.difficulty}\n`;
          text += `**Suggested Actions:** ${uc.suggestedActions.join(', ')}\n\n`;
        });
      }

      if (relevantPatterns.length > 0) {
        text += `## Recommended Patterns\n\n`;
        relevantPatterns.slice(0, 3).forEach((pattern) => {
          text += `### ${pattern.name}\n`;
          text += `${pattern.description}\n`;
          text += `**Actions:** ${pattern.actions.join(' → ')}\n\n`;
        });
      }

      if (relevantActions.length > 0) {
        text += `## Key Actions to Consider\n\n`;
        relevantActions.slice(0, 10).forEach((action) => {
          text += `### ${action.name}\n`;
          text += `${action.description}\n`;
          text += `*Category: ${action.category}*\n\n`;
        });
      }

      if (
        relevantUseCases.length === 0 &&
        relevantPatterns.length === 0 &&
        relevantActions.length === 0
      ) {
        text += `I don't have specific pre-built suggestions for this use case, but I can help you design it!\n\n`;
        text += `## General Approach\n\n`;
        text += `1. Break down your goal into specific steps\n`;
        text += `2. Identify the data sources you need\n`;
        text += `3. Determine what transformations are required\n`;
        text += `4. Plan the output or action\n`;
        text += `5. Add error handling and user feedback\n\n`;
        text += `Use the search_actions tool to find specific actions, or describe your workflow in more detail for personalized guidance.\n`;
      }

      return {
        content: [{ type: 'text', text }],
      };
    }

    if (name === 'get_platform_features') {
      const { platform } = args as { platform: string };

      let text = `# Platform-Specific Features\n\n`;

      if (platform === 'macOS') {
        text += `## macOS Exclusive Features\n\n`;
        text += PLATFORM_SPECIFIC_FEATURES.macOS.map((f) => `- ${f}`).join('\n');
      } else if (platform === 'iOS' || platform === 'iPadOS') {
        text += `## iOS/iPadOS Features\n\n`;
        text += PLATFORM_SPECIFIC_FEATURES.iOS_iPadOS.map((f) => `- ${f}`).join('\n');
      } else {
        text += `## All Platforms\n\n`;
        text += PLATFORM_SPECIFIC_FEATURES.all.map((f) => `- ${f}`).join('\n');
        text += `\n\n## macOS Exclusive\n\n`;
        text += PLATFORM_SPECIFIC_FEATURES.macOS.map((f) => `- ${f}`).join('\n');
        text += `\n\n## iOS/iPadOS Exclusive\n\n`;
        text += PLATFORM_SPECIFIC_FEATURES.iOS_iPadOS.map((f) => `- ${f}`).join('\n');
      }

      return {
        content: [{ type: 'text', text }],
      };
    }

    if (name === 'validate_shortcut_design') {
      const { actions, description } = args as {
        actions: string[];
        description: string;
      };

      let text = `# Shortcut Design Validation\n\n`;
      text += `**Goal:** ${description}\n`;
      text += `**Actions (${actions.length}):** ${actions.join(' → ')}\n\n`;

      const suggestions: string[] = [];
      const warnings: string[] = [];
      const strengths: string[] = [];

      // Check for error handling
      if (!actions.some((a) => a.toLowerCase().includes('if'))) {
        suggestions.push(
          'Consider adding error handling with If statements to check for failures'
        );
      } else {
        strengths.push('Includes conditional logic for error handling');
      }

      // Check for user feedback
      const hasFeedback = actions.some((a) =>
        ['notification', 'alert', 'result'].some((term) =>
          a.toLowerCase().includes(term)
        )
      );
      if (!hasFeedback) {
        suggestions.push(
          'Add user feedback (Show Notification, Show Alert, or Show Result) to confirm completion'
        );
      } else {
        strengths.push('Provides user feedback');
      }

      // Check for variables
      if (actions.some((a) => a.toLowerCase().includes('variable'))) {
        strengths.push('Uses variables for intermediate data storage');
      }

      // Check for API calls
      if (actions.some((a) => a.toLowerCase().includes('url'))) {
        suggestions.push(
          'For API calls, ensure you validate responses with Get Dictionary Value and If statements'
        );
        suggestions.push('Consider adding retry logic for network failures');
      }

      // Check for loops
      if (actions.some((a) => a.toLowerCase().includes('repeat'))) {
        suggestions.push(
          'For loops, consider adding progress notifications for long operations'
        );
        strengths.push('Uses loops for batch processing');
      }

      // Check for file operations
      if (
        actions.some((a) =>
          ['file', 'save', 'document'].some((term) => a.toLowerCase().includes(term))
        )
      ) {
        suggestions.push(
          'For file operations, confirm paths exist and handle permission errors'
        );
      }

      // Check complexity
      if (actions.length > 15) {
        suggestions.push(
          'This shortcut is complex. Consider breaking it into smaller, reusable shortcuts using Run Shortcut'
        );
      }

      if (actions.length < 3) {
        strengths.push('Simple and focused design');
      }

      // Output results
      if (strengths.length > 0) {
        text += `## ✅ Strengths\n\n`;
        text += strengths.map((s) => `- ${s}`).join('\n');
        text += '\n\n';
      }

      if (suggestions.length > 0) {
        text += `## 💡 Suggestions\n\n`;
        text += suggestions.map((s) => `- ${s}`).join('\n');
        text += '\n\n';
      }

      if (warnings.length > 0) {
        text += `## ⚠️ Warnings\n\n`;
        text += warnings.map((w) => `- ${w}`).join('\n');
        text += '\n\n';
      }

      text += `## Best Practice Checklist\n\n`;
      text += `- [ ] Error handling for all operations that can fail\n`;
      text += `- [ ] User feedback on completion\n`;
      text += `- [ ] Input validation\n`;
      text += `- [ ] Clear variable names\n`;
      text += `- [ ] Comments for complex logic\n`;
      text += `- [ ] Testing with edge cases\n`;
      text += `- [ ] Performance optimization for loops\n`;
      text += `- [ ] Security review (no hardcoded credentials)\n`;

      return {
        content: [{ type: 'text', text }],
      };
    }

    throw new Error(`Unknown tool: ${name}`);
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    return {
      content: [
        {
          type: 'text',
          text: `Error: ${errorMessage}`,
        },
      ],
      isError: true,
    };
  }
});

/**
 * Start the server
 */
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('Shortcuts Expert MCP Server running on stdio');
}

main().catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});
