# DevSphere

DevSphere is a modern full-stack blogging platform.

## Starting the Project

### Database Configuration
Before starting the backend, make sure you configure your Postgres `DATABASE_URL` in `d:\DevSphere\backend\prisma.config.ts` (if using Prisma v7 setup) or via an `.env` file containing `DATABASE_URL=postgresql://user:password@localhost:5432/devsphere`.

Apply the database schema:
```bash
cd d:\DevSphere\backend
npx prisma db push
```

### Backend Setup
1. CD into the `backend` directory.
2. Start the NestJS backend API (which runs on port 3001):
```bash
cd d:\DevSphere\backend
npm run start:dev
```

### Frontend Setup
1. CD into the `frontend` directory.
2. Start the Next.js App Router (which runs on port 3000):
```bash
cd d:\DevSphere\frontend
npm run dev
```

### Usage
- Open your browser to `http://localhost:3000`.
- The frontend will directly use the backend endpoints accessible via `http://localhost:3001`.
- The database schema, constraints, duplicate-likes protection, pagination, and interactions are ready!
