# Talent System – Candidate Biodata Management

A full-stack web application for managing candidate biodata with admin and user roles.
Built using **Node.js (Express + Prisma + PostgreSQL)** for backend and **React + TypeScript + Vite + Bootstrap 5** for frontend.
Implements **Clean Architecture** and supports **JWT authentication**, **role-based authorization**, and **Swagger API documentation**.

---

## 📂 Project Structure

```
├── backend/      # Express + Prisma + PostgreSQL API
└── frontend/     # React + TypeScript + Vite + Bootstrap 5 (Clean Architecture)
```

---

## 🚀 Features

### 🧩 Backend

* User Authentication (Register, Login, JWT)
* Role-based Access Control (Admin/User)
* Biodata Management (Create, Read, Update, Delete)
* Position Management (Admin only)
* Dashboard Statistics (Admin only)
* Input Validation using `express-validator`
* API Documentation using Swagger UI
* Seed Admin User Script
* Prisma ORM with PostgreSQL
* Centralized API Response Format

### 💻 Frontend

* React + TypeScript with Clean Architecture
* Bootstrap 5 and React-Bootstrap for UI
* React Router v7 for Routing
* React Hook Form + Zod for Validation
* Axios for API calls
* Toast notifications
* Inversify for Dependency Injection
* Modular layers:

  * `core/` (Entities, Repositories, UseCases)
  * `data/` (API & Repository Implementations)
  * `presentation/` (UI Components, Pages, Routes, Layouts)
  * `di/` (Dependency Injection Container)

---

## ⚙️ Tech Stack

| Layer             | Technology                                   |
| ----------------- | -------------------------------------------- |
| **Frontend**      | React 19, TypeScript, Vite, Bootstrap 5      |
| **Backend**       | Node.js, Express, Prisma, PostgreSQL         |
| **Database**      | PostgreSQL (with Prisma ORM)                 |
| **Auth**          | JWT (JSON Web Token)                         |
| **Documentation** | Swagger UI (`/api-docs`)                     |
| **Validation**    | `express-validator`, `zod`                   |
| **Architecture**  | Clean Architecture (both backend & frontend) |

---

## 🔧 Installation & Setup

### Prerequisites

* Node.js >= 18
* PostgreSQL database
* pnpm / npm / yarn
* (Optional) Prisma CLI

---

### Backend Setup

```bash
cd backend
cp .env.example .env
# Edit DATABASE_URL and JWT_SECRET in .env
npm install

# Run Prisma migration & generate client
npx prisma migrate dev
npx prisma generate

# Seed Admin user
npm run seed:admin

# Start the development server
npm run dev
```

> Swagger Docs available at: [http://localhost:5000/api-docs](http://localhost:5000/api-docs)

Default admin:

```
email: admin@mail.com
password: password
```

---

### Frontend Setup

```bash
cd frontend
cp .env.example .env
# Update VITE_API_URL if backend port differs
npm install

# Run development server
npm run dev
```

Frontend runs at [http://localhost:5173](http://localhost:5173)

---

## 🧱 Clean Architecture Overview

### Backend Layers

```
controllers/  → Handle HTTP requests
routes/       → Define endpoints
middleware/   → Auth, validation, error handling
utils/        → Helper functions (response, swagger)
prisma/       → ORM models and migrations
```

### Frontend Layers

```
core/         → Entities, repositories, use cases
data/         → API clients and repository implementations
di/           → Dependency Injection (Inversify)
presentation/ → Pages, Components, Hooks, Routes, Layouts
```

---

## 🔐 API Endpoints

| Method   | Endpoint                | Description              | Auth     |
| -------- | ----------------------- | ------------------------ | -------- |
| `POST`   | `/api/auth/register`    | Register new user        | ❌        |
| `POST`   | `/api/auth/login`       | Login & get JWT token    | ❌        |
| `GET`    | `/api/auth/profile`     | Get user profile         | ✅        |
| `GET`    | `/api/biodata`          | Get user biodata         | ✅        |
| `POST`   | `/api/biodata`          | Create biodata           | ✅        |
| `PUT`    | `/api/biodata`          | Update biodata           | ✅        |
| `DELETE` | `/api/biodata`          | Delete biodata           | ✅        |
| `GET`    | `/api/admin/biodata`    | Get all biodata          | 🔑 Admin  |
| `GET`    | `/api/admin/statistics` | Get statistics           | 🔑 Admin  |
| `GET`    | `/api/positions`        | Get all active positions | ❌        |
| `POST`   | `/api/positions`        | Create position          | 🔑 Admin  |
| `PUT`    | `/api/positions/:id`    | Update position          | 🔑 Admin  |

---

## 🧩 Example `.env` Files

### Backend `.env`

```
DATABASE_URL="postgresql://username:password@localhost:5432/biodata_karyawan?schema=public"
PORT=5000
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRES_IN=7d
NODE_ENV=development
```

### Frontend `.env`

```
VITE_API_URL=http://localhost:5000/api
```

---

## 🧪 Scripts

### Backend

| Command                  | Description                     |
| ------------------------ | ------------------------------- |
| `npm run dev`            | Run server in development mode  |
| `npm run build`          | Build TypeScript for production |
| `npm start`              | Start compiled server           |
| `npm run prisma:migrate` | Run database migrations         |
| `npm run seed:admin`     | Seed default admin user         |

### Frontend

| Command           | Description                   |
| ----------------- | ----------------------------- |
| `npm run dev`     | Start Vite dev server         |
| `npm run build`   | Build production files        |
| `npm run preview` | Preview production build      |
| `npm run lint`    | Lint TypeScript & React files |

---

## 🗾 API Documentation

Swagger documentation is auto-generated and accessible at:

🔗 **[http://localhost:5000/api-docs](http://localhost:5000/api-docs)**

---

## 👥 Roles

| Role      | Description                            | Access                         |
| --------- | -------------------------------------- | ------------------------------ |
| **User**  | Register & manage own biodata          | `/api/biodata`                 |
| **Admin** | Manage all users, positions, and stats | `/api/admin`, `/api/positions` |

---

## 🧮 Development Notes

* Uses `express-validator` for server-side validation.
* Prisma handles relational data between user, biodata, and sub-tables (education, work, skills).
* Clean architecture allows easy testing and extension (DI-friendly).
* All sensitive environment variables are excluded from Git.

---

## 🧑‍💻 Contributors

**Author:** Firgi Sotya

**Tech Stack:** Node.js, Express, PostgreSQL, Prisma, React, TypeScript, Vite, Bootstrap 5

**License:** MIT
