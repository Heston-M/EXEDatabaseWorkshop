# Course registration API (Supabase)

Fastify service that uses **Supabase (Postgres)** for a small course-registration schema. The application code in this repo is complete; you only need a database and a **`.env`** file to run it locally.

## Prerequisites

- **Node.js** LTS (20+)
- A **Supabase** account and project ([supabase.com](https://supabase.com))

## 1. Install dependencies

```bash
npm install
```

## 2. Create the tables

In the Supabase dashboard: **SQL Editor** → new query → paste **`sql/001_schema.sql`** → **Run**.

Confirm the tables **instructors**, **students**, **courses**, **course_sections**, and **enrollments** exist (e.g. under **Table Editor**).

### Optional sample data

Import the CSVs under **`data/course_registration/`** in this order (foreign keys):

`instructors` → `students` → `courses` → `course_sections` → `enrollments`

## 3. Configure environment

```bash
cp .env.example .env
```

Edit **`.env`**:

- **Project Settings** → **API** → copy **Project URL** into `SUPABASE_URL`.
- Copy the **`service_role`** **secret** key into `SUPABASE_SERVICE_ROLE_KEY`.

Use **`service_role` only on the server** (this API). Do not put it in a browser app, public repo, or bundled client. **Row Level Security** is enabled on the tables; the service role bypasses RLS so you can run the workshop without writing policies.

## 4. Run the API

```bash
npm run dev
```

Default: **http://127.0.0.1:3000** (override with `PORT` / `HOST` in `.env` if needed).

### Smoke checks

```bash
curl -s http://127.0.0.1:3000/health
curl -s http://127.0.0.1:3000/courses
```

## 5. Build output (optional)

`npm run build` compiles TypeScript into **`dist/`**. For local development, `npm run dev` is enough.

---

### Routes (overview)

| Method | Path | Purpose |
|--------|------|--------|
| `GET` / `POST` | `/instructors`, `/instructors/:id` | List, get, create instructors |
| `GET` / `POST` | `/students`, `/students/:id` | List, get, create students |
| `GET` | `/students/:id/enrollments` | Enrollments for one student |
| `GET` / `POST` | `/courses`, `/courses/:id` | List (optional `?instructor_id=`), get, create |
| `GET` / `POST` | `/sections`, `/sections/:id` | List (optional `?course_id=`), get, create |
| `GET` / `POST` / `PATCH` | `/enrollments`, `/enrollments/:id` | List (optional filters), get, create, update grade |

Use **`Content-Type: application/json`** on `POST` / `PATCH` bodies; payloads match the Zod schemas in **`src/schemas.ts`**.
