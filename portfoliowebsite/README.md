# Portfolio — Full-Stack (Angular 19 + ASP.NET Core 8)

A production-style personal portfolio with a **public website** and a **JWT-secured admin dashboard**, backed by an ASP.NET Core Web API and SQL Server.

- **Frontend:** Angular 19 (standalone components, signals, lazy-loaded admin), Bootstrap 5, Font Awesome, AOS scroll animations.
- **Backend:** ASP.NET Core 8 Web API, EF Core + SQL Server, JWT auth, Repository + Unit of Work pattern. Located at `../../AspcoreAPI/PortfolioAPI`.

Every section of the public site (About, Skills, Projects, Experience, Education, Certificates, Contact, Social links) is **driven by the API** and editable from the admin dashboard — nothing is hardcoded.

---

## Architecture

```
Browser ──► Angular SPA (http://localhost:4200)
                │  HttpClient + JWT interceptor
                ▼
          ASP.NET Core Web API (http://localhost:5278/api)
                │  EF Core (Repository / UnitOfWork)
                ▼
          SQL Server (LocalDB)  ──  auto-migrated & seeded on startup
```

### Frontend structure
```
src/
  app/
    models/portfolio.models.ts     # TS contracts mirroring the API
    services/portfolio.service.ts  # all CRUD endpoints
    services/auth.service.ts       # login / token (signals)
    interceptors/auth.interceptor.ts # attaches Bearer token, handles 401
    guards/auth.guard.ts           # protects /admin
    app.routes.ts                  # public + lazy admin routes
  pages/        # public pages (home, about, skills, projects, ...)
  components/   # navbar, footer
  admin/        # login, layout, dashboard, manage-* CRUD pages
  environments/environment.ts      # apiUrl
```

---

## Prerequisites
- **Node.js 18+** and npm
- **.NET SDK 8** (the API targets net8.0)
- **SQL Server LocalDB** (ships with Visual Studio) — or edit the connection string

---

## 1) Run the backend API

```bash
cd ../../AspcoreAPI/PortfolioAPI
dotnet restore
dotnet run --launch-profile http
```

- Serves on **http://localhost:5278** (Swagger UI at `/swagger`).
- On first run it **applies migrations and seeds** the database automatically (admin user + sample content).
- HTTPS redirection is disabled in Development so the Angular dev server can call it over http.

**Seeded admin login:** username `admin` · password `Admin@123`

> Connection string lives in `appsettings.json` (`ConnectionStrings:conStr`). Default targets `(localdb)\mssqllocaldb`.

## 2) Run the frontend

```bash
npm install
npm start           # ng serve → http://localhost:4200
```

Open **http://localhost:4200**. The admin dashboard is at **http://localhost:4200/admin/login**.

If your API runs on a different URL, update `src/environments/environment.ts` → `apiUrl`.

---

## API endpoints

| Resource | Public (GET) | Admin (POST/PUT/DELETE) |
|---|---|---|
| `/api/About` | ✅ | 🔒 |
| `/api/Skill` | ✅ | 🔒 |
| `/api/Project` | ✅ | 🔒 |
| `/api/Experience` | ✅ | 🔒 |
| `/api/Education` | ✅ | 🔒 |
| `/api/Certificate` | ✅ | 🔒 |
| `/api/SocialLink` | ✅ | 🔒 |
| `/api/Contact` | POST public (form) | 🔒 read/delete |
| `/api/Auth/login` · `/register` | POST | — |
| `/api/Health` | ✅ | — |

🔒 = requires `Authorization: Bearer <jwt>` (added automatically by the frontend interceptor after login).

---

## Admin dashboard
`/admin` is JWT-guarded and lazy-loaded. From it you can create / edit / delete:
About · Skills · Projects · Experience · Education · Certificates · Social Links, and read/delete Contact **Messages**. The dashboard home shows live counts.

---

## Images
Profile/project images are optional. The app ships with SVG placeholders in `public/assets/`
(`profile.svg`, `project.svg`) and every `<img>` falls back to them if a file is missing.
To use your own, drop files into `public/assets/` (e.g. `profile.png`, `about.jpg`,
`images/erp.jpg`) and set the matching URL in the admin **About**/**Projects** forms.

---

## Build for production
```bash
npm run build       # frontend → dist/portfoliowebsite
```
For the API, publish with `dotnet publish -c Release`. In production, set a strong
`JwtSettings:Key`, a real connection string, and tighten the `AllowAngular` CORS policy
to your deployed frontend origin (`Program.cs`).
