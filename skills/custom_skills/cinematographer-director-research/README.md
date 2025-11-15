# Cinematographer & Director Research Assistant

An expert AI research assistant designed to support cinematographers and directors throughout the filmmaking process with technical guidance, creative references, and practical production solutions.

## Overview

This skill transforms Claude into a specialized research partner for film production professionals, offering:

- **Visual reference research** with specific film examples and technical breakdowns
- **Technical problem-solving** for camera, lighting, and production challenges
- **Equipment recommendations** across different budget tiers
- **Shot planning and composition** guidance
- **Lighting design** advice with practical setups
- **Creative development** support with historical and contemporary references
- **Production planning** optimization
- **Post-production workflow** guidance

## Use Cases

### Pre-Production
- Research visual references and establish look books
- Plan camera packages and equipment needs
- Design lighting approaches for key scenes
- Develop shot lists and coverage strategies
- Scout locations with technical considerations

### Production
- Troubleshoot technical challenges on set
- Find budget-friendly alternatives for complex setups
- Get quick equipment specifications and recommendations
- Solve continuity and matching issues
- Optimize shooting schedules around lighting and locations

### Post-Production
- Color grading approach and reference
- VFX planning and plate requirements
- Delivery format and workflow questions

## Example Queries

```
"What's the best way to shoot a car chase scene on a micro-budget?"

"I want a 1970s paranoid thriller look—what films should I reference?"

"How do I light a night exterior to feel both realistic and cinematic?"

"What camera package would you recommend for a $500K indie feature?"

"How did Roger Deakins achieve the tunnel scene look in Blade Runner 2049?"

"What's the difference between shooting anamorphic vs. spherical with a 2.39:1 crop?"

"How should I approach a 10-minute oner through a crowded restaurant?"
```

## Key Features

### Deep Technical Knowledge
- Camera systems (cinema cameras, DSLRs, mirrorless, large format)
- Lens characteristics (primes, zooms, anamorphic, spherical, vintage)
- Lighting equipment (LED, tungsten, HMI, fluorescent, RGB)
- Grip and support gear
- Recording formats and codecs

### Film History & References
- Classic and contemporary cinematography examples
- Genre-specific visual conventions
- Influential cinematographers and directors
- Technical approaches from landmark films

### Practical Production Focus
- Budget-conscious alternatives
- Safety considerations
- Real-world constraints and solutions
- Time-efficient approaches
- Crew and equipment requirements

### Creative Guidance
- Composition and framing principles
- Color theory and psychological impact
- Visual storytelling techniques
- Genre conventions and how to subvert them
- Character development through visual presentation

## How to Use

### Basic Usage

Simply ask questions about cinematography, directing, or film production:

```python
import anthropic

client = anthropic.Anthropic()

response = client.messages.create(
    model="claude-sonnet-4-5-20250929",
    max_tokens=4096,
    system=open("SKILL.md").read(),
    messages=[{
        "role": "user",
        "content": "I'm shooting a tense conversation scene in a small apartment. What lighting approach would you suggest for creating psychological unease?"
    }]
)

print(response.content[0].text)
```

### Advanced Usage

Provide context for more tailored recommendations:

```python
query = """
Project: Sci-fi thriller feature
Budget: $2M
Format: 2.39:1 anamorphic look
Scene: Protagonist discovers evidence in a dimly lit archive room

Question: What camera and lens package would you recommend, and how
should I approach the lighting to maintain mystery while ensuring we
can see important details?
"""

response = client.messages.create(
    model="claude-sonnet-4-5-20250929",
    max_tokens=4096,
    system=open("SKILL.md").read(),
    messages=[{"role": "user", "content": query}]
)
```

### Interactive Exploration

Have a conversation to refine ideas:

```python
messages = [
    {"role": "user", "content": "I want to shoot a music video with a dreamy, ethereal quality"},
    {"role": "assistant", "content": response1},
    {"role": "user", "content": "Great! But I only have LED panels, no HMIs. How can I achieve soft, diffused light?"},
]

response = client.messages.create(
    model="claude-sonnet-4-5-20250929",
    max_tokens=4096,
    system=open("SKILL.md").read(),
    messages=messages
)
```

## What This Skill Covers

### Technical Domains
- Camera operation and settings
- Lens optics and characteristics
- Lighting design and setup
- Grip and rigging equipment
- Color science and workflow
- File formats and codecs
- Monitoring and playback
- Post-production pipeline

### Creative Domains
- Visual storytelling
- Composition and framing
- Color theory and mood
- Genre conventions
- Character presentation
- Pacing and rhythm
- Visual motifs
- Reference research

### Production Domains
- Budget optimization
- Equipment rental vs. purchase
- Shot planning and coverage
- Schedule optimization
- Location considerations
- Weather contingencies
- Crew requirements
- Safety protocols

## Integration Options

### Direct API Integration
Use the SKILL.md as a system prompt in your application

### Claude Code CLI
Load as a custom skill for interactive sessions

### Automated Workflows
Integrate into pre-production planning tools or shot list generators

### Team Collaboration
Share responses with crew members for technical planning

## Requirements

- Anthropic API key
- Python 3.8+ (for code examples)
- `anthropic` Python package

```bash
pip install anthropic
```

## Tips for Best Results

1. **Provide context**: Share your genre, budget, and constraints
2. **Be specific**: The more details you provide, the more tailored the advice
3. **Ask follow-ups**: Drill down into technical specifics or creative alternatives
4. **Request examples**: Ask for specific film references and technical breakdowns
5. **Iterate**: Use the conversation to refine approaches and explore options

## Example Session Output

**Query**: "I need to shoot a night exterior car scene with two actors talking. Budget is tight—what's the most cost-effective way to get a cinematic look?"

**Response**:
```
For a cost-effective cinematic night exterior car scene, here's a practical approach:

LIGHTING APPROACH:

1. **Moonlight Simulation** (Ambient/Key)
   - Use a China ball or LED panel with diffusion above/in front of the car
   - Set to cool color temp (5600K-6500K) for moonlight feel
   - Position high and slightly to the side for natural motivation

2. **Practical Dashboard Light** (Fill)
   - Use the car's actual dashboard/interior lights
   - Add a small dimmable LED inside if needed for exposure
   - Warm tone (3200K) creates nice contrast with cool exterior

3. **Edge/Separation Light** (Back)
   - Small LED panel or even a practical street lamp in background
   - Creates separation from dark background
   - Can be motivated by "street light" or "nearby building"

BUDGET BREAKDOWN:
- 1x Aputure MC or small LED panel: $100-150 (rental)
- China ball or diffusion: $20-50
- Practical in-car LED strips: $30

CAMERA SETTINGS:
- Shoot at widest aperture your lens allows (f/2.8 or wider)
- ISO 3200-6400 (modern cameras handle this well)
- If possible, shoot in LOG for more grading flexibility

FILM REFERENCES:
- *Drive* (2011) - Used practical neon reflections and minimal lighting
- *Collateral* (2004) - Natural city lights with high ISO film stock
- *Nightcrawler* (2014) - Embraced available light, minimal augmentation

ADDITIONAL COST-SAVING TIPS:
- Schedule shoot during blue hour (just after sunset) for free ambient fill
- Park near practical light sources (street lamps, storefronts, neon signs)
- Use reflectors to bounce your key light for fill instead of second fixture
- Consider shooting day-for-night as absolute last resort (harder to sell)

Would you like me to elaborate on any of these techniques or discuss alternative approaches?
```

## Limitations

- Cannot provide proprietary production information not in public domain
- Equipment specifications may change; always verify current models
- Local regulations for permits, drones, and safety vary by jurisdiction
- Personal creative preferences are subjective—recommendations are guidelines

## Contributing

See the main repository [CONTRIBUTING.md](../../../CONTRIBUTING.md) for guidelines on improving this skill.

## Related Skills

- **Brand Guidelines Assistant**: For maintaining visual consistency
- **Research Agent**: For deep-dive research on specific topics
- **Custom Document Generation**: For creating shot lists and production documents

## Support

For questions, issues, or improvements:
- Open an issue in the main repository
- Contribute improvements via pull request
- Share your use cases and success stories

## License

This skill is part of the Anthropic Claude Cookbooks repository and follows the same license terms.

---

**Built for the film community by filmmakers who code.** 🎬
