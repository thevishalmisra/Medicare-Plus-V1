# MediCare+ repository guide

## Project layout

- `frontend/`: React 18, TypeScript, Vite and Tailwind application.
- `backend/`: reserved for the future server and database implementation.
- `.claude/`: project-local development skills.

Keep browser code and UI dependencies inside `frontend/`. Keep future API,
authentication, database, and server code inside `backend/`.

## Frontend architecture

- `frontend/src/App.tsx`: application providers and route definitions.
- `frontend/src/pages/`: route-level screens.
- `frontend/src/components/layout/`: shared page layout components.
- `frontend/src/components/theme/`: theme state and controls.
- `frontend/src/components/ui/`: reusable UI primitives.
- `frontend/src/config/`: centralized configuration and navigation.
- `frontend/src/lib/`: generic shared utilities.
- `frontend/src/utils/`: feature-specific utilities.

Use the `@/` alias for imports rooted at `frontend/src/`.

## Frontend commands

Run commands from `frontend/`:

```bash
npm run dev
npm run typecheck
npm test
npm run build
npm run format.fix
```

Before completing frontend changes, run type-checking, tests, and a production
build. Add only components and packages that are actively used.
