# Kanban Frontend

A modern Kanban board application built with Next.js, React, and TypeScript.

## Features

- Single board with 5 renamable columns
- Drag-and-drop cards between columns
- Add and delete cards with title and details
- Clean, professional UI with custom color scheme
- Fully typed with TypeScript
- Comprehensive unit and integration tests

## Tech Stack

- Next.js 16+ (App Router, client-rendered)
- React 19+
- TypeScript 5+
- Tailwind CSS 4
- dnd-kit for drag-and-drop
- Zustand for state management
- Vitest for unit testing
- Playwright for integration testing

## Setup

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open http://localhost:3000 to view the app.

## Testing

Run unit tests:

```bash
npm run test
```

Run unit tests with UI:

```bash
npm run test:ui
```

Run integration tests:

```bash
npm run test:e2e
```

Run integration tests with UI:

```bash
npm run test:e2e:ui
```

## Building

Build for production:

```bash
npm run build
npm run start
```

## Linting

Check code quality:

```bash
npm run lint
```

## Project Structure

```
src/
  app/          - Next.js App Router pages
  components/   - React components
  hooks/        - Custom hooks (Zustand store)
  types/        - TypeScript type definitions
  data/         - Dummy data and fixtures
tests/
  unit/         - Unit tests
  e2e/          - Integration tests
```

## Color Scheme

- Accent Yellow: #ecad0a
- Blue Primary: #209dd7
- Purple Secondary: #753991
- Navy Dark: #032147
- Text Gray: #888888
