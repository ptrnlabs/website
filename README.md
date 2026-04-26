# PTRN Labs - Reclaim Landing Page

A premium, production-quality landing page for PTRN Labs' Reclaim supplement, built with React, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- **Premium Design**: Clean, minimal aesthetic inspired by Apple, WHOOP, and high-end wellness brands
- **Mobile Responsive**: Excellent mobile experience with desktop-first approach
- **Smooth Animations**: Tasteful Framer Motion animations for section entrances and interactions
- **Email Collection**: Simple form for early access signups
- **Accessibility**: Semantic HTML, proper contrast, and keyboard navigation
- **Performance**: Optimized React components with reusable sections

## Tech Stack

- **React 19** with TypeScript
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Lucide React** for icons
- **Vite** for build tooling

## Color Palette

- Background: Warm off-white (#F5F2EA)
- Dark sections: Charcoal (#111111)
- Primary text: Near black (#111111)
- Secondary text: Muted gray (#5F5F5F)
- Accent: Muted gold (#A7865E)

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── App.tsx          # Main landing page component
├── index.css        # Global styles and Tailwind imports
├── main.tsx         # React entry point
└── assets/          # Static assets

public/              # Public assets
tailwind.config.js   # Tailwind configuration
postcss.config.js    # PostCSS configuration
```

## Components

The landing page is built with reusable React components:

- `Section` - Layout container with padding
- `Eyebrow` - Small uppercase section labels
- `Headline` - Large section headings
- `Subheadline` - Supporting text
- `Card` - Content cards with consistent styling
- `AnimatedSection` - Sections with entrance animations

## Content Sections

1. **Header** - Sticky navigation with brand and CTA
2. **Hero** - Main value proposition with product mockup
3. **Problem** - The challenge modern life presents
4. **Insight** - Understanding behavior as a system
5. **Product** - Reclaim supplement details and ingredients
6. **How It Works** - 3-step process explanation
7. **Emotional Payoff** - Outcome and benefits
8. **Early Access** - Email collection form
9. **Footer** - Brand information and legal disclaimer

## Deployment

The app can be deployed to any static hosting service like Vercel, Netlify, or GitHub Pages. The build output is in the `dist/` directory.

```bash
npm run build
```

## Notes

- Email form is currently a stub - integrate with your preferred email service
- Product images are placeholder - replace with actual assets
- FDA disclaimer included as required for supplement products
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
