# Contributing to Modern Developer Portfolio

Thank you for your interest in contributing! This document provides guidelines for contributing to this project.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [Making Changes](#making-changes)
- [Pull Request Process](#pull-request-process)
- [Style Guidelines](#style-guidelines)

## Code of Conduct

Please be respectful and considerate in all interactions. We're all here to learn and build something great together.

## Getting Started

1. **Fork** the repository
2. **Clone** your fork locally
3. **Create a branch** for your changes

```bash
git clone https://github.com/YOUR_USERNAME/portfolio.git
cd portfolio
git checkout -b feature/your-feature-name
```

## Development Setup

### Prerequisites

- Node.js 18.17 or later
- npm, pnpm, or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### Project Structure

```
portfolio/
├── app/                 # Next.js App Router pages
├── components/          # React components
│   ├── layout/         # Layout components (header, footer)
│   ├── sections/       # Page sections (hero, about, etc.)
│   ├── shared/         # Shared/reusable components
│   └── ui/             # UI primitives (button, badge, etc.)
├── config/             # Configuration files
│   └── data/           # Data files (projects, experience)
├── content/            # MDX content (blog posts)
├── lib/                # Utility functions
├── public/             # Static assets
└── types/              # TypeScript type definitions
```

## Making Changes

### Before You Start

- Check existing issues and PRs to avoid duplicate work
- For major changes, open an issue first to discuss

### Types of Contributions

- 🐛 **Bug Fixes** - Fix something that's broken
- ✨ **Features** - Add new functionality
- 📝 **Documentation** - Improve docs or comments
- 🎨 **UI/UX** - Design improvements
- ♿ **Accessibility** - Improve a11y
- ⚡ **Performance** - Optimize for speed

## Pull Request Process

1. **Update documentation** if you're changing functionality
2. **Test your changes** thoroughly
3. **Run the linter**: `npm run lint`
4. **Build successfully**: `npm run build`
5. **Write a clear PR description** explaining your changes

### PR Title Format

Use conventional commit format:

- `feat: add new animation to hero section`
- `fix: resolve mobile navigation bug`
- `docs: update README installation steps`
- `style: improve button hover states`

## Style Guidelines

### Code Style

- Use TypeScript for all new code
- Follow the existing code patterns
- Use meaningful variable and function names
- Add comments for complex logic

### Component Guidelines

```tsx
// ✅ Good - Typed, documented
interface ButtonProps {
    children: React.ReactNode;
    variant?: "primary" | "secondary";
    onClick?: () => void;
}

export function Button({ children, variant = "primary", onClick }: ButtonProps) {
    return (
        <button className={`btn btn-${variant}`} onClick={onClick}>
            {children}
        </button>
    );
}
```

### CSS/Styling

- Use Tailwind CSS utility classes
- Follow the existing design system
- Use CSS variables for theming

### Commit Messages

- Use present tense ("Add feature" not "Added feature")
- Keep the first line under 50 characters
- Reference issues when applicable

## Questions?

Feel free to open an issue if you have questions or need help getting started!

---

Thank you for contributing! 🎉
