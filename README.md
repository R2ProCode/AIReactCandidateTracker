# Candidate Tracker

A course candidate management application built with ASP.NET Core, Entity Framework Core, SQL Server and React. Track applicants from their initial submission through a confirmation or refusal decision.

## Features

- Add candidates with a name, email, phone number and optional notes.
- New candidates are automatically marked **Pending** by the backend.
- Review pending candidates on a details page and select **Confirmed** or **Refused**.
- Final decisions cannot be changed back to Pending or to another decision.
- Browse confirmed and refused candidates with a toggle to show or hide notes.
- Search candidate lists and see status counts in the navigation bar.
- Responsive interface with keyboard focus states and loading indicators.

## Project structure

```text
AIReactCandidateTracker.sln
AIReactCandidateTracker.Data/
  Candidate.cs                  Candidate entity
  CandidateStatus.cs            Status enum
  CandidateRepository.cs        Database operations
  Migrations/                   EF Core migrations
  AIReactCandidateTrackerDataContext.cs
AIReactCandidateTracker.Web/
  Controllers/                  ASP.NET Core API controllers
  Models/                       API request models
  ClientApp/
    src/
      Pages/                   Route pages
      components/              Shared UI components
      Styles/                  Stylesheets
      StatusCountsContext.jsx  Shared status counts
```

## Prerequisites

- .NET 10 SDK
- Node.js and npm
- SQL Server or SQL Server Express
- EF Core CLI for database migrations, if not already installed

## Getting started

Run the following commands from the solution directory.

### 1. Install frontend dependencies

```powershell
Set-Location AIReactCandidateTracker.Web/ClientApp
npm ci
Set-Location ../..
```

### 2. Configure the database

The application reads the `ConStr` connection string from the Web project's configuration. The development configuration uses SQL Server Express with Windows authentication. Ensure the configured SQL Server instance is available and your Windows account has access.

Install the matching EF Core CLI if needed

```powershell
dotnet tool install --global dotnet-ef --version 9.0.14
```

Apply the existing migrations to the configured database

```powershell
dotnet ef database update --project AIReactCandidateTracker.Data --startup-project AIReactCandidateTracker.Web
```

Review the target connection before applying migrations. Keep credentials out of source control.

### 3. Run the application

```powershell
dotnet run --project AIReactCandidateTracker.Web
```

The Web project's development startup launches Vite automatically. Open [http://localhost:3000](http://localhost:3000).

The checked-in Web launch profile and Vite API proxy currently use [http://localhost:5139](http://localhost:5139) for the backend. If using a different local launch profile, ensure its address matches the Vite proxy.

In Visual Studio, set **AIReactCandidateTracker.Web** as the startup project. The Data project is a class library.

## API endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/candidates` | List candidates, optionally filtered with `?status=pending`, `confirmed` or `refused` |
| GET | `/api/candidates/{id}` | Get one candidate |
| GET | `/api/candidates/getcounts` | Get counts for each status |
| POST | `/api/candidates/add` | Add a candidate with Pending status |
| POST | `/api/candidates/{id}/status` | Confirm or refuse a pending candidate |

Example status update body

```json
{
  "status": "confirmed"
}
```

## Build

```powershell
dotnet build AIReactCandidateTracker.sln
Set-Location AIReactCandidateTracker.Web/ClientApp
npm run build
Set-Location ../..
```

The frontend production build is written to `ClientApp/dist`.
