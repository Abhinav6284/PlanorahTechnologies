# Planorah Attendance

Office attendance for Planorah Technologies. Employees check in and out by scanning a printed QR code
posted in the office, from their own phone; the server checks the QR signature, the phone and its location
before saving the punch.

It lives in this repository next to the website, but it is a **separate app and a separate Vercel
project**: the website is a static export, while this app needs a server and a database. It is meant
for **https://employee.planorahtechnologies.com**.

- Next.js (App Router), TypeScript, Tailwind CSS
- PostgreSQL with Prisma (schema in `prisma/schema.prisma`, migrations in `prisma/migrations/`)
- Better Auth for username + password sign-in (scrypt hashes, httpOnly cookie sessions in Postgres)

## Screens

| Path | Who | What |
|---|---|---|
| `/login` | everyone | Username and password. No public sign-up. |
| `/admin` | admin | One day's attendance (default today): counts, a day bar per person, Edit/correct, phone alerts, monthly CSV |
| `/admin/employees` | admin | Add employees, reset passwords and phones, deactivate |
| `/admin/qr` | admin | The office QR as an A4 poster: print it and stick it near the entrance |
| `/employee` | employee | Today: **Check in at office** (scan) or **Working from home today**, then Check out; this month's history |

### Install it like an app

The app can be added to the home screen and opens full-screen with its own icon:

- **Android (Chrome):** open the site → menu ⋮ → **Install app** (or "Add to Home screen").
- **iPhone (Safari):** open the site → Share → **Add to Home Screen**.

On iPhone the home-screen app keeps its own storage, separate from Safari, so it counts as a
different phone for the one-phone rule. Ask employees to install the app first and always use it;
if someone already checked in from Safari, tap **Reset phone** for them once.

**Sign out** only ends the login session. It never checks anyone out of work.

---

## 1. Run it locally

Needs Node.js 20.19+ and Docker (or any PostgreSQL 14+).

```bash
cd attendance
npm ci

# PostgreSQL in Docker (port 5433 so it won't clash with a local Postgres)
docker run -d --name planorah-attendance-db \
  -e POSTGRES_USER=planorah -e POSTGRES_PASSWORD=planorah_dev -e POSTGRES_DB=attendance \
  -p 5433:5432 postgres:17-alpine

cp .env.example .env
```

Edit `.env`:

```env
DATABASE_URL="postgresql://planorah:planorah_dev@localhost:5433/attendance"
BETTER_AUTH_SECRET="<random>"
BETTER_AUTH_URL="http://localhost:3000"
QR_SIGNING_SECRET="<another random, 32+ chars>"
OFFICE_LATITUDE="..."
OFFICE_LONGITUDE="..."
OFFICE_RADIUS_METERS="100"
MAX_LOCATION_ACCURACY_METERS="50"
```

Make each random secret with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"
```

Then:

```bash
npm run db:migrate      # apply migrations
npm run create-admin    # asks for name, username, password (password is not shown)
npm run dev             # http://localhost:3000
```

Production mode locally: `npm run build && npm start`.

### Tests

```bash
npm test
```

The tests use a separate database, `attendance_test`, on the same server. They create it and migrate it
themselves. To use another server, set `TEST_DATABASE_URL`. They cover replaced and forged QR codes, the one-phone rule, work from home, geofence
rejection, duplicate and simultaneous punches, role permissions on every service and route, missed
checkouts and corrections, and two employees using the same QR.

---

## 2. Deploy to Vercel (employee.planorahtechnologies.com)

The website project keeps deploying as before; it does not build this folder. You add a **second**
Vercel project from the same GitHub repository.

1. **Create the project.** Vercel → Add New → Project → import `PlanorahTechnologies`.
   - **Root Directory:** `attendance`
   - Framework preset: Next.js. Build and install commands come from `attendance/vercel.json`
     (`npm run vercel-build` runs `prisma generate`, `prisma migrate deploy` and `next build`).
2. **Add a database.** In the new project → Storage → Create → **Neon** (Postgres). Pick the region
   **AWS Asia Pacific (Mumbai)** if offered (the app's functions run in `bom1`, Mumbai). Connect it
   to Production (and Preview if you want). Neon adds `DATABASE_URL` (pooled) and
   `DATABASE_URL_UNPOOLED` (direct, used for migrations) automatically.
3. **Environment variables** (Settings → Environment Variables, Production):

   | Name | Value |
   |---|---|
   | `BETTER_AUTH_SECRET` | random, see above |
   | `BETTER_AUTH_URL` | `https://employee.planorahtechnologies.com` |
   | `QR_SIGNING_SECRET` | a different random value, 32+ characters |
   | `QR_CODE_VERSION` | optional, default `1`; change it to retire the printed QR (see below) |
   | `OFFICE_LATITUDE` / `OFFICE_LONGITUDE` | office coordinates (section 3) |
   | `OFFICE_RADIUS_METERS` | `100` |
   | `MAX_LOCATION_ACCURACY_METERS` | `50` |

4. **Deploy** (Deployments → Redeploy, or push to `main`). The first build creates the tables.
5. **Domain.** Project → Settings → Domains → add `employee.planorahtechnologies.com`. Vercel shows a
   DNS record. Usually it's a `CNAME` named `employee` pointing to `cname.vercel-dns.com` (use the
   exact value Vercel shows). Add it wherever the domain's DNS is managed. Vercel issues the HTTPS
   certificate itself. Camera and location only work over HTTPS, so wait until the domain shows
   "Valid Configuration".
6. **Create the admin** against the production database, once, from your computer:

   ```bash
   cd attendance
   # copy DATABASE_URL_UNPOOLED from Vercel → Storage → your Neon database → .env.local tab
   DATABASE_URL="<the unpooled URL>" npm run create-admin
   ```

   (PowerShell: `$env:DATABASE_URL="<url>"; npm run create-admin`)
   It refuses to run if an admin already exists. Then sign in at
   https://employee.planorahtechnologies.com/login and add the employees on the admin screen.

`attendance/vercel.json` also has an `ignoreCommand`, so this project only rebuilds when files in
`attendance/` change. Website-only commits don't redeploy it.

### Changing settings later

Change the variable in Vercel → Settings → Environment Variables, then **Redeploy**. Variables are
read when the server starts, so a redeploy is needed for a change to apply.

### Other Node.js hosts

Any Node 20.19+ host with HTTPS in front works: set the same variables, then run
`npm ci && npm run build && npm run db:migrate && npm start` (port 3000, or `PORT`). Terminate TLS
at a reverse proxy such as Caddy (`employee.planorahtechnologies.com { reverse_proxy localhost:3000 }`).

---

## 3. Office coordinates and the geofence

1. Open Google Maps on a computer, find the office, and **right-click the office entrance**. The first
   line of the menu is the coordinates, e.g. `30.88352, 75.81004`. Click it to copy.
2. Set `OFFICE_LATITUDE=30.88352` and `OFFICE_LONGITUDE=75.81004`.
3. `OFFICE_RADIUS_METERS` (default **100**) is how far from that point a phone may be. Indoors, GPS
   readings commonly drift 10–40 m, so do not go much below 50.
4. `MAX_LOCATION_ACCURACY_METERS` (default **50**) rejects readings the phone itself reports as
   imprecise, such as Wi-Fi-only fixes or "approximate location". If people at their desks are
   regularly told their location is too imprecise, raise it to 75–100.

For each punch the database keeps only the result: method (`QR`, `HOME` or `CORRECTION`), the distance from
the office in metres, and the reported accuracy. Raw coordinates are never stored or logged.

---

## 4. Test camera and location on a real phone

Phones only allow the camera and location on **HTTPS** pages. `http://192.168.x.x:3000` from your
laptop will not work. Either:

- **Use a Vercel preview deployment** (every push to a branch gets an https URL; the Neon integration
  can give previews their own database branch), or
- **Tunnel your laptop:** `npm run build && npm start`, then in another terminal
  `cloudflared tunnel --url http://localhost:3000` and open the `https://….trycloudflare.com` address
  on the phone. Set `BETTER_AUTH_URL` to that address while testing.

Checklist:

1. On a computer, sign in as admin → **Office QR** → **Print**, and put the printout up.
2. On a phone, sign in as an employee → **Check in at office**. The browser asks for the camera
   (allow), the rear camera opens, and pointing it at the printout reads the code. Then it asks for
   location (allow). You should see "Checked in at …" and the button becomes **Check out**.
3. Try the failure paths. Each should show a plain message, and tapping the button again retries
   without reloading:
   - deny the camera permission → "Camera permission is blocked…"
   - deny location → "Location permission is blocked…"
   - sign in as the same employee on a second phone and try → "Your account is linked to a different phone…"
     (and the admin sees it under **Phone alerts**)
   - test from outside the building (or temporarily set the office coordinates elsewhere) →
     "You appear to be N m from the office…"
   - Android with "Use precise location" off → "Your location is too imprecise…"
4. Tap **Cancel** on the camera screen: the camera light/indicator turns off.
5. Two phones can scan the same code one after the other; both succeed.
6. **Working from home today** records the check-in without camera or location; the admin table
   shows "from home" and a slate bar instead of orange.

To reset a blocked permission: Chrome on Android → padlock icon in the address bar → Permissions.
On iPhone → Settings → Safari → Camera / Location (or "aA" → Website Settings in Safari).

---

## How it works

- **The office QR** is fixed: `PLA2.<version>.<HMAC-SHA256>` signed with `QR_SIGNING_SECRET`, so
  nobody can make their own. A photo of it keeps working, so what stops check-ins from home is the
  location check and the one-phone rule. If a photo of the code leaks, set `QR_CODE_VERSION` to a new
  value (e.g. `2`), redeploy and print again: older printouts then show "That QR code has been replaced".
- **One phone per employee**: the server gives each phone a random ID in an httpOnly cookie and
  stores only its SHA-256 hash on the account. The first successful check-in links the phone; after
  that only that phone is accepted, and a phone linked to one employee can't be used for another.
  Refusals appear as **Phone alerts** on the admin page. **Reset phone** (Employees) unlinks it, e.g.
  after a new phone or cleared browser data; deactivating an employee unlinks it too. Signing out
  keeps the phone linked.
- **Work from home**: the employee taps **Working from home today**. The check-in and checkout take no
  QR and no location, but still need their linked phone. The day is stored with `workMode = HOME`,
  shown as "from home" on the admin page and in the CSV's "Worked from" column. A day started at the
  office still needs the QR to check out.
- **Punches** (`POST /api/punch`): signed-in active employee → (office days) QR signature → coordinate
  validity → reported accuracy → distance → linked phone. Server time is used, stored in UTC. The working date is
  the Asia/Kolkata date. Check-in and check-out are separate actions: a repeated check-in is
  rejected and can never become a check-out. One row per employee per date is enforced by a unique
  index.
- **Statuses**: Not checked in · Checked in · Completed · Needs review. Needs review means an earlier
  day has a check-in but no checkout. Its hours stay blank until the admin corrects it, and it does
  not block the next day's check-in.
- **Corrections**: Edit on a row. A reason is required. Each changed field keeps the old value, new
  value, admin and time in the `correction` table, shown as "History" in the Edit dialog.
- **Accounts**: only the admin creates employees. Deactivating blocks sign-in, ends their sessions
  and keeps their history. Resetting a password signs them out everywhere. Five wrong passwords lock
  that username for 15 minutes.
- **Permissions** are checked on the server in every service function (`src/lib/services/*`), not
  only in the pages.
