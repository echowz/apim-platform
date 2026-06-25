# API Management Platform

A full-featured API management platform prototype for monitoring, managing, and testing APIs. Built with React 19, TypeScript 6, and Vite 8.

## Features

- **Dashboard** — Real-time API metrics including total APIs, active mock servers, requests today, and success rate
- **API Catalog** — Searchable, filterable, paginated list of all registered APIs
- **API Detail View** — Overview, endpoint listing with method badges, parameter tables, response schemas, and mock server toggle
- **API Editor** — Full create/edit workflow for APIs with basic info, endpoints, parameters, and response schemas
- **Request Logs** — Filterable log viewer with detail panel for individual request inspection
- **Mock Server** — Per-API mock server toggle with visual status indicators

## Tech Stack

- **React 19** with TypeScript 6
- **Vite 8** for build tooling
- **Tailwind CSS** for styling
- **TanStack React Query** for server state management
- **Zustand** for client state management
- **React Router v6** for routing
- **MSW** for API mocking in tests
- **Vitest** + **Testing Library** for testing

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Install

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Run Tests

```bash
npm test
```

### Run Tests in Watch Mode

```bash
npm run test:watch
```

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Screenshots

*(Add screenshots here)*
