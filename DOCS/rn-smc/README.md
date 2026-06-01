# 🚀 rn-smc — React Native Smart Content Forge

> **One concept in. Learning machine out.**

`rn-smc` is the content generation agent for your React Native learning journey. It turns any RN concept into a complete content package:

- 📖 **Concise Note** — copy-paste ready reference you can revisit
- 📝 **SEO Blog** — full blog post formatted for publishing
- 🔗 **LinkedIn Post** — developer-focused social content
- 🎨 **3 Image Prompts** — AI-ready prompts for branded graphics

---

## Usage

```bash
cd DOCS/rn-smc
./create-rn-content "React Native FlatList"
```

### Interactive Mode

```bash
./create-rn-content
```

### What Happens Next

1. Creates workspace: `../notes/<topic-slug>/`
2. Generates `prompt.md` with full AI instructions
3. If `kimi` CLI is installed, offers to auto-run
4. Otherwise, prints the manual command

---

## Output Structure

```
DOCS/notes/
└── react-native-flatlist/
    ├── prompt.md              # Full AI instruction set
    ├── note.md                # Concise learning reference
    ├── blog.md                # SEO blog post
    ├── linkedin.md            # LinkedIn post
    ├── image-prompts.md       # 3 AI image prompts
    └── visual-identity.md     # Locked RN branding spec
```

---

## Visual Identity

All content uses the **React Native Mobile Dev** palette. See `visual-identity.md` inside any output folder for the full spec.

| Token | Hex |
|-------|-----|
| Primary | `#06B6D4` |
| Secondary | `#8B5CF6` |
| Accent | `#22D3EE` |
| Dark | `#0F172A` |
| Light | `#F8FAFC` |
| Muted | `#64748B` |

**Typography:** Inter (display + body), JetBrains Mono (code).
