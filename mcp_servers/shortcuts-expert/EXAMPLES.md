# Shortcuts Expert MCP - Usage Examples

This guide demonstrates practical examples of using the Shortcuts Expert MCP server with Claude to build powerful Apple Shortcuts.

## Table of Contents

1. [Beginner Examples](#beginner-examples)
2. [Intermediate Examples](#intermediate-examples)
3. [Advanced Examples](#advanced-examples)
4. [Real-World Workflows](#real-world-workflows)
5. [Tips & Tricks](#tips--tricks)

## Beginner Examples

### Example 1: Creating Your First Shortcut

**User:** "I'm new to Shortcuts. How do I create a simple reminder shortcut?"

**Claude's Approach:**
1. Uses `search_actions` to find "reminder"
2. Uses `get_best_practices` for beginner tips
3. Provides step-by-step guidance

**Conversation:**

```
User: I'm new to Shortcuts. How do I create a simple reminder shortcut?

Claude: I'll help you create a simple reminder shortcut! Let me search for the relevant actions.

[Uses search_actions with query: "reminder"]

Great! Here's how to create a basic reminder shortcut:

**Actions You'll Need:**
1. Add New Reminder
   - This adds a reminder to your chosen list
   - You can set the title, notes, and due date

**Step-by-Step:**

1. Open the Shortcuts app
2. Tap the "+" button to create a new shortcut
3. Search for "Add New Reminder"
4. Configure the parameters:
   - Reminder: Tap to enter your reminder text
   - List: Choose which reminder list to use
   - You can also add notes and a due date

**Make It Better:**
- Add "Ask for Input" before the reminder action so you can enter different text each time
- Add "Show Notification" at the end to confirm the reminder was created
- Give your shortcut a meaningful name like "Quick Reminder"

Would you like me to help you add these improvements?
```

### Example 2: Understanding Shortcut Categories

**User:** "What types of actions are available in Shortcuts?"

**Claude's Approach:**
1. Uses the `shortcuts://categories` resource
2. Provides examples from each category

**Conversation:**

```
User: What types of actions are available in Shortcuts?

Claude: Shortcuts are organized into several categories. Here are the main ones:

**Core Categories:**

1. **Scripting** - Logic and control flow
   - If/Else conditions
   - Repeat loops
   - Variables
   - Run other shortcuts

2. **Web** - Internet and API interactions
   - Get Contents of URL (for API calls)
   - Open URLs
   - Show Web Page

3. **Text** - Text manipulation
   - Create text
   - Replace text
   - Split text
   - Match text with regex

4. **Documents** - File operations
   - Get File
   - Save File
   - Make PDF
   - Quick Look

5. **Calendar & Reminders** - Time management
   - Add Calendar Event
   - Add Reminder
   - Get Current Date
   - Format Date

6. **Photos & Video** - Media handling
   - Select Photos
   - Take Photo
   - Combine Images
   - Convert Image

7. **Location** - GPS and maps
   - Get Current Location
   - Search Maps
   - Get Directions

8. **Sharing** - Communication
   - Send Message
   - Share
   - Copy to Clipboard

9. **System** - Device controls
   - Set Brightness
   - Set Volume
   - Get Battery Level

10. **Apps** - App integration
    - Open App
    - App-specific actions (varies by installed apps)

Each category contains multiple actions. What would you like to explore?
```

## Intermediate Examples

### Example 3: Building an API Integration

**User:** "I want to build a shortcut that fetches the current Bitcoin price from an API and displays it"

**Claude's Approach:**
1. Uses `find_patterns` for "API integration"
2. Uses `search_actions` for URL and JSON handling
3. Uses `validate_shortcut_design` to review the plan

**Conversation:**

```
User: I want to build a shortcut that fetches the current Bitcoin price from an API and displays it

Claude: Perfect! This is a classic API integration use case. Let me help you build this.

[Uses find_patterns with use_case: "API integration"]

I found the API Integration Pattern that's perfect for this. Here's your complete shortcut:

**Actions Needed:**

1. **Text**
   - Enter: `https://api.coindesk.com/v1/bpi/currentprice/BTC.json`
   - This is the free CoinDesk API for Bitcoin prices

2. **Get Contents of URL**
   - URL: Use the text from step 1
   - Method: GET
   - This fetches the data

3. **Get Dictionary Value**
   - Dictionary: Use the result from step 2
   - Key: `bpi`
   - This extracts the price data section

4. **Get Dictionary Value**
   - Dictionary: Use the result from step 3
   - Key: `USD`
   - This gets the USD price data

5. **Get Dictionary Value**
   - Dictionary: Use the result from step 4
   - Key: `rate`
   - This extracts the actual price

6. **Text**
   - Enter: `Current Bitcoin Price: $[Previous Result]`
   - This formats the message

7. **Show Notification**
   - Body: Use the text from step 6
   - This displays the price to you

**Error Handling (Recommended):**

Add after step 2:
- **If** - Check if "Get Contents of URL" succeeded
  - If failed: Show Alert with "Could not fetch price"
  - Otherwise: Continue with steps 3-7

**Testing:**
1. Run the shortcut manually first
2. Verify the price displays correctly
3. Test with airplane mode to see error handling

Would you like me to help you add features like:
- Comparing to yesterday's price
- Converting to other currencies
- Saving price history
```

### Example 4: Batch Photo Processing

**User:** "How do I resize multiple photos at once and save them to a new folder?"

**Claude's Approach:**
1. Uses `find_patterns` for "batch processing"
2. Uses `search_actions` for photo operations
3. Provides complete implementation

**Conversation:**

```
User: How do I resize multiple photos at once and save them to a new folder?

Claude: Great question! This is a batch processing workflow. Let me show you how.

[Uses find_patterns with use_case: "batch processing"]
[Uses search_actions with query: "photo resize"]

Here's your complete batch photo resizing shortcut:

**Actions:**

1. **Select Photos**
   - This lets you choose multiple photos
   - You can select from your library

2. **Repeat with Each**
   - This processes each photo individually
   - Put all the following actions inside this repeat block:

3. **Resize Image** (inside the repeat)
   - Image: Repeat Item
   - Width: 1920 (or your preferred size)
   - This maintains aspect ratio automatically

4. **Set Variable** (inside the repeat)
   - Variable Name: "ResizedImage"
   - Value: Resized Image from step 3

5. **Save File** (inside the repeat)
   - File: ResizedImage variable
   - Destination Path: Choose your folder (e.g., "iCloud Drive/Resized Photos")
   - Overwrite if exists: Yes/No (your choice)

6. **Show Notification** (after the repeat ends)
   - Body: "Resized [Count of Photos] photos"
   - This confirms completion

**Pro Tips:**

- **Preserve Originals:** The original photos remain unchanged
- **Naming:** Photos keep their original names by default
- **Progress:** For many photos, add a notification inside the loop every 10 images
- **Quality:** Shortcuts maintains photo quality during resize

**Variations:**

Want to also convert format?
- Add "Convert Image" action after Resize
- Choose JPG, PNG, or HEIC

Want to add watermarks?
- Add "Overlay Image" after Resize
- Provide your watermark image

Would you like help with any of these variations?
```

## Advanced Examples

### Example 5: Modular Shortcut System

**User:** "I want to build a reusable library of shortcuts that other shortcuts can call. How should I structure this?"

**Claude's Approach:**
1. Uses `find_patterns` for "modular design"
2. Uses `get_best_practices` for maintainability
3. Provides architecture guidance

**Conversation:**

```
User: I want to build a reusable library of shortcuts that other shortcuts can call. How should I structure this?

Claude: Excellent! Building a modular shortcut library is a professional approach. Let me guide you through the architecture.

[Uses find_patterns with use_case: "modular"]
[Uses get_best_practices with category: "Maintainability"]

**Architecture Principles:**

1. **Single Responsibility**
   - Each shortcut does ONE thing well
   - Easy to test and maintain
   - Reusable across projects

2. **Clear Input/Output**
   - Document what data the shortcut expects
   - Always return predictable results
   - Use "Receive Input" and "Output" actions

**Example Library Structure:**

**Utility Shortcuts:**

1. **"Util: Format Date for Filename"**
   - Receives: Date (or uses current)
   - Returns: "2025-01-15-143022" format
   - Use case: Creating timestamped filenames

   Actions:
   ```
   - Receive [Date] Input (default: Current Date)
   - Format Date with custom format "yyyy-MM-dd-HHmmss"
   - Output Result
   ```

2. **"Util: Send to Webhook"**
   - Receives: Dictionary of data
   - Returns: Success/failure status
   - Use case: Sending data to external services

   Actions:
   ```
   - Receive [Data] Input
   - Text: [Your webhook URL]
   - Get Contents of URL
     - Method: POST
     - Body: Data
     - Headers: Content-Type: application/json
   - If [HTTP Status = 200]
     - Output: "success"
   - Otherwise
     - Output: "failed"
   ```

3. **"Util: Get Setting"**
   - Receives: Setting name
   - Returns: Setting value
   - Use case: Centralized configuration

   Actions:
   ```
   - Receive [SettingName] Input
   - Get File: "iCloud Drive/Shortcuts/config.json"
   - Get Dictionary Value: SettingName
   - Output Result
   ```

**Main Shortcuts Use Them:**

Example: **"Log Expense"**
```
- Ask for Input: "Amount?"
- Set Variable: Amount
- Ask for Input: "Category?"
- Set Variable: Category
- Run Shortcut: "Util: Format Date for Filename"
- Set Variable: Timestamp
- Dictionary:
    amount: [Amount]
    category: [Category]
    timestamp: [Timestamp]
- Run Shortcut: "Util: Send to Webhook"
- Show Notification: "Expense logged!"
```

**Naming Conventions:**

- **Prefix by type:**
  - `Util:` - Utilities
  - `API:` - API integrations
  - `File:` - File operations
  - `Text:` - Text processing

- **Be descriptive:**
  - ✅ "Util: Format Date for Filename"
  - ❌ "Format Date"

**Organization Tips:**

1. **Create folders:**
   - Library/ (your reusable shortcuts)
   - Main/ (your primary workflows)
   - Experimental/ (testing)

2. **Document in Notes:**
   Add a comment at the top of each shortcut:
   ```
   PURPOSE: Formats dates for use in filenames
   INPUT: Date (optional, defaults to now)
   OUTPUT: String in format yyyy-MM-dd-HHmmss
   EXAMPLE: 2025-01-15-143022
   ```

3. **Version Control:**
   - Export important shortcuts as files
   - Store in iCloud Drive
   - Keep old versions when making major changes

**Testing Strategy:**

Create test shortcuts:
```
Test: Util: Format Date for Filename
- Run Shortcut: "Util: Format Date for Filename"
  - Input: [Specific test date]
- Show Alert: [Result]
- Check if format matches expected pattern
```

**Error Handling Pattern:**

Every utility should handle errors:
```
- Receive Input
- If [Input is empty or invalid]
  - Output: "ERROR: [description]"
- Otherwise
  - [Main logic]
  - Output: [Result]
```

Would you like me to help you build specific utilities for your use case?
```

### Example 6: Complex Multi-Service Integration

**User:** "I want a shortcut that: 1) Gets my location, 2) Finds nearby coffee shops, 3) Checks my calendar, 4) Suggests the best one based on my next meeting location, and 5) Sends the suggestion to my team via Slack"

**Claude's Approach:**
1. Uses `suggest_shortcut` with the complex description
2. Uses `find_patterns` for multi-service integration
3. Uses `validate_shortcut_design` to review

**Conversation:**

```
User: I want a shortcut that: 1) Gets my location, 2) Finds nearby coffee shops, 3) Checks my calendar, 4) Suggests the best one based on my next meeting location, and 5) Sends the suggestion to my team via Slack

Claude: This is an advanced workflow that combines location, maps, calendar, and API integration! Let me design this for you.

[Uses suggest_shortcut and find_patterns]

**Complete Shortcut: "Smart Coffee Meetup"**

**Actions Breakdown:**

**Phase 1: Get Current Context**
```
1. Get Current Location
   - Set Variable: MyLocation

2. Get Upcoming Calendar Events
   - Filter: Next 4 hours
   - Get first item
   - Set Variable: NextMeeting

3. If [NextMeeting exists]
   - Get Details of Calendar Event
     - Get: Location
   - Set Variable: MeetingLocation
   Otherwise:
   - Set Variable: MeetingLocation = MyLocation
```

**Phase 2: Find Coffee Shops**
```
4. Search Maps
   - Input: "coffee shop"
   - Location: MyLocation
   - Limit to: 10 results
   - Set Variable: AllCoffeeShops

5. Repeat with Each [Item in AllCoffeeShops]
   - Get Details of Location
     - Get: Address, Name, Distance
   - Get Distance
     - From: Repeat Item
     - To: MeetingLocation
   - Set Variable: DistanceToMeeting

   - If [DistanceToMeeting < 0.5 miles]
     - Add to Variable: NearbyCoffeeShops
```

**Phase 3: Select Best Option**
```
6. Get Item from List
   - List: NearbyCoffeeShops
   - Get: First Item
   - Set Variable: BestCoffeeShop

7. Get Details of Location [BestCoffeeShop]
   - Get: Name, Address, Maps URL
   - Set Variable: ShopDetails
```

**Phase 4: Format Message**
```
8. Text:
   "☕ Coffee Suggestion

   Location: [ShopDetails.Name]
   Address: [ShopDetails.Address]

   📍 [ShopDetails.Maps URL]

   This is [Distance] from our next meeting at [NextMeeting.Location]
   Meeting time: [NextMeeting.Start Date formatted]"

   - Set Variable: Message
```

**Phase 5: Send to Slack**
```
9. Dictionary:
   - channel: "#team-channel"
   - text: Message
   - Set Variable: SlackPayload

10. Get Contents of URL
    - URL: "https://hooks.slack.com/services/YOUR/WEBHOOK/URL"
    - Method: POST
    - Headers:
      - Content-Type: application/json
    - Body: SlackPayload

11. If [Status Code = 200]
    - Show Notification: "Coffee suggestion sent to team! ☕"
    Otherwise:
    - Show Alert: "Failed to send message"
```

**Setup Required:**

1. **Slack Webhook:**
   - Go to your Slack workspace settings
   - Create an incoming webhook
   - Copy the URL and paste in action 10

2. **Permissions:**
   - Allow Shortcuts to access:
     - Location
     - Calendar
     - Network

3. **Customization:**
   - Change "#team-channel" to your channel
   - Adjust distance threshold (0.5 miles)
   - Customize message format

**Error Handling Improvements:**

Add these checks:
```
- After "Get Current Location":
  If [Location failed] → Show alert and exit

- After "Search Maps":
  If [No results] → Try broader search or notify user

- After filtering shops:
  If [NearbyCoffeeShops is empty] → Use any nearby shop

- After Slack API call:
  Log failures for debugging
```

**Testing Steps:**

1. **Test Phase by Phase:**
   - Run actions 1-3, check variables
   - Run actions 4-5, verify coffee shops found
   - Test with different meeting locations

2. **Test Edge Cases:**
   - No upcoming meetings
   - No coffee shops nearby
   - No internet connection
   - Slack webhook fails

3. **Optimize:**
   - Add progress notifications
   - Cache frequent searches
   - Add user preferences

**Advanced Features to Add:**

1. **User Preferences:**
   - Store preferred coffee chains
   - Remember team preferences
   - Filter by ratings

2. **Smart Scheduling:**
   - Check when team members are free
   - Suggest optimal meeting time
   - Auto-create calendar event

3. **Follow-up:**
   - Track RSVP responses
   - Send reminder 30 min before
   - Share route to coffee shop

Would you like me to help you implement any of these advanced features?
```

## Real-World Workflows

### Example 7: Content Creator's Workflow

**User:** "I'm a content creator. I want to automate posting to Instagram, Twitter, and my blog from a single shortcut"

**Solution includes:**
- Batch image processing
- Multi-platform posting
- Metadata extraction
- Error recovery
- Analytics logging

### Example 8: Developer's Productivity Suite

**User:** "As a developer, I want shortcuts for: starting work (open apps, start time tracking), deploying code, and creating git commits"

**Solution includes:**
- AppleScript/Shell integration (macOS)
- API integrations with dev tools
- Template-based workflows
- Error notification system

## Tips & Tricks

### Finding the Right Actions

**Instead of:** "What actions are available?"
**Try:** "I need to [specific task]" - Claude will find relevant actions

### Building Complex Shortcuts

1. Start simple - get one part working
2. Test each section independently
3. Add error handling incrementally
4. Use variables for clarity
5. Comment complex logic

### Debugging

**Techniques Claude can help with:**
- Add "Show Notification" between steps to see values
- Use "Quick Look" to preview data
- Check variable contents with alerts
- Validate JSON responses
- Test with sample data first

### Performance Optimization

**Ask Claude:**
- "How can I make this shortcut faster?"
- "Is there a more efficient action for [task]?"
- "Should I use variables or magic variables here?"

### Cross-Platform Compatibility

**Ask Claude:**
- "Will this work on iPad?"
- "What's the macOS equivalent of [iOS action]?"
- "How do I make this work across all platforms?"

## Getting Help

### Effective Questions

**Good:**
- "I'm building a shortcut that does X. I'm stuck on Y."
- "How do I handle errors when calling API Z?"
- "What's the best pattern for batch processing files?"

**Less Helpful:**
- "Help me"
- "Shortcuts aren't working"
- "How do I make a shortcut?"

### Iteration

Claude can help you improve existing shortcuts:
1. Describe what you have
2. Ask for specific improvements
3. Request validation
4. Get optimization tips

### Learning Path

**Beginner → Intermediate:**
1. Master basic actions (text, notifications, if/else)
2. Learn variables and magic variables
3. Understand repeat loops
4. Try simple API calls

**Intermediate → Advanced:**
1. Build modular shortcuts
2. Master error handling
3. Learn platform-specific features
4. Create multi-service integrations

---

**Remember:** The more specific you are about what you want to accomplish, the better Claude can help using the Shortcuts Expert MCP!
