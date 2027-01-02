<div align="center">
  <img src="public/favicon.svg" alt="Umai Tech" width="56" />
</div>

# Umai Tech

> Umai Tech is Marcus Elwin’s AI lab and product studio. He writes about the experiments behind tools like Aura and HEMRA.

<div align="center">

[![CI](https://github.com/MarcusElwin/umai-tech/workflows/CI/badge.svg)](https://github.com/MarcusElwin/umai-tech/actions/workflows/ci.yml)
[![Deploy to Vercel](https://github.com/MarcusElwin/umai-tech/workflows/Deploy%20to%20Vercel/badge.svg)](https://github.com/MarcusElwin/umai-tech/actions/workflows/deploy.yml)
[![TypeScript](https://img.shields.io/badge/TypeScript-Ready-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Astro](https://img.shields.io/badge/Built_with-Astro-FF5D01?logo=astro&logoColor=white)](https://astro.build/)
[![Tailwind CSS](https://img.shields.io/badge/Styled_with-Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/MarcusElwin/umai-tech)

</div>

## 🚀 Quick Start

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview

# Check the generated pages, sitemap and archive after building
node scripts/check-site.mjs

# Type checking
pnpm astro check
```

## ✨ Key Features

- **Static Site Generation** with Astro for optimal performance
- **Selected writing and projects** with editorial summaries and links to build notes
- **Full-Featured Blog** - MDX, tags, search, view tracking
- **Table of contents** with mobile jump links and reading progress on desktop
- **Consistent Design System** - SVG icons, unified colors, card patterns
- **Dark Mode Support** - Consistent throughout all components
- **Interactive CV Component** - Dynamic resume with print functionality
- **Advanced Tagging System** - Searchable and filterable content
- **TypeScript Ready** - Full type safety with zero errors
- **Vercel Analytics** - Built-in performance and usage tracking

## 🧩 Interactive Components

### Code Comparison Components
- **CodeTasteComparison** - Collapsible side-by-side code comparisons with syntax highlighting (Shiki)
  - Shows traditional vs taste-driven approaches
  - Syntax highlighting for TypeScript, JavaScript, Python, and more
  - Expandable with smooth animations
  - Issues vs benefits breakdown

- **CaseStudyComparison** - Business case study comparisons
  - Real-world examples (Linear vs Jira, Notion vs Confluence)
  - Metrics with custom SVG icons
  - Collapsible detailed breakdowns
  - Color-coded winners vs traditional approaches

### Content Visualization
- **TastePillars** - Interactive skill hierarchy display
  - Collapsible detailed examples
  - Priority-based visual hierarchy (Critical/High/Medium)
  - Improved contrast and readability
  - Responsive card layout

- **TextWallComparison** - Text vs rich UI experience comparison
  - Side-by-side comparison of text-based vs visual interfaces
  - Interactive product card examples
  - Demonstrates the value of rich UI components
  - Perfect for showcasing UX improvements

### Protocol & Implementation Components
- **ImplementationExample** - Protocol implementation showcase
  - Expandable/collapsible display of technical specifications
  - Supports both "implementation" and "specification" types
  - Color-coded by type (blue for implementations, purple for specifications)
  - Code examples with syntax highlighting
  - Feature lists and provider attribution
  - Used for documenting API protocols and technical standards

### Interactive Elements
All comparison components feature:
- Unique component IDs to prevent conflicts
- Smooth expand/collapse animations
- Accessibility-compliant ARIA attributes
- Consistent "Show/Hide" toggle patterns
- Debug-friendly console logging
- Dark mode support

## 📁 Project Structure

```
umai-tech/
├── src/
│   ├── components/           # Reusable UI components
│   │   ├── CodeTasteComparison.astro   # Interactive code comparisons
│   │   ├── CaseStudyComparison.astro   # Business case studies  
│   │   ├── TastePillars.astro          # Skill hierarchy display
│   │   ├── MarketShareChart.astro      # Data visualizations
│   │   ├── InteractiveCV.astro         # Resume component
│   │   └── ...                         # Other components
│   ├── content/          # Blog content (MDX)
│   ├── layouts/          # Page layout templates
│   ├── pages/            # Route pages
│   └── styles/           # Global CSS
├── public/
│   └── images/           # Static assets
├── docs/                 # Detailed documentation
└── .github/
    └── workflows/        # CI/CD pipelines
```

## 📚 Documentation

For detailed documentation, see the [`docs/`](./docs/) folder:

- **[Components Guide](./docs/components.md)** - Detailed component documentation and usage
- **[Development Guide](./docs/development.md)** - Setup, deployment, and workflows
- **[Content Management](./docs/content.md)** - Blog writing and content guidelines

## 🛠️ Development

### Prerequisites

- Node.js 20+ (specified in `.nvmrc`)
- pnpm 10.13.1+

### Key Dependencies

- **Astro 5.12.3** - Static site generator
- **Tailwind CSS 3.4.17** - Utility-first CSS framework
- **TypeScript 5.8.3** - Type safety and better developer experience
- **Shiki 3.12.0** - Syntax highlighting for code blocks
- **MDX** - Markdown with JSX components for rich blog content
- **Vercel Analytics & Speed Insights** - Performance monitoring

### Available Scripts

```bash
pnpm dev         # Start development server
pnpm build       # Build for production (includes type checking)
pnpm preview     # Preview production build
pnpm astro       # Run Astro CLI commands
pnpm astro check # TypeScript type checking (0 errors, 0 warnings)
pnpm new-post    # Interactive blog post creation
pnpm new-post:quick # Quick blog post creation (requires args)
```

### Commit Convention

This project uses [Conventional Commits](https://www.conventionalcommits.org/) for automated semantic versioning:

```bash
# Feature (minor version bump)
feat: add new interactive component
feat(components): implement CodeTasteComparison with syntax highlighting

# Bug fix (patch version bump)
fix: resolve TypeScript errors in ReviewNote component
fix(build): update deprecated substr method to slice

# Breaking change (major version bump)
feat!: redesign component API
feat(components)!: change prop structure for better TypeScript support

# Other types (no version bump)
docs: update README with component documentation
style: improve code formatting
refactor: simplify component logic
test: add unit tests for components
chore: update dependencies
```

**Release Process:**
- Commits to `main` branch trigger automatic releases
- Version numbers are automatically determined from commit messages
- Changelog is automatically generated
- GitHub releases are created with build artifacts

**PR Version Preview:**
- Pull requests automatically get comments showing version impact
- See what version bump your changes will trigger before merging
- Helps with code review and release planning

### Creating Blog Posts

#### Interactive Mode
```bash
pnpm new-post
```
This will prompt you for:
- Blog post title
- Brief description
- Tags (shows popular tag suggestions)
- Optional initial content

#### Quick Mode
```bash
pnpm new-post:quick "Blog Post Title" "Description" "tag1,tag2,tag3"
# Example:
pnpm new-post:quick "My AI Journey" "Exploring the world of AI" "AI,Machine Learning,Python"
```

Both commands will:
- Generate a URL-friendly slug from your title
- Create an MDX file in `src/content/blog/`
- Create an image directory in `public/images/blog/{slug}/`
- Add proper frontmatter with author and timestamps
- Include Callout component import
- Provide quick reference for adding images and using callouts

## 🚀 Deployment

This project automatically deploys to Vercel:

- **Production**: Pushes to `main` branch deploy to production
- **Preview**: Pull requests get preview deployments
- **Analytics**: Vercel Analytics enabled for performance tracking

## 🎨 Design System

### Color Palette

The shared colors are defined in `src/styles/global.css`. Tailwind tokens for the interactive article components remain in `tailwind.config.mjs`.

| Token | Light | Dark |
| --- | --- | --- |
| Paper | `#fffefa` | `#19171f` |
| Ink | `#1f1a2c` | `#f6f2fd` |
| Violet | `#6136c3` | `#c6a9ff` |

### Typography

Inter, Fraunces and JetBrains Mono are served locally. See [the font license](public/fonts-license.txt). Only the design system loads Noto Sans JP.

### Components

- Consistent SVG icons
- Unified card patterns
- Responsive design

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests with `pnpm build`
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details.

---

**Umai Tech** (うまい) - Where Japanese craftsmanship meets AI innovation.