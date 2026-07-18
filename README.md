# EpicFrame

Event management platform with a React (Vite) frontend and an Express/MongoDB backend, supporting event registration, agendas, venues, sponsors, and messaging.

## Project structure

```
backend/    Express API (Node.js, MongoDB via Mongoose)
frontend/   React app (Vite)
```

## Prerequisites

- [Node.js](https://nodejs.org/) 18+ and npm
- A MongoDB connection string (local MongoDB instance or a hosted cluster such as MongoDB Atlas)

## Backend setup

```bash
cd backend
npm install
```

Create a `backend/.env` file with:

```
PORT=8000
MONGO_URI=<your MongoDB connection string>
JWT_SECRET=<a secret string for signing JWTs>
JWT_EXPIRES_IN=<e.g. 7d>
```

Run the backend:

```bash
npm run dev    # nodemon, auto-restarts on changes
# or
npm start      # plain node
```

The API starts at `http://localhost:8000` (or your `PORT`) once MongoDB connects successfully.

## Frontend setup

```bash
cd frontend
npm install
```

Create a `frontend/.env` file with:

```
VITE_API_URL=http://localhost:8000
```

Run the frontend:

```bash
npm run dev
```

The app starts at `http://localhost:5173` by default.

> The backend's CORS config currently allows requests from `http://localhost:5173` — update `backend/index.js` if you run the frontend on a different port.

## Available scripts

**Backend** (`backend/package.json`)
- `npm run dev` — start with nodemon
- `npm start` — start with node

**Frontend** (`frontend/package.json`)
- `npm run dev` — start Vite dev server
- `npm run build` — production build
- `npm run preview` — preview production build
- `npm run lint` — run ESLint
