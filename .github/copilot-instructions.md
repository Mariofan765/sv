# Copilot Instructions for Wedding Invitation Site

## Project Overview

This is a wedding invitation website for Алексей & Анна, scheduled for July 31, 2027. The site is built with React and Vite, featuring a component-based architecture where each section of the wedding page is implemented as an independent React component.

## Build, Test, and Lint Commands

### Development
```bash
npm run dev          # Start development server with HMR (http://localhost:5173)
```

### Production
```bash
npm run build        # Build for production
npm run preview      # Preview production build locally
```

### Quality Tools
```bash
npm run lint         # Run ESLint on the project
```

### Docker Deployment
```bash
docker compose up -d --build    # Build and start containers
docker compose ps               # Check container status
docker compose logs -f web      # View application logs
docker compose down             # Stop and remove containers
docker compose build --no-cache # Rebuild with fresh dependencies
```

## Architecture

### Component Structure

The application follows a single-page architecture with the following component hierarchy:

```
src/
├── main.jsx                    # React root with StrictMode
├── App.jsx                     # Main app container with countdown timer
├── App.css                     # Global app styles
├── index.css                   # Base CSS reset and utilities
└── components/                 # Section components (most currently commented out)
    ├── Navbar.jsx              # Navigation menu
    ├── HeroCard.jsx            # Hero invitation card
    ├── Intro.jsx               # Welcome message section
    ├── Timeline.jsx            # Relationship timeline with photos
    ├── Details.jsx             # Wedding details (calendar, countdown, schedule)
    ├── Gift.jsx                # Gift suggestions section
    ├── DressCode.jsx           # Dress code with color palette
    ├── RSVP.jsx               # Guest registration form
    ├── Contact.jsx            # Couple contact cards
    └── Footer.jsx             # Page footer
```

### Data Flow

- **App.jsx** manages the countdown timer state and passes time values to `Details` component
- All other components are currently commented out in `App.jsx`, leaving only `HeroCard` active
- Components receive props where needed (e.g., `countdownDays` prop to `Details`)

### Build Pipeline

The Dockerfile uses a multi-stage build:
1. **Builder stage**: Installs dependencies, builds production bundle
2. **Nginx stage**: Serves the built static files with custom nginx configuration

## Key Conventions

### Component Naming

Components follow a consistent naming pattern based on their purpose:
- `HeroCard` - Main invitation card
- `Timeline` - Relationship history section
- `RSVP` - Guest registration form
- `DressCode` - Attire guidelines
- `Contact` - Couple contact information

### Form Handling

The RSVP form uses inline event handlers with `e.preventDefault()` to handle submissions client-side:

```jsx
<form onSubmit={(e) => e.preventDefault()} className="rsvp-form">
  {/* Form fields */}
</form>
```

### CSS Organization

- Global styles in `index.css` and `App.css`
- Component-specific styles in `<ComponentName>.css` files
- Separate medieval-themed styles in `medieval-styles.css`

### State Management

Simple React `useState` for local component state:
- Countdown timer in `App.jsx` uses `useEffect` with `setInterval`
- Form state is handled via controlled inputs where needed

### Deployment Configuration

The project uses Nginx as a static file server with custom configuration in `nginx.conf`. Docker Compose orchestrates the build and deployment process.

## Notes for Future Development

- The current `App.jsx` has most components commented out
- Components follow a consistent JSX structure with CSS imports
- Form fields use appropriate HTML5 validation attributes (`required`, `type="tel"`, etc.)
- Privacy notice is included on RSVP form ("Ответ увидят только Алексей и Анна")
