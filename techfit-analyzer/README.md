# TechFit Analyzer - Chrome Extension

A powerful Chrome extension that helps job seekers instantly analyze their technology stack match against job requirements using AI. The extension extracts job descriptions from websites and compares them with your stored skill profile to provide detailed matching insights.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Development](#development)
- [Building](#building)
- [Project Structure](#project-structure)
- [Usage](#usage)
- [Configuration](#configuration)
- [Troubleshooting](#troubleshooting)

## 🎯 Overview

TechFit Analyzer is a Chrome extension frontend for the TechFit Analyzer platform. It provides a user-friendly interface for:

1. **Managing your tech profile** - Store and update your technology skills
2. **Analyzing job postings** - Extract job requirements directly from web pages
3. **Getting AI-powered insights** - Receive detailed skill match analysis with personalized recommendations

The extension communicates with the backend AI service to perform intelligent skill matching using Google's Generative AI.

## ✨ Features

- **Profile Management**: Easily add, edit, and manage your technology skills
- **One-Click Job Analysis**: Extract job descriptions from current webpage with a single click
- **Manual Job Input**: Paste job descriptions directly into the analyzer
- **Real-time Matching**: Get instant AI-powered analysis of your skill match
- **Detailed Insights**: View:
  - Match percentage (0-100%)
  - Skills you have that match the job
  - Missing skills required for the position
  - Personalized career advice
- **Chrome Storage Integration**: Your profile persists across browser sessions
- **Modern UI**: Beautiful, responsive design with dark theme using Tailwind CSS
- **Fast & Lightweight**: Optimized for performance

## 📦 Prerequisites

To run this project, you need:

- **Node.js**: v18.0.0 or higher
- **npm** or **pnpm**: v8.0.0 or higher (pnpm recommended)
- **Chrome Browser**: Version 88 or higher
- **Backend Service**: The TechFit Analyzer backend running on `http://localhost:3000`

## 📥 Installation

### 1. Navigate to the Project Directory

```bash
cd techfit-analyzer
```

### 2. Install Dependencies

Using pnpm (recommended):
```bash
pnpm install
```

Or using npm:
```bash
npm install
```

### 3. Ensure Backend is Running

Make sure the backend service is running at `http://localhost:3000`. See the backend README for setup instructions.

## 🚀 Development

### Start Development Server

Run the development server with hot module reloading:

```bash
pnpm run dev
```

The extension will be built to the `dist/` directory.

### Load Extension in Chrome

1. Open Chrome and go to `chrome://extensions/`
2. Enable **Developer mode** (toggle in the top right)
3. Click **Load unpacked**
4. Navigate to the `dist/` folder of this project and select it
5. The TechFit Analyzer extension should now appear in your extensions list

### Live Reloading

During development:
- Edit your source files in the `src/` directory
- The extension will rebuild automatically
- In Chrome, click the refresh icon on the TechFit Analyzer extension card, or press `Ctrl+R` on the extension popup to see changes

## 🔨 Building

### Build for Production

Compile TypeScript and create an optimized build:

```bash
pnpm run build
```

This creates a production-ready extension in the `dist/` directory.

### Preview the Build

```bash
pnpm run preview
```

This allows you to test the built extension before publishing.

## 📁 Project Structure

```
techfit-analyzer/
├── src/
│   ├── components/
│   │   ├── Analyzer.tsx          # Job analysis component
│   │   ├── Profile.tsx           # User profile/skills component
│   │   └── ui/                   # Reusable UI components
│   │       ├── badge.tsx         # Badge component
│   │       ├── button.tsx        # Button component
│   │       ├── card.tsx          # Card component
│   │       ├── tabs.tsx          # Tabs component
│   │       └── textarea.tsx      # Textarea component
│   ├── hooks/
│   │   └── useChromeStorage.ts   # Custom hook for Chrome storage
│   ├── lib/
│   │   └── utils.ts              # Utility functions
│   ├── App.tsx                   # Main application component
│   ├── content.ts                # Content script for web page parsing
│   ├── main.tsx                  # React entry point
│   ├── index.css                 # Global styles
│   └── App.css                   # App-specific styles
├── public/                       # Static assets
├── manifest.json                 # Chrome extension manifest
├── vite.config.ts               # Vite configuration
├── tailwind.config.js           # Tailwind CSS configuration
├── postcss.config.js            # PostCSS configuration
├── tsconfig.json                # TypeScript configuration
├── tsconfig.app.json            # TypeScript app configuration
├── tsconfig.node.json           # TypeScript Node configuration
├── package.json                 # Project dependencies
├── eslint.config.js             # ESLint configuration
└── README.md                    # This file
```

## 💻 Usage

### Setting Up Your Profile

1. Open the TechFit Analyzer extension
2. Click the **Profile** tab
3. Enter your skills separated by commas (e.g., "JavaScript, React, Node.js, PostgreSQL, Docker")
4. Click **Save Profile**
5. Your profile is automatically saved to Chrome storage

### Analyzing a Job

#### Option 1: Auto-Extract from Webpage
1. Navigate to a job posting page on a job board (e.g., LinkedIn, HeadHunter, Indeed)
2. Open the TechFit Analyzer extension
3. Click the **Analyzer** tab
4. Click the **Parse from page** button
5. Review the extracted job description
6. Click **Analyze** to see your skill match

#### Option 2: Manual Input
1. Open the TechFit Analyzer extension
2. Click the **Analyzer** tab
3. Paste or type the job description in the text area
4. Click **Analyze** to get your skill match results

### Understanding Results

After analysis, you'll see:

- **Match Percentage**: How well your skills align with the job (0-100%)
- **Found Skills**: Your skills that match the job requirements
- **Missing Skills**: Key skills required that you should develop
- **Advice**: Personalized recommendation for improving your match

## ⚙️ Configuration

### Backend URL

By default, the extension connects to `http://localhost:3000`. To change this:

1. Open `src/components/Analyzer.tsx`
2. Find the axios instance or API calls
3. Update the base URL as needed

### Chrome Permissions

The extension requires these permissions (defined in `manifest.json`):
- **storage**: To save your profile data
- **tabs**: To access the current tab information
- **activeTab**: To interact with the active tab
- **host_permissions**: To access localhost for the backend service

### Adding New Permissions

If you need additional permissions:

1. Edit `manifest.json`
2. Add to `permissions` array (for general permissions)
3. Add to `host_permissions` array (for site-specific access)
4. Rebuild and reload the extension

## 🧪 Code Quality

### Linting

Run ESLint to check code quality:

```bash
pnpm run lint
```

This checks all `.ts`, `.tsx`, `.js`, and `.jsx` files.

### TypeScript

The project uses TypeScript for type safety. TypeScript is automatically checked during build.

## 📚 Technologies Used

- **React 19**: UI framework
- **TypeScript**: Type-safe JavaScript
- **Vite**: Fast build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework
- **Radix UI**: Unstyled, accessible components
- **Axios**: HTTP client for API calls
- **CRXJS**: Chrome extension build tool
- **Lucide React**: Icon library

## 🐛 Troubleshooting

### Issue: Extension doesn't load in Chrome

**Solution**:
1. Verify you're in Developer mode (`chrome://extensions/`)
2. Make sure you built the project (`pnpm run build`)
3. Try clicking **Remove** and then **Load unpacked** again
4. Check the console for errors

### Issue: "Cannot parse job description" error

**Solution**:
1. Make sure you're on a page that has job description text
2. Try manually copying and pasting the job description
3. Verify that the page structure matches the content script's query selector

### Issue: "Failed to connect to backend" error

**Solution**:
1. Verify the backend service is running on `http://localhost:3000`
2. Check that there are no CORS errors in browser console
3. Ensure the backend's `.env` file has `GEMINI_API_KEY` configured
4. Check network connectivity

### Issue: Profile data not persisting

**Solution**:
1. Verify Chrome storage permission is granted
2. Try clearing extension data and re-adding profile
3. Check browser console for storage errors
4. Ensure you clicked "Save Profile" button

### Issue: Hot reload not working in development

**Solution**:
1. Make sure `pnpm run dev` is running
2. Manually reload the extension in `chrome://extensions/`
3. Check that the `dist/` folder is being updated
4. Try restarting the dev server

### Issue: TypeScript errors during build

**Solution**:
```bash
# Clear cache and rebuild
rm -rf dist node_modules pnpm-lock.yaml
pnpm install
pnpm run build
```

## 📝 Development Tips

### Creating New Components

1. Create `.tsx` files in `src/components/`
2. Use existing UI components from `src/components/ui/`
3. Follow the naming convention: `ComponentName.tsx`
4. Export as named export

### Adding Hooks

1. Create `.ts` files in `src/hooks/`
2. Follow the naming convention: `useHookName.ts`
3. Export as named export

### Chrome APIs

The extension has access to Chrome APIs:

```typescript
// Access current tab
chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  // Use tabs[0]
});

// Send messages to content script
chrome.tabs.sendMessage(tabId, { action: 'PARSE_VACANCY' }, (response) => {
  // Use response
});

// Store data
chrome.storage.local.set({ key: value });
chrome.storage.local.get(['key'], (result) => {
  // Use result.key
});
```

## 📚 Additional Resources

- [Chrome Extensions Documentation](https://developer.chrome.com/docs/extensions/)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Vite Documentation](https://vitejs.dev/)
- [CRXJS Documentation](https://crxjs.dev/)

## 📝 License

This project is proprietary and confidential.

## 🤝 Contributing

For contributions or issues, please contact the development team.

---

**Last Updated**: April 2026

For questions or support, please refer to the backend README or contact the development team.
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
