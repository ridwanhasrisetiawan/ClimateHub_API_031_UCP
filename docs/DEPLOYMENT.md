# Deployment Checklist

- [ ] Create Supabase PostgreSQL project.
- [ ] Run `sql/schema.sql`.
- [ ] Run `npm run seed` once from a local machine connected to Supabase, or execute generated SQL data after creating user.
- [ ] Push project to GitHub.
- [ ] Import repository to Vercel.
- [ ] Add `DATABASE_URL` and `JWT_SECRET` in Vercel Environment Variables.
- [ ] Deploy.
- [ ] Test `/health` and the authenticated endpoints.
- [ ] Put GitHub and Vercel URLs in the final report.
