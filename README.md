# Portfolio — Full-Stack (Angular 19 + ASP.NET Core 8)

A production-style personal portfolio: a public website plus a JWT-secured admin
dashboard, backed by an ASP.NET Core Web API and SQL Server. Every section of the
public site is driven by the API and editable from the admin panel.

## Repository layout

| Folder | Stack | What it is |
|---|---|---|
| [`portfoliowebsite/`](portfoliowebsite) | Angular 19, Bootstrap 5, Font Awesome, AOS | Public site + admin dashboard (SPA) |
| [`backend/`](backend) | ASP.NET Core 8, EF Core, SQL Server, JWT | REST API (Repository + Unit of Work) |

## Quick start

**1) Backend** (serves on `http://localhost:5278`, Swagger at `/swagger`; auto-migrates + seeds on first run):
```bash
cd backend
dotnet run --launch-profile http
```
Seeded admin login: **`admin` / `Admin@123`**

**2) Frontend** (serves on `http://localhost:4200`):
```bash
cd portfoliowebsite
npm install
npm start
```
Public site → http://localhost:4200 · Admin → http://localhost:4200/admin/login

See [`portfoliowebsite/README.md`](portfoliowebsite/README.md) for full details, the API
endpoint map, and production notes.

## Production notes
- Set a strong `JwtSettings:Key` and a real connection string in `backend/appsettings.json`.
- Tighten the `AllowAngular` CORS policy (in `backend/Program.cs`) to your deployed frontend origin.
