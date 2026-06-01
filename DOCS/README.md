# 📚 DOCS — ReactNativeApp Learning Hub

This folder stores all learning notes, blogs, and content generated while building **ReactNativeApp**.

> **Not gitignored.** These files are committed to the repo so your notes travel with the project.

---

## Folder Structure

```
DOCS/
├── README.md           # You are here
├── rn-smc/             # The content generation agent
│   ├── create-rn-content
│   └── README.md
└── notes/              # All learning notes organized by topic
    └── [topic-slug]/
        ├── note.md         # Concise, copy-paste ready reference
        ├── blog.md         # Full SEO blog post
        ├── linkedin.md     # LinkedIn post
        └── image-prompts.md # 3 AI image prompts
```

---

## How to Add a New Note

Run the agent with your topic:

```bash
cd DOCS/rn-smc
./create-rn-content "React Native useState Hook"
```

Or enter interactive mode:

```bash
./create-rn-content
```

The agent will create a folder under `DOCS/notes/<topic-slug>/` with all content ready.

---

## What's Inside Each Topic Folder?

| File | Purpose |
|------|---------|
| `note.md` | Short, actionable learning note you can revisit quickly |
| `blog.md` | Full blog post (~400 words) with SEO formatting |
| `linkedin.md` | Scroll-stopping LinkedIn post with hashtags & CTA |
| `image-prompts.md` | 3 detailed prompts for Midjourney / DALL·E / Stable Diffusion |
| `visual-identity.md` | Locked branding spec for consistent graphics |

---

## Visual Identity

All generated content uses the **React Native Mobile Dev** palette:

| Token | Hex | Usage |
|-------|-----|-------|
| Primary | `#06B6D4` | CTAs, accents, highlights (cyan) |
| Secondary | `#8B5CF6` | Innovation, gradients (violet) |
| Accent | `#22D3EE` | Bright pops, code highlights |
| Dark | `#0F172A` | Headlines, terminal backgrounds |
| Light | `#F8FAFC` | Cards, clean surfaces |
| Muted | `#64748B` | Captions, secondary text |

**Fonts:** Inter (display + body), JetBrains Mono (code).
