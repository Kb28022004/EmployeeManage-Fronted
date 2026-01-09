# Employee Management Dashboard

## Project Overview

The Employee Management Dashboard is a modern web application built using React.js that allows administrators to manage employees efficiently. It includes features such as authentication, employee CRUD operations, image uploads, search and filters, dashboard analytics, and print functionality.

This project was developed as part of a React.js assignment to demonstrate component-based architecture, form handling, API integration, UI/UX best practices, and state management.

---

## Features

### Authentication
- Login page with basic authentication logic
- Protected routes (dashboard inaccessible without login)
- Role-based routing

### Dashboard
- Total employee count
- Active vs inactive employees summary

### Employee Management
- Add employee
- Edit employee
- Delete employee (with confirmation dialog)
- Upload and preview profile image
- Toggle active/inactive status

### Employee List
- Table view of employees
- Profile image avatar
- Pagination
- Search by name
- Filter by gender
- Filter by active/inactive status
- Combined filters
- Print employee list

### UI/UX
- Clean and modern UI
- Loading states
- Empty states
- Responsive layout

---

## Tech Stack Used

### Frontend
- React.js (Vite)
- TypeScript
- Material UI (MUI)
- Formik
- Yup (Form Validation)
- React Router DOM
- RTK Query
- Tailwind CSS (where required)

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- Multer (for image upload)
- JWT Authentication
- PM2 (process manager)
- Nginx (reverse proxy & static serving)

---

##  Steps to Run the Project Locally

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd EmployeeManagement

npm install

npm run dev

