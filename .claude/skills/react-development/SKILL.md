---
name: react-development
description: Follow this skill when developing, refactoring, debugging, or reviewing React and TypeScript code in the AuroraBank client application.
---

# AuroraBank React Development Guidelines

## 1. Project Architecture

Follow the existing client architecture.

- Feature pages must be organized under `src/pages/<Feature>/<Step>/index.tsx`.
- Feature-specific hooks belong in `src/pages/<Feature>/hooks/`.
- Feature-specific Zod schemas belong in `src/pages/<Feature>/schema/`.
- Shared feature types belong in `src/pages/<Feature>/types.ts`.
- Reusable UI components belong in the appropriate `src/components/` directory.
- API request functions belong in `src/services/<name>Service/index.ts`.
- React Query mutation hooks belong in `src/mutations/`.
- Shared utilities belong in `src/utils/`.

Before creating new files or folders, inspect the existing structure and follow its conventions.
Do not introduce a new architectural pattern without a clear reason.


## 2. State Management and Data Fetching

### Local State
- Use React's useState and useRef for component-level UI state.

### Server State
- Use TanStack Query for server-state management when appropriate.
- Use useMutation for API operations that create, update, or delete data.
- Use useQuery for fetching and caching server data.
- Before implementing a new query, inspect `src/queries/queryKeys.ts`.
- Reuse QUERY_KEYS from src/queries/queryKeys.ts.
- Do not create duplicate query keys.
- Keep API request logic inside services and mutation/query hooks.

### Global State
- Redux Toolkit is installed but is not currently used.
- Do not introduce Redux automatically.
- Use Redux Toolkit when state must be shared across multiple unrelated features and simpler approaches are insufficient.
- Follow the existing Redux architecture if it is introduced.


## 3. Routing

- Use React Router v7 for client-side navigation.
- Follow the existing routing structure.
- As routing grows, prefer a centralized route configuration.
- Introduce nested routes, layouts, and protected routes when required.
- Do not hardcode navigation logic across unrelated components.
- Use Link or NavLink for navigation links.
- Use useNavigate for programmatic navigation.
- Use route parameters when pages depend on dynamic resource identifiers.
- Use nested routes and layouts when features require shared page structures.
- Keep route configuration scalable as new features are introduced.
- Do not introduce another routing library.
- Before changing routes, inspect the existing App.tsx routing configuration.