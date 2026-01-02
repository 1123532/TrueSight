# TrueSight - Deepfake & Fake Profile Detection Suite

## Overview
TrueSight is an AI-powered security application that helps users identify deepfakes and analyze social media profiles for authenticity. It uses advanced AI (OpenAI GPT-4o) to analyze images for signs of AI generation and evaluate social media profile data for indicators of fake accounts.

## Features
- **Deepfake Detection**: Upload images to analyze if they're real or AI-generated
- **Fake Profile Analysis**: Enter social media profile data to detect potential fake accounts
- **Analysis History**: View past analyses in a historical record
- **Dark/Light Mode**: Toggle between themes for comfortable viewing

## Tech Stack
- **Frontend**: React, TypeScript, Tailwind CSS, shadcn/ui components
- **Backend**: Express.js, TypeScript
- **AI Integration**: OpenAI GPT-4o via Replit AI Integrations
- **State Management**: TanStack React Query
- **Routing**: wouter

## Project Structure
```
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   │   ├── ui/         # shadcn/ui components
│   │   │   ├── app-sidebar.tsx
│   │   │   └── theme-toggle.tsx
│   │   ├── pages/          # Page components
│   │   │   ├── home.tsx        # Landing page
│   │   │   ├── deepfake.tsx    # Deepfake detector
│   │   │   ├── profile.tsx     # Profile analyzer
│   │   │   ├── history.tsx     # Analysis history
│   │   │   └── not-found.tsx
│   │   ├── App.tsx         # Main app with routing
│   │   └── index.css       # Global styles
│   └── index.html
├── server/                 # Backend Express application
│   ├── routes.ts           # API endpoints
│   ├── storage.ts          # In-memory data storage
│   └── index.ts            # Server entry point
├── shared/                 # Shared types and schemas
│   └── schema.ts           # Zod schemas and TypeScript types
└── design_guidelines.md    # UI/UX design guidelines
```

## API Endpoints
- `POST /api/analyze-deepfake` - Analyze an image for deepfake detection
  - Body: `{ imageData: string }` (base64 encoded image)
  - Returns: DeepfakeAnalysis object with verdict and confidence score

- `POST /api/analyze-profile` - Analyze a social media profile
  - Body: ProfileInput object (platform, username, follower counts, etc.)
  - Returns: ProfileAnalysis object with risk score and detailed analysis

- `GET /api/history` - Get analysis history
  - Returns: Object with arrays of past deepfake and profile analyses

## Running the Application
The application runs on port 5000. Use `npm run dev` to start the development server.

## Environment Variables
The application uses Replit AI Integrations for OpenAI access:
- `AI_INTEGRATIONS_OPENAI_API_KEY` - Automatically configured
- `AI_INTEGRATIONS_OPENAI_BASE_URL` - Automatically configured

## Design Patterns
- Uses shadcn/ui sidebar for navigation
- Responsive design with mobile-friendly layouts
- Loading states with skeleton/spinner components
- Error handling with user-friendly messages
- Form validation with react-hook-form and Zod

## Recent Changes
- Initial implementation of Deepfake & Fake Profile Detection application
- Created landing page with feature overview
- Implemented image upload and AI-based deepfake analysis
- Built comprehensive profile analysis form with multiple metrics
- Added analysis history page
- Implemented dark/light theme toggle
