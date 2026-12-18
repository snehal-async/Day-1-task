# WorkDesk — Employee Management Dashboard

A clean, minimal Employee Management Dashboard built with React and Vite. Designed as an internal company management tool with practical layout proportions, simple borders, and responsive support for desktop, tablet, and mobile.

## Features

- **Header**: Displays the WorkDesk brand, active section title, real-time employee search, notification indicator, and user profile (`Priya Nair`, HR Manager).
- **Sidebar Navigation**: Switch between Overview, Employees, Departments, Projects, Reports, and Settings, with a responsive slide-out menu on smaller screens.
- **Summary Cards**: Displays key metrics (`Total Employees: 128`, `Active Projects: 12`, `Completed Tasks: 86`).
- **Employee Overview Table**: Lists Employee ID, Employee Name, Department, Designation, Status (`Active`, `On Leave`, `Inactive`), and a **Change Status** button to update an employee's status.
- **Recent Activity**: Tracks recent employee status updates and project activities in real time.

## Tech Stack

- React 19 (Functional Components & `useState`)
- Vite
- Plain CSS

## Project Structure

```text
src/
├── components/
│   ├── EmployeeTable.jsx
│   ├── Header.jsx
│   ├── RecentActivity.jsx
│   ├── Sidebar.jsx
│   └── SummaryCard.jsx
├── data/
│   └── mockData.js
├── App.css
├── App.jsx
├── index.css
└── main.jsx
```

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

4. Run linter:

```bash
npm run lint
```
