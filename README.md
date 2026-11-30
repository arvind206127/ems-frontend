# EMS Pro — Frontend

React + Vite + Tailwind CSS v4 frontend for the **Employee Management System (EMS Pro)**, connected to the Express + MongoDB Atlas backend.

## ✨ Panels & Pages

### 1. Authentication
- **Login** (`/login`) & **Register** (`/register`) with JWT token persistence and role-based redirect (`/admin` or `/employee`)

### 2. Admin Panel (`/admin`)
- **Admin Dashboard** (`/admin`): Total Employees, Active Employees, Inactive Employees, Departments, Active vs Inactive ratio bar, Department breakdown, and Recent Employees
- **All Employees** (`/admin/employees`): Search, Department & Status filters, Pagination, **Export CSV**, and quick View / Edit / Delete actions
- **Active / Inactive Management** (`/admin/status`): Filtered tabs (`All`, `Active`, `Inactive`) with 1-click status toggle
- **Add Employee** (`/admin/employees/add`): Full-page form with optional employee portal login creation
- **Edit Employee** (`/admin/employees/:id/edit`): Pre-filled edit form synced with MongoDB
- **View Employee Details** (`/admin/employees/:id`): Complete personal & employment profile

### 3. Employee Panel (`/employee`)
- **My Dashboard** (`/employee`): Employee hero card, Department, Designation, Joining Date, Employment Status, Company Tenure, and Employment Timeline
- **My Profile** (`/employee/profile`): Account identity + editable Phone Number & Address
- **My Details** (`/employee/details`): Work, salary, tenure, and contact details

---

## 🛠️ Tech Stack

- **React 19** + **Vite 8**
- **React Router 7**
- **Tailwind CSS v4**
- **Axios** (JWT interceptor + auto-logout on `401`)
- **Lucide React** icons & **React Hot Toast** notifications

---

## ⚙️ Environment Variables

Create a `.env` file in `frontend/` (see `.env.example`):

```env
VITE_API_URL=http://localhost:5001/api
```

For production on Vercel, set `VITE_API_URL` to your deployed Render backend URL (e.g. `https://ems-backend.onrender.com/api`).

---

## 🚀 Running Locally

```bash
# Install dependencies
npm install

# Start Vite dev server
npm run dev

# Build for production
npm run build
```

Frontend runs on `http://localhost:5173`.

---

## ☁️ Deployment (Vercel)

Configured via [`vercel.json`](./vercel.json):
- **Framework**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- Includes SPA rewrite (`/(.*) -> /index.html`) for client-side routing.
