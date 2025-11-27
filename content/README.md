# Content Guide

This guide explains how to create and manage blog content for the Ionio website.

## Quick Start

1. Create a new `.mdx` file in the `/content/` directory
2. Add the required frontmatter (see template below)
3. Write your content in Markdown
4. Run `pnpm dev` - your post will appear automatically!

---

## Frontmatter Template

Every blog post requires frontmatter at the top of the file:

```yaml
---
title: "Your Post Title Here"
slug: your-post-slug
publishedAt: "2024-11-27"
summary: "A brief 1-2 sentence description that appears in previews and SEO."
authors:
  - name: "Author Name"
    image: "https://cloudinary.com/your-image.jpg"
    role: "Job Title"
tags: ["AI", "Machine Learning", "Tutorial"]
image: "https://cloudinary.com/cover-image.jpg"
isTopPick: false
---

Your content starts here...
```

### Required Fields

| Field | Description | Example |
|-------|-------------|---------|
| `title` | Post title (max 120 chars) | `"Building AI Agents"` |
| `slug` | URL-friendly identifier | `building-ai-agents` |
| `publishedAt` | Publication date (ISO format) | `"2024-11-27"` |
| `summary` | Brief description (max 500 chars) | `"Learn how to..."` |
| `authors` | Array of author objects (min 1) | See below |
| `tags` | Array of category tags | `["AI", "Tutorial"]` |

### Optional Fields

| Field | Description | Default |
|-------|-------------|---------|
| `image` | Cover image URL | None |
| `isTopPick` | Featured in "Top Picks" section | `false` |

---

## Authors

Posts support **multiple authors**. Each author object can have:

```yaml
authors:
  - name: "Pinak Faldu"           # Required
    image: "https://..."          # Optional - avatar URL
    role: "ML Engineer"           # Optional - job title
  - name: "Rohan Sawant"
    image: "https://..."
    role: "AI Lead"
```

**Single author** (shows role under name):
```yaml
authors:
  - name: "Pinak Faldu"
    image: "https://cloudinary.com/pinak.jpg"
    role: "ML Engineer"
```

**Multiple authors** (shows names joined):
```yaml
authors:
  - name: "Pinak Faldu"
    image: "https://cloudinary.com/pinak.jpg"
  - name: "Rohan Sawant"
    image: "https://cloudinary.com/rohan.jpg"
```

---

## Markdown Features

### Headings

```markdown
## H2 - Major Section (appears in Table of Contents)
### H3 - Subsection (appears in Table of Contents)
#### H4 - Minor heading
```

> **Note:** H1 (`#`) is reserved for the title. Start your content with H2 (`##`).

### Text Formatting

```markdown
**Bold text** for emphasis
*Italic text* for subtle emphasis
`inline code` for technical terms
~~Strikethrough~~ for corrections
```

### Links

```markdown
[Link text](https://example.com)
[Internal link](/blog/other-post)
```

### Lists

```markdown
- Unordered item 1
- Unordered item 2
  - Nested item

1. Ordered item 1
2. Ordered item 2
```

### Blockquotes

```markdown
> This is a blockquote.
> Perfect for highlighting key points or quotes.
```

### Images

```markdown
![Alt text description](https://your-image-url.com/image.png)
```

**Best practices for images:**
- Use Cloudinary or similar CDN for hosting
- Provide descriptive alt text for accessibility
- Recommended width: 1200px for full-width images

### Code Blocks

Code blocks have **syntax highlighting** powered by [rehype-pretty-code](https://rehype-pretty.pages.dev/).

````markdown
```python
def hello_world():
    print("Hello, World!")
```
````

**Supported languages:** Python, JavaScript, TypeScript, SQL, Bash, JSON, YAML, and [many more](https://shiki.style/languages).

**Multi-language blocks:**
````markdown
```javascript
const greeting = "Hello";
```

```python
greeting = "Hello"
```
````

### Tables

```markdown
| Feature | Support |
|---------|---------|
| Markdown | ✅ Yes |
| MDX | ✅ Yes |
| LaTeX | ❌ Not yet |
```

### Horizontal Rules

```markdown
---
```

---

## Auto-Generated Features

Velite automatically generates these for every post:

| Feature | Description |
|---------|-------------|
| **Reading Time** | Estimated minutes to read (based on word count) |
| **Table of Contents** | Generated from H2/H3 headings |
| **Permalink** | `/blog/{slug}` URL |
| **Anchor Links** | Click headings to get shareable links |

---

## Development Commands

### Starting Development (with Hot Reload)

For the best experience with content hot reloading, run **two terminals**:

**Terminal 1 - Next.js dev server:**
```bash
pnpm dev
```

**Terminal 2 - Velite content watcher:**
```bash
pnpm dev:content
```

This setup ensures that when you edit MDX files:
1. Velite detects the change and rebuilds `.velite/`
2. Next.js picks up the new content immediately

### Other Commands

```bash
# Build for production (Velite + Next.js)
pnpm build

# Rebuild Velite content only (one-time)
npx velite build

# Check for lint errors
pnpm lint
```

### Why Two Terminals?

Next.js with Turbopack caches module imports aggressively. Running Velite's watcher separately ensures:
- Immediate content updates during development
- Proper cache invalidation when MDX files change
- Better error reporting if content validation fails

### How Velite Works

1. Velite processes all `.mdx` files in `/content/`
2. It validates frontmatter against the schema in `velite.config.ts`
3. Generates TypeScript types in `.velite/` directory
4. Content is available via `import { posts } from "@/.velite"`

**If you see validation errors**, check:
- All required fields are present
- Date format is correct (`YYYY-MM-DD`)
- `authors` array has at least one entry
- `slug` is URL-safe (lowercase, hyphens, no spaces)

---

## File Structure

```
content/
├── README.md              # This guide
├── optimize-lora-qlora.mdx    # Blog post
├── another-post.mdx       # Another blog post
└── ...

.velite/                   # Auto-generated (git-ignored)
├── index.d.ts            # TypeScript types
├── index.js              # Export module
└── posts.json            # Compiled content
```

---

## Adding Custom MDX Components

> **Note:** Custom JSX components in MDX are not currently enabled. The system renders standard Markdown only. If you need custom components (callouts, tabs, etc.), we can add `next-mdx-remote` support.

---

## LaTeX / Math Support

> **Status:** Not currently enabled.

To add LaTeX support, we would need to install:
- `remark-math` - Parse math syntax
- `rehype-katex` - Render with KaTeX

If needed, request this feature!

---

## SEO & Metadata

Each post automatically generates:
- **Meta title**: `{title} - Ionio Blog`
- **Meta description**: From `summary` field
- **Open Graph image**: From `image` field
- **Structured data**: JSON-LD for search engines

---

## Tips for Great Content

1. **Write descriptive summaries** - These appear in Google results
2. **Use meaningful headings** - They become the Table of Contents
3. **Break up long sections** - Use H3 subheadings for readability
4. **Add images** - Visual content increases engagement
5. **Include code examples** - Technical audiences love working code
6. **Tag appropriately** - Tags power the blog filtering system

---

## Troubleshooting

### Post not appearing?

1. Check frontmatter syntax (YAML is whitespace-sensitive)
2. Ensure `slug` is unique
3. Run `npx velite build` to see validation errors
4. Make sure `pnpm dev:content` is running in a second terminal
5. If still not working, restart both terminals

### Build errors?

```bash
# Clear Next.js cache and rebuild
rm -rf .next .velite
pnpm build
```

### Images not loading?

- Ensure URLs are publicly accessible
- Check for CORS issues with external images
- Use HTTPS URLs

---

## Need Help?

- **Velite docs**: https://velite.js.org
- **Markdown guide**: https://www.markdownguide.org
- **Shiki languages**: https://shiki.style/languages

