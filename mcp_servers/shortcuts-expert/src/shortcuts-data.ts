/**
 * Comprehensive database of Apple Shortcuts actions, categories, and patterns
 */

export interface ShortcutAction {
  name: string;
  category: string;
  description: string;
  platforms: ('iOS' | 'iPadOS' | 'macOS')[];
  commonUses: string[];
  parameters?: {
    name: string;
    type: string;
    required: boolean;
    description: string;
  }[];
  tips?: string[];
  examples?: string[];
}

export interface ShortcutPattern {
  name: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  useCase: string;
  actions: string[];
  tips: string[];
}

export const SHORTCUT_CATEGORIES = [
  'Scripting',
  'Text',
  'Web',
  'Documents',
  'Calendar',
  'Reminders',
  'Contacts',
  'Photos & Video',
  'Music',
  'Location',
  'Sharing',
  'Media',
  'Files',
  'Productivity',
  'Automation',
  'System',
  'Apps'
] as const;

export const COMMON_ACTIONS: ShortcutAction[] = [
  {
    name: 'Get Contents of URL',
    category: 'Web',
    description: 'Retrieves the contents from a URL on the web',
    platforms: ['iOS', 'iPadOS', 'macOS'],
    commonUses: [
      'API requests',
      'Downloading web content',
      'Webhook integrations',
      'Fetching data from web services'
    ],
    parameters: [
      { name: 'URL', type: 'Text', required: true, description: 'The URL to fetch' },
      { name: 'Method', type: 'Select', required: false, description: 'HTTP method (GET, POST, PUT, DELETE, PATCH)' },
      { name: 'Headers', type: 'Dictionary', required: false, description: 'HTTP headers to include' },
      { name: 'Request Body', type: 'Text', required: false, description: 'Body for POST/PUT requests' }
    ],
    tips: [
      'Use for API integrations',
      'Can handle JSON responses with Get Dictionary Value',
      'Supports authentication via headers'
    ],
    examples: [
      'Fetch weather data from API',
      'Send data to webhook',
      'Check website status'
    ]
  },
  {
    name: 'If',
    category: 'Scripting',
    description: 'Tests if a condition is true, and if so, runs the actions inside',
    platforms: ['iOS', 'iPadOS', 'macOS'],
    commonUses: [
      'Conditional logic',
      'Branching workflows',
      'Error handling',
      'Dynamic behavior'
    ],
    parameters: [
      { name: 'Input', type: 'Variable', required: true, description: 'The value to test' },
      { name: 'Condition', type: 'Select', required: true, description: 'Comparison type (is, is not, contains, etc.)' },
      { name: 'Value', type: 'Any', required: true, description: 'Value to compare against' }
    ],
    tips: [
      'Can nest multiple If statements',
      'Use Otherwise for else conditions',
      'Supports text, number, and date comparisons'
    ]
  },
  {
    name: 'Repeat',
    category: 'Scripting',
    description: 'Repeats the contained actions a specified number of times',
    platforms: ['iOS', 'iPadOS', 'macOS'],
    commonUses: [
      'Processing lists of items',
      'Batch operations',
      'Iterating through data',
      'Automated repetitive tasks'
    ],
    parameters: [
      { name: 'Count', type: 'Number', required: true, description: 'Number of times to repeat' }
    ],
    tips: [
      'Use "Repeat with Each" for iterating over lists',
      'Access current iteration with Repeat Index',
      'Can break out early with conditional logic'
    ]
  },
  {
    name: 'Get Dictionary Value',
    category: 'Scripting',
    description: 'Gets the value for the specified key in a dictionary',
    platforms: ['iOS', 'iPadOS', 'macOS'],
    commonUses: [
      'Parsing JSON responses',
      'Extracting specific data',
      'Working with structured data',
      'API response handling'
    ],
    parameters: [
      { name: 'Dictionary', type: 'Dictionary', required: true, description: 'The dictionary to query' },
      { name: 'Key', type: 'Text', required: true, description: 'The key to retrieve' }
    ],
    tips: [
      'Essential for API integrations',
      'Can chain for nested values',
      'Returns nothing if key doesn\'t exist'
    ]
  },
  {
    name: 'Set Variable',
    category: 'Scripting',
    description: 'Sets the value of a variable to be used later',
    platforms: ['iOS', 'iPadOS', 'macOS'],
    commonUses: [
      'Storing intermediate results',
      'Passing data between actions',
      'Organizing complex workflows',
      'Reusing values'
    ],
    tips: [
      'Use meaningful variable names',
      'Variables can store any data type',
      'Access with Get Variable action'
    ]
  },
  {
    name: 'Run Shortcut',
    category: 'Scripting',
    description: 'Runs another shortcut',
    platforms: ['iOS', 'iPadOS', 'macOS'],
    commonUses: [
      'Modular shortcut design',
      'Reusing logic',
      'Building complex workflows',
      'Organizing shortcuts'
    ],
    parameters: [
      { name: 'Shortcut', type: 'Shortcut', required: true, description: 'The shortcut to run' },
      { name: 'Input', type: 'Any', required: false, description: 'Data to pass to the shortcut' }
    ],
    tips: [
      'Great for code reuse',
      'Can pass input and receive output',
      'Use for building shortcut libraries'
    ]
  },
  {
    name: 'Text',
    category: 'Text',
    description: 'Outputs text that can be used in other actions',
    platforms: ['iOS', 'iPadOS', 'macOS'],
    commonUses: [
      'Creating messages',
      'Building strings',
      'Templates',
      'Text manipulation'
    ],
    tips: [
      'Supports variables and magic variables',
      'Can include multi-line text',
      'Use for message templates'
    ]
  },
  {
    name: 'Show Notification',
    category: 'Scripting',
    description: 'Displays a notification',
    platforms: ['iOS', 'iPadOS', 'macOS'],
    commonUses: [
      'User feedback',
      'Completion alerts',
      'Status updates',
      'Reminders'
    ],
    parameters: [
      { name: 'Title', type: 'Text', required: false, description: 'Notification title' },
      { name: 'Body', type: 'Text', required: true, description: 'Notification message' },
      { name: 'Sound', type: 'Select', required: false, description: 'Notification sound' }
    ]
  },
  {
    name: 'Show Alert',
    category: 'Scripting',
    description: 'Displays an alert with a title and message',
    platforms: ['iOS', 'iPadOS', 'macOS'],
    commonUses: [
      'Error messages',
      'Confirmations',
      'Important notifications',
      'User prompts'
    ],
    parameters: [
      { name: 'Title', type: 'Text', required: false, description: 'Alert title' },
      { name: 'Message', type: 'Text', required: true, description: 'Alert message' },
      { name: 'Show Cancel Button', type: 'Boolean', required: false, description: 'Whether to show cancel' }
    ]
  },
  {
    name: 'Ask for Input',
    category: 'Scripting',
    description: 'Prompts the user to enter text',
    platforms: ['iOS', 'iPadOS', 'macOS'],
    commonUses: [
      'User input collection',
      'Dynamic shortcuts',
      'Custom queries',
      'Interactive workflows'
    ],
    parameters: [
      { name: 'Prompt', type: 'Text', required: true, description: 'The prompt to show' },
      { name: 'Default Answer', type: 'Text', required: false, description: 'Pre-filled text' },
      { name: 'Input Type', type: 'Select', required: false, description: 'Type of input (text, number, URL, etc.)' }
    ]
  },
  {
    name: 'Choose from Menu',
    category: 'Scripting',
    description: 'Presents a menu of options and runs different actions based on selection',
    platforms: ['iOS', 'iPadOS', 'macOS'],
    commonUses: [
      'Multi-option shortcuts',
      'User choice workflows',
      'Menu-driven automation',
      'Conditional branching'
    ],
    tips: [
      'Great for interactive shortcuts',
      'Can have unlimited menu items',
      'Each option can have different actions'
    ]
  },
  {
    name: 'Get File',
    category: 'Documents',
    description: 'Gets a file from a location',
    platforms: ['iOS', 'iPadOS', 'macOS'],
    commonUses: [
      'File access',
      'Reading documents',
      'File processing',
      'Data import'
    ],
    parameters: [
      { name: 'File Path', type: 'Text', required: false, description: 'Path to file' },
      { name: 'Show Document Picker', type: 'Boolean', required: false, description: 'Let user choose file' }
    ]
  },
  {
    name: 'Save File',
    category: 'Documents',
    description: 'Saves a file to a location',
    platforms: ['iOS', 'iPadOS', 'macOS'],
    commonUses: [
      'Saving processed data',
      'Creating files',
      'Exporting results',
      'File backup'
    ],
    parameters: [
      { name: 'File', type: 'File', required: true, description: 'The file to save' },
      { name: 'Destination', type: 'Location', required: false, description: 'Where to save' },
      { name: 'Overwrite', type: 'Boolean', required: false, description: 'Overwrite existing file' }
    ]
  },
  {
    name: 'Quick Look',
    category: 'Documents',
    description: 'Previews a file in a quick look window',
    platforms: ['iOS', 'iPadOS', 'macOS'],
    commonUses: [
      'Previewing results',
      'Displaying documents',
      'Showing images',
      'File inspection'
    ]
  },
  {
    name: 'Get Current Date',
    category: 'Calendar',
    description: 'Returns the current date and time',
    platforms: ['iOS', 'iPadOS', 'macOS'],
    commonUses: [
      'Timestamps',
      'Date calculations',
      'Time-based logic',
      'Scheduling'
    ]
  },
  {
    name: 'Format Date',
    category: 'Calendar',
    description: 'Formats a date into text',
    platforms: ['iOS', 'iPadOS', 'macOS'],
    commonUses: [
      'Custom date formatting',
      'Date display',
      'Timestamps in messages',
      'Date conversion'
    ],
    parameters: [
      { name: 'Date', type: 'Date', required: true, description: 'The date to format' },
      { name: 'Format', type: 'Select', required: false, description: 'Date format style' }
    ]
  },
  {
    name: 'Add to Calendar',
    category: 'Calendar',
    description: 'Adds an event to a calendar',
    platforms: ['iOS', 'iPadOS', 'macOS'],
    commonUses: [
      'Creating events',
      'Scheduling from other data',
      'Calendar automation',
      'Event reminders'
    ]
  },
  {
    name: 'Add New Reminder',
    category: 'Reminders',
    description: 'Adds a reminder to a list',
    platforms: ['iOS', 'iPadOS', 'macOS'],
    commonUses: [
      'Task creation',
      'To-do automation',
      'Quick task entry',
      'Reminder scheduling'
    ]
  },
  {
    name: 'Send Message',
    category: 'Sharing',
    description: 'Sends a message to a contact',
    platforms: ['iOS', 'iPadOS', 'macOS'],
    commonUses: [
      'Automated messages',
      'Notifications to contacts',
      'Quick messaging',
      'Status updates'
    ]
  },
  {
    name: 'Get Current Location',
    category: 'Location',
    description: 'Gets your current location',
    platforms: ['iOS', 'iPadOS', 'macOS'],
    commonUses: [
      'Location-based automation',
      'Logging locations',
      'Location sharing',
      'Context-aware shortcuts'
    ]
  },
  {
    name: 'Search Maps',
    category: 'Location',
    description: 'Searches for locations in Maps',
    platforms: ['iOS', 'iPadOS', 'macOS'],
    commonUses: [
      'Finding places',
      'Address lookup',
      'Navigation setup',
      'Location discovery'
    ]
  },
  {
    name: 'Run AppleScript',
    category: 'Scripting',
    description: 'Runs an AppleScript on macOS',
    platforms: ['macOS'],
    commonUses: [
      'Mac automation',
      'Application control',
      'System operations',
      'Advanced scripting'
    ]
  },
  {
    name: 'Run Shell Script',
    category: 'Scripting',
    description: 'Runs a shell script on macOS',
    platforms: ['macOS'],
    commonUses: [
      'Command line operations',
      'System administration',
      'File operations',
      'Developer tools'
    ]
  },
  {
    name: 'Open App',
    category: 'Apps',
    description: 'Opens a specified app',
    platforms: ['iOS', 'iPadOS', 'macOS'],
    commonUses: [
      'App launching',
      'Workflow switching',
      'Context switching',
      'Quick access'
    ]
  },
  {
    name: 'Open URLs',
    category: 'Web',
    description: 'Opens URLs in the appropriate app',
    platforms: ['iOS', 'iPadOS', 'macOS'],
    commonUses: [
      'Opening websites',
      'Deep linking',
      'URL schemes',
      'App navigation'
    ]
  },
  {
    name: 'Get Battery Level',
    category: 'System',
    description: 'Gets the current battery level',
    platforms: ['iOS', 'iPadOS', 'macOS'],
    commonUses: [
      'Battery monitoring',
      'Low battery alerts',
      'Power management',
      'Device status'
    ]
  },
  {
    name: 'Set Brightness',
    category: 'System',
    description: 'Sets the brightness level',
    platforms: ['iOS', 'iPadOS', 'macOS'],
    commonUses: [
      'Auto brightness',
      'Context-based brightness',
      'Power saving',
      'Display control'
    ]
  },
  {
    name: 'Set Volume',
    category: 'System',
    description: 'Sets the system volume',
    platforms: ['iOS', 'iPadOS', 'macOS'],
    commonUses: [
      'Volume automation',
      'Context-based audio',
      'Silent mode',
      'Audio control'
    ]
  },
  {
    name: 'Take Photo',
    category: 'Photos & Video',
    description: 'Takes a photo using the camera',
    platforms: ['iOS', 'iPadOS', 'macOS'],
    commonUses: [
      'Quick capture',
      'Automated photography',
      'Document scanning',
      'Image workflows'
    ]
  },
  {
    name: 'Select Photos',
    category: 'Photos & Video',
    description: 'Prompts to select photos from the library',
    platforms: ['iOS', 'iPadOS', 'macOS'],
    commonUses: [
      'Photo processing',
      'Batch operations',
      'Image selection',
      'Photo workflows'
    ]
  },
  {
    name: 'Make PDF',
    category: 'Documents',
    description: 'Converts input to a PDF',
    platforms: ['iOS', 'iPadOS', 'macOS'],
    commonUses: [
      'PDF creation',
      'Document conversion',
      'Archiving',
      'Sharing documents'
    ]
  },
  {
    name: 'Combine Images',
    category: 'Photos & Video',
    description: 'Combines multiple images into one',
    platforms: ['iOS', 'iPadOS', 'macOS'],
    commonUses: [
      'Image collages',
      'Side-by-side comparisons',
      'Image merging',
      'Visual reports'
    ]
  },
  {
    name: 'Overlay Image',
    category: 'Photos & Video',
    description: 'Overlays one image on top of another',
    platforms: ['iOS', 'iPadOS', 'macOS'],
    commonUses: [
      'Watermarking',
      'Image composition',
      'Branding images',
      'Custom graphics'
    ]
  },
  {
    name: 'Get Contents of Clipboard',
    category: 'Sharing',
    description: 'Gets the current clipboard contents',
    platforms: ['iOS', 'iPadOS', 'macOS'],
    commonUses: [
      'Clipboard processing',
      'Quick actions on copied text',
      'Data transformation',
      'Clipboard workflows'
    ]
  },
  {
    name: 'Copy to Clipboard',
    category: 'Sharing',
    description: 'Copies content to the clipboard',
    platforms: ['iOS', 'iPadOS', 'macOS'],
    commonUses: [
      'Output to clipboard',
      'Quick copying',
      'Data preparation',
      'Clipboard utilities'
    ]
  }
];

export const SHORTCUT_PATTERNS: ShortcutPattern[] = [
  {
    name: 'API Integration Pattern',
    description: 'Fetch data from an API, parse JSON response, and use the data',
    difficulty: 'intermediate',
    useCase: 'Integrating with web services and APIs',
    actions: [
      'Get Contents of URL',
      'Get Dictionary Value',
      'Set Variable',
      'If (for error handling)',
      'Show Result or Notification'
    ],
    tips: [
      'Always check for errors in API responses',
      'Use headers for authentication',
      'Parse JSON with Get Dictionary Value',
      'Store API keys securely (use Text action with manual input)',
      'Test with sample data first'
    ]
  },
  {
    name: 'Batch Processing Pattern',
    description: 'Process multiple items with the same operation',
    difficulty: 'intermediate',
    useCase: 'Applying operations to lists of files, photos, or data',
    actions: [
      'Select Items (files, photos, etc.)',
      'Repeat with Each',
      'Process Action',
      'Set Variable or Add to List',
      'Show Results'
    ],
    tips: [
      'Use "Repeat with Each" instead of counting',
      'Store results in a list variable',
      'Include progress notifications for long operations',
      'Handle errors gracefully within the loop'
    ]
  },
  {
    name: 'Menu-Driven Workflow',
    description: 'Present options to user and execute different workflows',
    difficulty: 'beginner',
    useCase: 'Creating multi-purpose shortcuts with user choice',
    actions: [
      'Choose from Menu',
      'Different actions for each menu item',
      'Show Result'
    ],
    tips: [
      'Use clear, descriptive menu item names',
      'Group related functionality',
      'Can nest menus for sub-options',
      'Consider using icons for visual appeal'
    ]
  },
  {
    name: 'Modular Shortcut Design',
    description: 'Build reusable shortcut components',
    difficulty: 'advanced',
    useCase: 'Creating maintainable, reusable shortcut libraries',
    actions: [
      'Receive Input',
      'Process Logic',
      'Return Output',
      'Use "Run Shortcut" to call from other shortcuts'
    ],
    tips: [
      'Create single-purpose shortcuts',
      'Document input/output expectations',
      'Use consistent naming conventions',
      'Build a library of utility shortcuts',
      'Consider error handling and edge cases'
    ]
  },
  {
    name: 'Context-Aware Automation',
    description: 'Execute different actions based on context (time, location, etc.)',
    difficulty: 'intermediate',
    useCase: 'Location-based or time-based automation',
    actions: [
      'Get Current Location / Current Date',
      'If statements for conditions',
      'Context-specific actions',
      'Notification or result'
    ],
    tips: [
      'Use time/location for triggers',
      'Combine multiple context factors',
      'Set up automation triggers',
      'Consider battery impact of location services'
    ]
  },
  {
    name: 'Data Transformation Pipeline',
    description: 'Transform data through multiple steps',
    difficulty: 'advanced',
    useCase: 'Complex data processing and conversion',
    actions: [
      'Get Input',
      'Transform Step 1',
      'Set Variable',
      'Transform Step 2',
      'Set Variable',
      'Output Result'
    ],
    tips: [
      'Use variables to track intermediate steps',
      'Test each transformation separately',
      'Add validation checks between steps',
      'Document the transformation flow'
    ]
  },
  {
    name: 'Error Handling Pattern',
    description: 'Robust error checking and user feedback',
    difficulty: 'intermediate',
    useCase: 'Making shortcuts reliable and user-friendly',
    actions: [
      'Main Action',
      'If (check for errors)',
      'Show Alert (error message)',
      'Otherwise (success path)',
      'Continue with workflow'
    ],
    tips: [
      'Check for empty results',
      'Validate API responses',
      'Provide helpful error messages',
      'Offer fallback options',
      'Log errors for debugging'
    ]
  },
  {
    name: 'Quick Capture to Service',
    description: 'Capture input and send to external service',
    difficulty: 'beginner',
    useCase: 'Quick logging to apps, services, or files',
    actions: [
      'Ask for Input or Get Clipboard',
      'Format Data (optional)',
      'Send to Service (API, File, App)',
      'Show Confirmation'
    ],
    tips: [
      'Make input quick and easy',
      'Pre-fill common values',
      'Use templates for formatting',
      'Provide immediate feedback'
    ]
  },
  {
    name: 'File Processing Workflow',
    description: 'Read, process, and save files',
    difficulty: 'intermediate',
    useCase: 'Automated file transformations',
    actions: [
      'Get File',
      'Extract/Process Contents',
      'Transform Data',
      'Save File or Share',
      'Show Completion'
    ],
    tips: [
      'Handle different file types appropriately',
      'Preserve original files when possible',
      'Use descriptive output filenames',
      'Consider file size and processing time'
    ]
  },
  {
    name: 'Multi-Service Integration',
    description: 'Connect and coordinate multiple services',
    difficulty: 'advanced',
    useCase: 'Complex workflows involving multiple APIs or apps',
    actions: [
      'Get data from Service 1',
      'Process/Transform',
      'Send to Service 2',
      'Get response',
      'Update Service 3',
      'Show Summary'
    ],
    tips: [
      'Handle authentication for each service',
      'Add retry logic for network issues',
      'Log each step for debugging',
      'Consider rate limits',
      'Provide detailed success/failure feedback'
    ]
  }
];

export const BEST_PRACTICES = [
  {
    category: 'Design',
    practices: [
      'Start simple and add complexity gradually',
      'Use descriptive names for shortcuts and variables',
      'Add comments to complex sections',
      'Consider the user experience and minimize required interactions',
      'Test shortcuts thoroughly before sharing'
    ]
  },
  {
    category: 'Error Handling',
    practices: [
      'Always validate API responses',
      'Check for empty or invalid input',
      'Provide clear error messages to users',
      'Include fallback options when operations fail',
      'Test edge cases and error scenarios'
    ]
  },
  {
    category: 'Performance',
    practices: [
      'Minimize the number of actions when possible',
      'Use variables to avoid repeating the same action',
      'Consider battery impact of location services',
      'Show progress for long-running operations',
      'Avoid unnecessary API calls'
    ]
  },
  {
    category: 'Security',
    practices: [
      'Never hardcode sensitive credentials',
      'Use secure storage for API keys when possible',
      'Validate URLs before opening',
      'Be cautious with shell scripts and AppleScripts',
      'Review permissions requested by shortcuts'
    ]
  },
  {
    category: 'Maintainability',
    practices: [
      'Break complex shortcuts into modular components',
      'Use "Run Shortcut" for reusable logic',
      'Document input/output requirements',
      'Keep shortcuts focused on single purposes',
      'Version control complex shortcuts (export as files)'
    ]
  },
  {
    category: 'User Experience',
    practices: [
      'Provide immediate feedback for actions',
      'Use notifications for background operations',
      'Make interactive shortcuts intuitive',
      'Offer sensible defaults for inputs',
      'Create meaningful success/completion messages'
    ]
  }
];

export const COMMON_USE_CASES = [
  {
    name: 'Morning Routine',
    description: 'Automate morning tasks like weather, calendar, news',
    difficulty: 'beginner',
    suggestedActions: ['Get Current Weather', 'Get Calendar Events', 'Get Contents of URL', 'Show Notification']
  },
  {
    name: 'Quick Note Taking',
    description: 'Capture thoughts quickly to various destinations',
    difficulty: 'beginner',
    suggestedActions: ['Ask for Input', 'Add New Reminder', 'Append to File', 'Format Date']
  },
  {
    name: 'Image Processing',
    description: 'Batch resize, convert, or watermark images',
    difficulty: 'intermediate',
    suggestedActions: ['Select Photos', 'Repeat with Each', 'Resize Image', 'Convert Image', 'Save File']
  },
  {
    name: 'Time Tracking',
    description: 'Log work time to spreadsheet or service',
    difficulty: 'intermediate',
    suggestedActions: ['Get Current Date', 'Ask for Input', 'Format Date', 'Append to File', 'Get Contents of URL']
  },
  {
    name: 'Social Media Posting',
    description: 'Format and share content across platforms',
    difficulty: 'intermediate',
    suggestedActions: ['Get Clipboard', 'Text', 'Share', 'Open URLs']
  },
  {
    name: 'Smart Home Control',
    description: 'Control HomeKit devices based on conditions',
    difficulty: 'intermediate',
    suggestedActions: ['Get Current Location', 'If', 'Set Scene', 'Control Lights', 'Show Result']
  },
  {
    name: 'File Organization',
    description: 'Automatically organize files by date, type, or content',
    difficulty: 'advanced',
    suggestedActions: ['Get File', 'Get Details of Files', 'If', 'Move File', 'Rename File']
  },
  {
    name: 'Expense Tracking',
    description: 'Log expenses to spreadsheet or service',
    difficulty: 'intermediate',
    suggestedActions: ['Ask for Input', 'Get Current Date', 'Format Date', 'Get Contents of URL', 'Show Notification']
  },
  {
    name: 'Meeting Preparation',
    description: 'Gather materials and set up for meetings',
    difficulty: 'intermediate',
    suggestedActions: ['Get Upcoming Calendar Events', 'Get File', 'Open URLs', 'Set Focus', 'Show Notification']
  },
  {
    name: 'Content Summarization',
    description: 'Extract and summarize content from web pages or documents',
    difficulty: 'advanced',
    suggestedActions: ['Get Contents of URL', 'Get Text from Input', 'Split Text', 'Combine Text', 'Share']
  }
];

export const PLATFORM_SPECIFIC_FEATURES = {
  macOS: [
    'Run AppleScript - Automate Mac applications',
    'Run Shell Script - Execute terminal commands',
    'More powerful file system access',
    'Keyboard Maestro integration',
    'Better clipboard history access',
    'Window management capabilities'
  ],
  iOS_iPadOS: [
    'NFC automation triggers',
    'Back Tap triggers (iOS)',
    'Widget support',
    'Focus Mode integration',
    'Personal Automation triggers',
    'App shortcuts integration'
  ],
  all: [
    'Siri integration',
    'Share Sheet actions',
    'Home Screen widgets',
    'Apple Watch support',
    'iCloud sync',
    'Automation triggers'
  ]
};
