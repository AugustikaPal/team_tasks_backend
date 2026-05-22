# Team Task Project

NestJS API backed by PostgreSQL and Prisma.

## Setup

```bash
npm install
```

Create a `.env` file with your PostgreSQL connection string:

```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/team_tasks_db?schema=public"
```

## Database setup

Prisma `migrate dev` needs two things from the database role:

- `CREATEDB` so Prisma can create its shadow database
- permission to create objects in `team_tasks_db.public`

If your database was created by `postgres`, the cleanest fix is to make the app role the owner of the database and grant schema access:

```bash
sudo -u postgres psql
```

```sql
ALTER ROLE team_tasks_user CREATEDB;
ALTER DATABASE team_tasks_db OWNER TO team_tasks_user;
\c team_tasks_db
GRANT USAGE, CREATE ON SCHEMA public TO team_tasks_user;
```

After that, run:

```bash
npx prisma migrate dev --name init
```

## Run the app

```bash
npm run start:dev
```

## Tests

```bash
npm run test
npm run test:e2e
```
