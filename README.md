# Mini Time Tracker

A simple time tracking application with a NestJS backend and Next.js frontend.

## Tech Stack

- **Frontend**: Next.js 14 + React + TypeScript + shadcn/ui + Tailwind CSS
- **Backend**: NestJS + TypeScript
- **Database**: SQLite + Prisma ORM
- **Validation**: class-validator (backend), Zod (frontend)

## Project Structure

```
time_tracker/
├── backend/                    # NestJS Backend
│   ├── src/
│   │   ├── main.ts
│   │   ├── app.module.ts
│   │   ├── time-entries/       # Time entries module
│   │   │   ├── time-entries.module.ts
│   │   │   ├── time-entries.controller.ts
│   │   │   ├── time-entries.service.ts
│   │   │   └── dto/
│   │   └── prisma/             # Prisma service
│   └── prisma/
│       └── schema.prisma
│
├── frontend/                   # Next.js Frontend
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   │   ├── TimeEntryForm.tsx
│   │   │   ├── EntryHistory.tsx
│   │   │   └── DayGroup.tsx
│   │   ├── lib/
│   │   │   ├── api.ts
│   │   │   └── utils.ts
│   │   └── types/
│
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Backend Setup

```bash
cd backend
npm install
npx prisma migrate dev
npm run start:dev
```

The backend runs on http://localhost:3001

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on http://localhost:3000

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/time-entries` | Get all entries with totals |
| POST | `/api/time-entries` | Create a new time entry |

### Request/Response Examples

**POST /api/time-entries**

Request:
```json
{
  "date": "2024-01-15",
  "project": "Viso Internal",
  "hours": 4.5,
  "description": "Working on feature X"
}
```

Response:
```json
{
  "id": 1,
  "date": "2024-01-15T00:00:00.000Z",
  "project": "Viso Internal",
  "hours": 4.5,
  "description": "Working on feature X",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

**GET /api/time-entries**

Response:
```json
{
  "entries": [...],
  "totals": {
    "byDate": {
      "2024-01-15": 8.5,
      "2024-01-14": 7.0
    },
    "grandTotal": 15.5
  }
}
```

## Features

- Log time entries with date, project, hours, and description
- View time history grouped by date
- See daily totals and grand total
- Validation prevents more than 24 hours per day
- Responsive design

## Available Projects

- Viso Internal
- Client A
- Client B
- Personal Development

## Validation Rules

- Date is required
- Project is required
- Hours must be between 0.01 and 24
- Description is required
- Total hours per day cannot exceed 24

## Development

### Backend Commands

```bash
npm run start:dev     # Start in development mode
npm run build         # Build for production
npm run start:prod    # Start in production mode
```

### Frontend Commands

```bash
npm run dev           # Start in development mode
npm run build         # Build for production
npm run start         # Start production server
```

### Database Commands

```bash
npx prisma migrate dev    # Run migrations
npx prisma studio         # Open Prisma Studio
npx prisma generate       # Regenerate client
```
