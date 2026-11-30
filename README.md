# Recipe App

A single-page web application for browsing recipes, creating recipes, authenticating users, managing a user-specific list of favorite recipes, theme swap and navigating protected routes.

## Subject Area

A recipe catalog featuring detailed dish views (ingredients, step-by-step instructions, preparation and cooking time, calories, tags, cuisine, and difficulty level), filtering by tags, sorting by name, user authentication, and a personal favorites list (`favorites`) scoped to the active user's ID.

## Launch Instructions 

### 1. Install Dependencies

```bash
npm install
```

### 2. Add .env file
Rename `.env.example` file to `.env` and in field `VITE_API_URL` paste link to DUMMYJSON API, `https://dummyjson.com/`

### 3. Run Application
```bash
npm run dev
```

### 4. Logging In

For logging in, use any valid `username` and `password` from the DummyJSON `auth` API

Examples:

- **Username:** `emilys` | **Password:** `emilyspass`
- **Username:** `michaelw` | **Password:** `michaelwpass`

## Deployed Version

- **Live Demo:** https://recipe-app-six-delta-90.vercel.app

## Architecture

This application using type-first architecture, where each element is separated depending on its type.

### Project Structure

```
src/
├── api/            # HTTP-client for sending HTTP requests
├── components/     # UI-components
├── hooks/          # custom hooks
├── layouts/        # layout for header
├── pages/          # pages built from components
├── queries/        # query-hooks for server state
├── repositories/   # repositories for API-endpoints
├── routes/         # routes config
├── schemas/        # zod schema validations
├── store/          # client state stores
├── types/          # types of data
└── utils/          # supporting functions
```

## Client and Server states

### Client state
Client state includes data which stores client data in browser. Client state is described in `/store` folder using `Zustand`

### Server state
Server state includes data which belongs to server and external APIs. Server state is described in `/queries` folder using `TanStack Queries`
