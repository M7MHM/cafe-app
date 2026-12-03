```
# cafe-app

A coffee store web app. Early learning project.

- `back/`: ASP.NET Core Web API (ASP.NET Identity, JWT auth, EF Core, SQL Server)
- `front/`: Next.js 14 (React 18, NextUI, TanStack Query, react-hook-form)

## Run

Backend:

~~~bash
cd back/back
dotnet user-secrets set "Jwt:Key" "<a long random string, 32+ chars>"
dotnet user-secrets set "ConnectionStrings:DefaultConnection" "<your SQL Server connection string>"
dotnet ef database update
dotnet run
~~~

Frontend:

~~~bash
cd front
npm install
npm run dev
~~~

Open http://localhost:3000.
```
