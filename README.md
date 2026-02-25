# Kraftbase Assignment

A modern, responsive landing page built with React, TypeScript, and Tailwind CSS. This project implements a sleek user interface equipped with advanced CSS gradients, modern component structures, and fully responsive layouts.

## Features

- **React & TypeScript**: Robust component architecture and rigorous type safety.
- **Vite Build Tool**: Blazing fast Hot Module Replacement (HMR) and highly optimized production builds.
- **Tailwind CSS**: Utility-first styling, featuring custom theme configurations and aesthetic design tokens.
- **Lucide React**: Clean, consistent, and customizable SVG iconography.
- **Fully Responsive Desktop-First Design**: Carefully optimized spanning across multiple device viewports.

## Prerequisites

Ensure you have the following installed on your local development environment:

- [Node.js](https://nodejs.org/) (v18.0.0 or higher recommended)
- [npm](https://www.npmjs.com/) (typically included with Node.js)

## Installation & Setup

Follow these steps to get the project running locally:

1. **Clone the repository:**

   ```bash
   git clone <repository-url>
   cd kraftbase-assigment
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   _The application will instantly launch and be accessible at `http://localhost:5173`._

## Building for Production

To generate an optimized, deeply-minified production build, run:

```bash
npm run build
```

This command will output the final static assets into the `dist/` directory, which can then be seamlessly deployed to hosting platforms like Vercel, Netlify, or AWS.

## Project Structure

- `src/components/` - Reusable, modular React UI components (e.g., `button.tsx`, `hero.tsx`, `heading.tsx`)
- `src/pages/` - Main application views and page-level layouts
- `src/assets/` - Static media files, SVGs, and images
- `src/index.css` - Global CSS file with Tailwind directives, typography imports, and custom utility definitions

