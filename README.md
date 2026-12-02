# MediCare+

MediCare+ is a healthcare web application for medication management, health
reports, nurse hiring, and role-based dashboards.

## Repository structure

```text
Medicare-Plus-V1/
├── frontend/              React, TypeScript, Vite and Tailwind application
│   ├── public/            Static assets
│   ├── src/
│   │   ├── components/    Shared layout, theme and UI components
│   │   ├── config/        Navigation and route configuration
│   │   ├── lib/           Shared utilities
│   │   ├── pages/         Route-level screens
│   │   └── utils/         Feature utilities
│   └── package.json       Frontend dependencies and commands
├── backend/               Reserved for the future backend API
├── .claude/               Project-local development skills
└── README.md              Project overview
```

## Run the frontend

```bash
cd frontend
npm install
npm run dev
```

The development server runs at `http://localhost:8080`.

## Frontend commands

Run these commands from `frontend/`:

```bash
npm run dev        # Start the development server
npm run typecheck  # Check TypeScript
npm test           # Run tests
npm run build      # Create the production build
npm run format.fix # Format the frontend
```

## Backend status

There is currently no backend implementation. The application uses local mock
data and browser APIs. Add future server code, database configuration, API
routes, and backend tests inside `backend/`.
