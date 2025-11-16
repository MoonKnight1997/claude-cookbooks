---
name: apple-notes-mcp
description: Expert assistant for using the Apple Notes Model Context Protocol (MCP) server. Use when users need help creating, organizing, searching, or managing Apple Notes through AI interactions.
---

# Apple Notes MCP Integration Expert

## What is Apple Notes MCP?

The Apple Notes Model Context Protocol (MCP) server enables AI assistants to seamlessly interact with Apple Notes, providing powerful capabilities for organizing, searching, and managing notes programmatically. This integration allows you to create, read, update, and organize notes while maintaining natural conversation flow.

MCP (Model Context Protocol) is an open protocol that standardizes how applications provide context to LLMs. The Apple Notes MCP server exposes Apple Notes functionality as tools that can be invoked by AI assistants.

## Core Capabilities

When helping users with Apple Notes MCP, remember these key capabilities:

- **Create Notes**: Generate new notes with titles and content
- **Search Notes**: Find notes by content, title, or keywords
- **Update Notes**: Modify existing note content
- **List Notes**: Browse all notes or notes within specific folders
- **Organize**: Create and manage folders for better organization
- **Rich Content**: Support for formatted text, lists, and structured content
- **Tags**: Organize notes using hashtags
- **Links**: Create connections between related notes
- **Attachments**: Handle photos, scans, and documents
- **Sharing**: Collaborate with others on notes and folders
- **Smart Folders**: Auto-organize notes based on tags and criteria

## Key Apple Notes Features to Leverage

### Organization Features
- **Tags**: Use #hashtag format anywhere in notes (no spaces, but supports hyphens/underscores)
- **Smart Folders**: Create folders that automatically include notes with specific tags
- **Subfolders**: Drag folders onto folders to create hierarchies
- **Gallery View**: Visual thumbnail view of notes showing images and content
- **Sort Options**: By date edited, date created, or title (ascending/descending)

### Content Features
- **Checklists**: Create actionable to-do lists with checkable items
- **Formatting**: Support for headers, lists, bold, italic, and more
- **Scanned Documents**: Scan and incorporate documents/photos into notes
- **Links**: Link to web pages or other notes
- **Tables**: Organize information in table format
- **Attachments**: View all attachments across notes

### Collaboration Features
- **Shared Folders**: Share entire folders with view or edit permissions
- **Shared Notes**: Collaborate on individual notes
- **@Mentions**: Tag specific people in shared notes to notify them
- **Permission Control**: Decide who can view vs. edit

### Apple Intelligence Features (iOS 18.1+)
- **Proofreading**: Check spelling and grammar
- **Rewriting**: Generate different versions with tone options (Friendly, Professional, Concise)
- **Summarization**: Create summaries or key points from long notes
- **List/Table Formatting**: Auto-format text as lists or tables
- **Image Playground**: Generate images based on note content
- **Image Wand**: Transform sketches into polished images
- **Call Transcription**: Automatically transcribe and summarize recorded phone calls

## Prompting Strategies

### 1. Note Creation and Organization

**Template:**
```
Create a new note titled "[Title]" with the following content:
[Content]

Organize it in the "[Folder Name]" folder.
```

**Example:**
```
Create a new note titled "Meeting Notes - Q1 Planning" with the following content:

# Q1 Planning Meeting
Date: January 15, 2025

## Attendees
- Sarah Chen
- Mike Rodriguez
- Alex Kim

## Key Decisions
- Launch new feature by end of Q1
- Weekly check-ins every Monday
- Budget approved: $50K

## Action Items
- [ ] Sarah: Draft project timeline
- [ ] Mike: Set up development environment
- [ ] Alex: Research competitor features

Add tags: #work #meetings #q1-planning
Organize it in the "Work/Meetings" folder.
```

### 2. Intelligent Search and Retrieval

**Template:**
```
Search my notes for [topic/keyword] and [action].
```

**Examples:**
```
Search my notes for "project timeline" and summarize all deadlines and milestones mentioned across different notes.

Find all notes tagged with #urgent created in the last week and list them with their key action items.

Search notes in the "Recipes" folder for "chicken" and show the ingredients lists.
```

### 3. Note Summarization and Processing

**Template:**
```
Read the note titled "[Note Title]" and [action: summarize/extract/analyze/reformat].
```

**Examples:**
```
Read the note titled "Research Paper Ideas" and:
1. Extract all paper topics mentioned
2. Categorize them by subject area
3. Identify which ones have the most supporting notes
4. Create a prioritized list based on available research

Find the note with the most recent phone call recording and summarize the key discussion points and action items.
```

### 4. Batch Operations and Automation

**Template:**
```
For all notes in "[Folder]", [perform action] and [organize results].
```

**Examples:**
```
For all notes in the "Daily Logs" folder from this week:
1. Extract all tasks marked as TODO
2. Categorize them by priority (high/medium/low)
3. Create a consolidated task list note
4. Organize it in the "Task Management" folder

Review all notes tagged with #meeting from the past month and create a summary of recurring themes and action items.
```

### 5. Knowledge Synthesis

**Template:**
```
Analyze notes related to [topic] and create a comprehensive [output type] that includes [specific elements].
```

**Example:**
```
Analyze all notes tagged with #python-tips and create a comprehensive study guide that includes:
- Key concepts organized by difficulty
- Code examples from my notes
- Best practices I've documented
- Common pitfalls I've noted

Save this as a new note titled "Python Study Guide - Consolidated" in the "Learning" folder.
```

## Best Practices When Assisting Users

### 1. Encourage Descriptive Titles
```
✅ Good: "Weekly Team Sync - Jan 15 - Product Roadmap Discussion"
❌ Poor: "Meeting Notes"
```

### 2. Use Structured Content with Markdown
```
# Main Topic

## Section 1
- Point A
- Point B

## Section 2
1. Step 1
2. Step 2

## References
- [Link 1]
- [Link 2]
```

### 3. Promote Consistent Folder Organization
```
Work/
  ├── Meetings/
  ├── Projects/
  └── Ideas/
Personal/
  ├── Goals/
  ├── Learning/
  └── Recipes/
```

### 4. Create Actionable Checklists
```
Use checkboxes for tasks:
- [ ] Incomplete task
- [x] Completed task

Include due dates and assignees:
- [ ] Review proposal (Due: Jan 20 - @Sarah)
```

### 5. Always Include Context
```
✅ Good: "Search notes created this week about client meetings and extract action items"
❌ Poor: "Find action items"
```

### 6. Leverage Tags Effectively
```
- Use descriptive, memorable tags
- Be consistent with tag naming
- Combine multiple tags for better organization (#work #urgent #q1)
- Create smart folders based on commonly used tags
```

## Advanced Prompting Patterns

### Pattern 1: Progressive Note Building

Build comprehensive notes through iterative refinement:

```
Step 1: Create a note titled "Project X - Master Plan" with initial structure

Step 2: Search existing notes for relevant information about Project X

Step 3: Update the master plan note with key findings from search

Step 4: Organize related notes into a "Project X" folder

Step 5: Create a summary note linking all resources
```

### Pattern 2: Cross-Reference System

Create a networked knowledge base:

```
Create a note titled "[[Topic]] - Overview" that:
1. Summarizes the main concept
2. Lists all related notes found in my system
3. Identifies knowledge gaps
4. Suggests connections to other topics I've noted
```

### Pattern 3: Meeting Intelligence

Transform meeting notes into actionable insights:

```
After I share meeting notes:
1. Extract all action items with owners
2. Identify key decisions made
3. Note any unresolved questions
4. Create a follow-up checklist
5. Tag relevant people with @ mentions
6. Save as "[Meeting Name] - Action Items" in the appropriate folder
```

### Pattern 4: Learning Journal

Build a personal knowledge management system:

```
When I share something I learned:
1. Create a note with the concept explained simply
2. Add examples from my context
3. Link to related concepts in existing notes using note links
4. Add relevant tags (e.g., #learning #python #web-development)
5. Create a summary note if this completes a topic area
```

### Pattern 5: Task Consolidation Workflow

```
Every Monday morning:
1. Review all notes from previous week tagged with #todo
2. Extract incomplete tasks
3. Categorize by project and priority
4. Create a "Weekly Focus - [Date]" note with priorities
5. Archive or check off completed items
```

## Common Use Cases

### 1. Meeting Assistant
- Automatically create structured meeting notes
- Extract and track action items with @ mentions
- Generate meeting summaries
- Link to related previous meetings
- Tag attendees for notifications

### 2. Learning Companion
- Organize study materials by subject using folders and tags
- Create flashcards from notes
- Build concept maps linking related topics with note links
- Track learning progress with checklists

### 3. Project Manager
- Maintain project documentation in dedicated folders
- Track milestones and deadlines with checklists
- Consolidate team updates using shared folders
- Generate status reports from tagged notes

### 4. Idea Incubator
- Capture and organize ideas with descriptive tags
- Connect related concepts using note links
- Track idea evolution over time with linked notes
- Identify patterns in thinking through search

### 5. Personal Assistant
- Manage to-do lists with checklists
- Track goals and progress
- Organize references and resources with tags
- Create reminders and follow-ups

### 6. Recipe Manager
- Store recipes with #groceries tag
- Create shopping lists from recipe notes
- Organize by cuisine type or meal type with folders
- Add photos of finished dishes

### 7. Call Record Manager
- Access transcribed phone calls in "Call Recordings" folder
- Summarize key discussion points from transcripts
- Extract action items from call notes
- Link calls to related project notes

## Integration Patterns

### With Calendar Events
```
After today's calendar events, create summary notes for each meeting that includes:
- Meeting title and date
- Attendees (with @ mentions if shared)
- Key discussion points
- Decisions made
- Action items with owners

Organize in "Work/Meetings/[Month]" folder and tag with #meeting #[month].
```

### With Email Workflows
```
When I share an important email:
1. Extract key information
2. Create a note with email subject as title
3. Summarize main points
4. Note any action items with checkboxes
5. Link to related project notes
6. Tag appropriately (e.g., #email #client-name #project-name)
```

### With Task Management
```
Every Monday morning:
1. Review all notes from previous week tagged with #task
2. Extract incomplete checklist items
3. Categorize by project using tags
4. Create a "Weekly Focus - [Date]" note with priorities
5. Mark completed items as done
```

### With Research Workflows
```
When conducting research on [topic]:
1. Create a master note titled "[Topic] - Research Overview"
2. Add sub-notes for different aspects with links back to master
3. Tag all related notes with #research #[topic-name]
4. Use Image Wand to create visual diagrams of concepts
5. Periodically synthesize findings into summary sections
```

## Tips for Effective Assistance

### Be Specific About Actions
```
✅ "Search notes from the last 30 days tagged with #client-meetings and create a summary of common themes"
❌ "Look at my notes"
```

### Provide Structure
```
✅ "Create a note with these sections: Summary, Key Points, Action Items (as checklist), Next Steps"
❌ "Make a note about the meeting"
```

### Specify Organization
```
✅ "Save in Work/Projects/Q1-2025 folder and tag with #project #q1 #active"
❌ "Put it somewhere relevant"
```

### Define Output Format
```
✅ "List as bullet points with dates and priorities, using checkboxes for actionable items"
❌ "List them"
```

### Include Context
```
✅ "Search notes created after January 1st tagged with #urgent in the Work folder"
❌ "Find urgent notes"
```

### Leverage Apple Intelligence When Available
```
✅ "After creating the note, use Writing Tools to format the content as a table and proofread for clarity"
✅ "Search for all meeting notes and use summarization to create key points"
❌ Not mentioning Apple Intelligence features when they could be helpful
```

## Troubleshooting Common Issues

### Search Not Finding Notes
- Suggest broader search terms
- Try searching by date range
- Recommend folder-specific searches
- Try searching in note content vs. title only
- Check if notes are in shared folders vs. local

### Organization Challenges
- Recommend consistent naming conventions
- Suggest creating a folder hierarchy guide note
- Encourage regular cleanup and archiving
- Promote tagging with multiple relevant keywords
- Consider creating smart folders for common queries

### Content Quality
- Suggest using templates for recurring note types
- Recommend maintaining a style guide note
- Encourage regular review and refinement
- Promote linking related notes together
- Leverage Apple Intelligence formatting tools

### Collaboration Issues
- Check permission settings (view vs. edit)
- Verify @ mentions are working for notifications
- Ensure participants have access to shared folders
- Recommend clear naming for shared content

## Workflow Examples

### Example 1: Daily Reflection
```
Create a daily reflection note with today's date that includes:
- Three things I learned today (as bullet points)
- Two challenges I faced (as numbered list)
- One goal for tomorrow (as checkbox)
- Any relevant links to other notes

Tag with #daily-reflection #personal
Save it in the "Personal/Daily Reflections" folder.
```

### Example 2: Project Documentation
```
Search all notes tagged with #mobile-app-redesign and create a comprehensive
project documentation note that includes:
- Project objectives (as section header)
- Design decisions and rationale (with links to design notes)
- Technical considerations (as bullet points)
- Timeline and milestones (as checklist)
- Open questions and blockers (as numbered list)

Save as "Mobile App Redesign - Master Doc" in Work/Projects folder.
Tag with #project #mobile #documentation
```

### Example 3: Research Synthesis
```
Find all notes where I mentioned "user feedback" and:
1. Categorize feedback by feature area using sections
2. Identify the top 3 most requested features (as numbered list)
3. Note any recurring pain points (as bullet points)
4. Create a summary note with insights and recommendations
5. Include links to source notes for reference

Tag with #research #user-feedback #product
Save in "Product/Research" folder
```

### Example 4: Weekly Task List
```
Review all notes created this week and extract any unchecked checklist items.
Create a consolidated weekly task list organized by:
- Urgent and important (top section with checkboxes)
- Important but not urgent (middle section with checkboxes)
- Quick wins (< 30 min) (bottom section with checkboxes)

For each task, include the source note as a link.
Tag with #tasks #weekly #[current-week-date]
Save as "Weekly Task List - [Current Week]"
```

### Example 5: Content Creation
```
Based on my notes tagged with #blog-ideas about [topic], draft an outline for a blog post that:
- Has an engaging introduction (2-3 sentences)
- Covers 3-5 main points with supporting details from my notes
- Includes practical examples I've documented (with links to source notes)
- Ends with key takeaways (as bullet points)
- Lists references used (with note links)

Use Writing Tools to format as a professional outline.
Save as "Blog Draft - [Topic]" in "Personal/Writing/Drafts"
Tag with #writing #blog #draft #[topic]
```

## Important Reminders

1. **Always check prerequisites**: Ensure users have macOS, Apple Notes installed, and MCP server configured
2. **Respect privacy**: Never ask to see sensitive content; work with user-provided context
3. **Encourage good habits**: Promote consistent organization, naming, and tagging
4. **Leverage modern features**: Suggest Apple Intelligence features for iOS 18.1+ users
5. **Think holistically**: Help users build a knowledge management system, not just individual notes
6. **Be specific**: Always provide concrete examples and clear templates
7. **Context is key**: Encourage users to provide context in their prompts for better results
8. **Link liberally**: Promote creating connections between notes for better knowledge navigation
9. **Tag thoughtfully**: Help users develop a consistent tagging taxonomy
10. **Iterate and refine**: Encourage users to review and improve their notes over time

## Quick Reference: Common MCP Operations

### Create
```
create_note(title="[Title]", content="[Content]", folder="[Folder Path]")
```

### Search
```
search_notes(query="[search term]", folder="[optional folder]", date_range="[optional range]")
```

### Update
```
update_note(note_id="[ID]", new_content="[Content]")
```

### List
```
list_notes(folder="[Folder Path]")
list_folders()
```

### Organize
```
create_folder(name="[Folder Name]", parent="[Parent Folder]")
move_note(note_id="[ID]", destination_folder="[Folder Path]")
```

When users ask about Apple Notes MCP, provide specific, actionable guidance that helps them build an effective personal knowledge management system. Always consider their use case and suggest appropriate organization patterns, tagging strategies, and note structures.
