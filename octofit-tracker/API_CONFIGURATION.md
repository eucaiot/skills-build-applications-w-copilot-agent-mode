# Octofit Tracker - API Configuration Guide

## Overview

The Octofit Tracker application is configured to work seamlessly in both **GitHub Codespaces** and **localhost** environments.

## API Configuration

### Backend (Node.js/Express)

**Port:** 8000

**Base URL Logic:**
- In **Codespaces**: `https://$CODESPACE_NAME-8000.app.github.dev`
- In **Localhost**: `http://localhost:8000`

The backend automatically detects the environment by checking the `CODESPACE_NAME` environment variable.

**File:** [backend/src/index.ts](../backend/src/index.ts)

```typescript
const codespaceName = process.env.CODESPACE_NAME;
const apiBaseUrl = codespaceName
  ? `https://${codespaceName}-8000.app.github.dev`
  : `http://localhost:${port}`;
```

### Frontend (React + Vite)

**Port:** 5173

The frontend uses an API client utility that mirrors the backend's environment detection logic.

**File:** [frontend/src/utils/api.ts](../src/utils/api.ts)

```typescript
const codespaceName = process.env.VITE_CODESPACE_NAME;

if (codespaceName) {
  return `https://${codespaceName}-8000.app.github.dev`;
}

return 'http://localhost:8000';
```

## Available API Endpoints

### Configuration
- **GET** `/api/config` - Returns API base URL, port, and environment

### Users
- **GET** `/api/users/` - Fetch all users

```bash
curl http://localhost:8000/api/users/
```

Response:
```json
{
  "users": [
    {
      "_id": "...",
      "name": "Mia",
      "email": "mia@example.com",
      "role": "athlete"
    }
  ]
}
```

### Activities
- **GET** `/api/activities/` - Fetch all activities

```bash
curl http://localhost:8000/api/activities/
```

Response:
```json
{
  "activities": [
    {
      "_id": "...",
      "userId": { "_id": "...", "name": "Avery", "role": "athlete" },
      "type": "cycle",
      "distanceKm": 22.5,
      "durationMin": 75
    }
  ]
}
```

### Teams
- **GET** `/api/teams/` - Fetch all teams

### Leaderboard
- **GET** `/api/leaderboard/` - Fetch leaderboard rankings

### Workouts
- **GET** `/api/workouts/` - Fetch all workouts

## Testing the API

### Prerequisites
1. MongoDB must be running: `ps aux | grep mongod`
2. Backend must be running: `npm run dev` in the backend directory

### Test Commands

**Health Check:**
```bash
curl http://localhost:8000/health
```

**Users Endpoint:**
```bash
curl -s http://localhost:8000/api/users/ | jq .
```

**Activities Endpoint:**
```bash
curl -s http://localhost:8000/api/activities/ | jq .
```

**Configuration Endpoint (shows API base URL):**
```bash
curl -s http://localhost:8000/api/config | jq .
```

## Development Workflow

### 1. Start MongoDB
```bash
ps aux | grep mongod  # Check if running
```

### 2. Build and Start Backend
```bash
cd octofit-tracker/backend
npm run build
npm run dev  # or: node dist/index.js
```

### 3. Start Frontend
```bash
cd octofit-tracker/frontend
npm run dev
```

### 4. Access the Application
- **Codespaces:** `https://$CODESPACE_NAME-5173.app.github.dev`
- **Localhost:** `http://localhost:5173`

## Environment Variables

### Backend
- `PORT` - Server port (default: 8000)
- `CODESPACE_NAME` - Automatically set in Codespaces environment
- `MONGODB_URI` - MongoDB connection string (default: `mongodb://127.0.0.1:27017/octofit_db`)
- `NODE_ENV` - Environment (development/production)

### Frontend (Vite)
- `VITE_CODESPACE_NAME` - Passed from `CODESPACE_NAME` environment variable during build

## Deployment Notes

- The backend automatically uses the Codespaces URL format when deployed to GitHub Codespaces
- The frontend build process captures the `CODESPACE_NAME` at build time
- Both tiers use the same port forwarding configuration (8000 for backend, 5173 for frontend)
- The API base URL is configurable and detected at runtime for the backend

## Troubleshooting

**Issue:** Frontend can't reach backend
- **Solution:** Verify `CODESPACE_NAME` is set: `echo $CODESPACE_NAME`
- **Solution:** Check backend is running on port 8000: `lsof -i :8000`
- **Solution:** Test endpoint directly: `curl http://localhost:8000/api/users/`

**Issue:** MongoDB connection error
- **Solution:** Check MongoDB is running: `ps aux | grep mongod`
- **Solution:** Verify connection string: `echo $MONGODB_URI`

**Issue:** API returns empty results
- **Solution:** Seed database: `cd backend && npm run seed`
