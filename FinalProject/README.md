# FinalProject - Setup & Submission

## Repository Contents
- `GameMatch-BackEnd/`: Node.js server, API routes, and MySQL configuration.
- `GameMatch-FrontEnd/`: React application (Vite-based).
- `ranking.html`: Team contribution report.
- `Project_Report.md`: Full project documentation.
- `EER_Relational_Model.pdf`: (Visual design document placeholder).

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- MySQL (v8+)

### Backend Setup
1. `cd GameMatch-BackEnd`
2. `npm install`
3. Create a `.env` file based on the environment needs:
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=yourpassword
   DB_NAME=gamematch
   SESSION_SECRET=a_long_random_string
   ```
4. Import the database schema:
   ```bash
   mysql -u root -p < sql/schema.sql
   mysql -u root -p < sql/seed.sql
   ```
5. Start the server: `npm start` (Runs on http://localhost:3000)

### Frontend Setup
1. `cd GameMatch-FrontEnd`
2. `npm install`
3. Start development server: `npm run dev` (Runs on http://localhost:5173)

## Requirements Checklist
- [x] Node.js server (Express)
- [x] MySQL database connection
- [x] SQL Queries: SELECT, INSERT, UPDATE, DELETE, JOIN
- [x] Normalized database schema (BCNF-compliant)
- [x] Server-side & Client-side validation
- [x] Responsive React UI
- [x] Documentation & Project Identification
- [x] Team Contribution Report (ranking.html)
- [x] Project Report & Description
- [x] User Authentication & Sessions (Extra Credit)
