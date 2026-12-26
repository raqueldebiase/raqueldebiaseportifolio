# Raquel De Biase: portfolio

Personal portfolio built with Next.js, React, TypeScript and Tailwind CSS.

## Run it locally

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Contact form

Messages are saved in a PostgreSQL table. Set `POSTGRES_URL` in the hosting settings, or in `.env.local` for local use, and create the table:

```sql
CREATE TABLE form_submissions (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);
```

Without a database the site still works, and the form shows the email address instead.
