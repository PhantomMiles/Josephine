# Josephine portfolio and client workspace

The public portfolio is a React/Vite site. The private workspace uses Vercel Node functions, PostgreSQL, and Prisma. Owner and client accounts sign in at `/signin`; public account creation is disabled.

## Local setup

1. Copy `.env.example` to `.env` and set `DATABASE_URL` to a private PostgreSQL database. Set `APP_ORIGIN=http://localhost:3000` for local Vercel development.
2. Run `npm install`, then `npm run db:generate` and `npm run db:migrate`.
3. Create the first owner from a local PowerShell session. Keep the password out of source control and deployment settings:

   ```powershell
   $env:ADMIN_EMAIL = "you@example.com"
   $securePassword = Read-Host "Choose a long owner password" -AsSecureString
   $passwordPointer = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($securePassword)
   $env:ADMIN_PASSWORD = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($passwordPointer)
   [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($passwordPointer)
   npm run owner:create
   Remove-Item Env:ADMIN_PASSWORD
   ```

4. Run `npm run dev:vercel` to start Vercel's local runtime, including `/api` functions. The Vercel CLI must be installed and the project linked; `npm run dev` starts the static Vite frontend only.

The owner creates client accounts from the private Clients page. A random one-time password is displayed once to the owner; the client must replace it before using the workspace. There is no public sign-up endpoint.

## Deployment

Add a dedicated PostgreSQL resource to the Josephine Vercel project. Use its pooled URL as `DATABASE_URL_POOLED` for function traffic and its direct URL as `DATABASE_URL` for migrations and the owner setup script. Set `APP_ORIGIN=https://josephine-omega.vercel.app`. Never add `ADMIN_PASSWORD` or an owner password to Vercel. Apply the committed Prisma migration with `npm run db:migrate`, then run `npm run owner:create` from a trusted local machine using the production database URL and a locally supplied owner password.

The database must belong to Josephine; do not reuse another project's resource. Client API queries are scoped to the signed-in client's account. Session tokens are random, stored hashed, held in `HttpOnly`, `SameSite=Lax` cookies, and expire after seven days. Write requests require the same-origin header and JSON content type. Sign-in and public inquiries have persistent database rate limits. Production headers include a restrictive CSP, HSTS, frame protections, and MIME/referrer protections.

Invoices and payments here are tracking records only; the site does not collect card or bank credentials or process payments.

## Checks

- `npm run build` generates the Prisma client and builds the public frontend.
- `npm run test:security` runs focused auth, role, IDOR, CSRF, injection, mass-assignment, and rate-limit probes against mocked database operations.
- `npm run lint` checks the repository.
