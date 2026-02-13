Task 2 - Authentication & Authorization

Run:

```bash
cd Task-2-Auth-Authorization
npm install
npm run dev
```

POST /login -> returns { token }
Protected: GET /dashboard, GET /profile (use Authorization: Bearer <token>)
