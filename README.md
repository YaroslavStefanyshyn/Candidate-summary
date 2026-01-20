# Candidate Summary Module

A production-ready React component that displays candidate profile summaries for recruiters and hiring managers.

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
npm install
```

### Environment Setup

Copy the example environment file and add your API key:

```bash
cp .env.example .env
```

Edit `.env` and set your auth key:

```
VITE_AUTH_KEY=your_auth_key_here
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

```bash
npm run build
```

### Linting & Formatting

```bash
npm run check      # Check for issues
npm run check:fix  # Auto-fix issues
npm run knip       # Check for unused code
```

## Architecture

### Project Structure

```
src/
├── app/                    # Application setup
│   └── providers/          # React context providers
├── features/               # Feature modules (FSD approach)
│   └── candidateSummary/
│       ├── api/            # Data fetching hooks
│       ├── model/          # Types and mappers
│       └── ui/             # Components
│           └── components/ # Sub-components
└── shared/                 # Shared utilities
    ├── api/                # HTTP client
    ├── config/             # Environment configuration
    ├── theme/              # Design system tokens & MUI theme
    └── ui/                 # Reusable UI components
        └── styled/         # Styled components
```

### Design Decisions

**Feature-Sliced Design (FSD)**  
Organized code by feature rather than type. Each feature is self-contained with its own API, models, and UI. This scales well as the codebase grows and makes it easy to understand what code belongs together.

**Design System Approach**  
- Design tokens (`shared/theme/tokens.ts`) define colors, spacing, typography
- MUI theme extends the palette with custom tokens (`accent`, `border`)
- Styled components encapsulate common patterns (`StyledChip`, `HighlightedTitle`)
- Components reference theme values instead of hardcoded colors

**React Query for Server State**  
Chosen for its caching, background refetching, and loading/error states. Separates server state from UI state cleanly.

**Environment Validation**  
Runtime validation of environment variables at startup prevents silent failures from missing configuration.

### Trade-offs

**No Unit Tests**  
Skipped due to time constraints. Would add Vitest + React Testing Library for component and hook testing.

**Limited Error Handling**  
Basic error states implemented. Production would need retry logic, error boundaries per section, and error reporting.

**No Internationalization**  
Strings are hardcoded in English. Would add i18n library for multi-language support.

**Skeleton Loader**  
Uses generic skeleton. Could be refined to match exact component dimensions for less layout shift.

**No Storybook**  
Would add Storybook for component documentation and visual testing in a real project.

## Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Material UI** - Component library
- **React Query** - Server state management
- **Axios** - HTTP client
- **Biome** - Linting and formatting
