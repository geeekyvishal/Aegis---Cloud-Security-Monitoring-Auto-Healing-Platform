# Aegis - Cloud Security Monitoring & Auto-Healing Platform

Aegis is a production-grade internal enterprise tool designed for observability, security monitoring, and automated incident response. It provides real-time metrics, detects anomalies, and automatically remediates infrastructure issues.

## 🚀 Features

- **Command Center Dashboard:** Real-time visualization of CPU, Memory, Disk I/O, and service health using Recharts.
- **Security Monitoring:** Tracks suspicious behavior, rate limit abuse, and potential threats.
- **Incident Management:** Full lifecycle tracking for system anomalies.
- **Alerts Engine:** Configurable rules for automated actions (e.g., auto-scaling, blocking IPs, container restarts).
- **Auto-Healing Logs:** Immutable audit trail of all automated remediation actions.
- **Dark Mode First UI:** Built with Next.js, Tailwind CSS, shadcn/ui, and Framer Motion for a premium, glassmorphic aesthetic.

## 🛠️ Tech Stack

- **Frontend:** Next.js 15 (App Router), TypeScript, Tailwind CSS, shadcn/ui, Framer Motion, Recharts
- **Backend:** Next.js Route Handlers (REST APIs)
- **Database:** PostgreSQL, Prisma ORM
- **Infrastructure:** Docker, Docker Compose, Prometheus (configured)

## 📦 Getting Started

### Prerequisites

- Node.js 18+
- Docker and Docker Compose
- PostgreSQL (if running locally without Docker)

### Local Development Setup

1. **Clone the repository:**
   ```bash
   git clone <repo-url>
   cd rubrik
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up the database:**
   Create a `.env` file in the root directory and add your PostgreSQL connection string:
   ```env
   DATABASE_URL="postgresql://postgres:postgres@localhost:5432/aegis_db?schema=public"
   ```

4. **Initialize Prisma:**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to view the application.

### Running with Docker

You can spin up the entire stack (App, PostgreSQL, Prometheus) using Docker Compose:

```bash
docker-compose up --build
```
The application will be available at [http://localhost:3000](http://localhost:3000).

## 🗂️ Project Structure

- `/src/app` - Next.js App Router pages and API endpoints
- `/src/components` - Reusable UI components (shadcn/ui, layout, charts)
- `/src/lib` - Utility functions and Prisma client setup
- `/prisma` - Database schema and migrations

## 🛡️ License

This project is licensed under the MIT License.
