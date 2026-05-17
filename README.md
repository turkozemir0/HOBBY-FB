# FanCall.io MVP

FanCall turns football transfer demand into voteable, shareable cards.

## Local setup

```bash
npm install
npm run dev
```

Optional Supabase env:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

The app works as a static demo without Supabase credentials. Add the migration in `supabase/migrations/001_initial_schema.sql` when connecting a real Supabase project.
