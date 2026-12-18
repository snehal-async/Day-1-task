import { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import SummaryCard from './components/SummaryCard';
import EmployeeTable from './components/EmployeeTable';
import RecentActivity from './components/RecentActivity';
import {
  DepartmentsView,
  ProjectsView,
  ReportsView,
  SettingsView,
} from './components/SectionViews';
import {
  SUMMARY_METRICS,
  INITIAL_EMPLOYEES,
  INITIAL_ACTIVITIES,
  DEPARTMENTS_DATA,
  PROJECTS_DATA,
  INITIAL_NOTIFICATIONS,
} from './data/mockData';
import './App.css';

const STATUS_CYCLE = {
  Active: 'On Leave',
  'On Leave': 'Inactive',
  Inactive: 'Active',
};

const CURRENT_USER = {
  name: 'Priya Nair',
  role: 'HR Operations Lead',
  initials: 'PN',
};

const SECTION_TITLES = {
  Overview: 'Employee Management Dashboard',
  Employees: 'Employee Directory',
  Departments: 'Departments',
  Projects: 'Projects',
  Reports: 'Reports',
  Settings: 'Settings',
};

function App() {
  const [activeSection, setActiveSection] = useState('Overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [employees, setEmployees] = useState(INITIAL_EMPLOYEES);
  const [activities, setActivities] = useState(INITIAL_ACTIVITIES);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const departments = Array.from(new Set(employees.map((emp) => emp.department)));

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredEmployees = employees.filter((emp) => {
    const matchesDepartment =
      selectedDepartment === 'All' || emp.department === selectedDepartment;

    if (!normalizedQuery) {
      return matchesDepartment;
    }

    const matchesSearch =
      emp.name.toLowerCase().includes(normalizedQuery) ||
      emp.id.toLowerCase().includes(normalizedQuery) ||
      emp.department.toLowerCase().includes(normalizedQuery) ||
      emp.designation.toLowerCase().includes(normalizedQuery);

    return matchesDepartment && matchesSearch;
  });

  const handleToggleEmployeeStatus = (employeeId) => {
    let updatedEmployee = null;
    let nextStatus = '';

    setEmployees((prev) =>
      prev.map((emp) => {
        if (emp.id !== employeeId) return emp;
        nextStatus = STATUS_CYCLE[emp.status] || 'Active';
        updatedEmployee = emp;
        return { ...emp, status: nextStatus };
      })
    );

    if (updatedEmployee) {
      const newActivity = {
        id: `act-${Date.now()}`,
        title: `${updatedEmployee.name} status updated to ${nextStatus}`,
        meta: `${updatedEmployee.department} • Just now`,
        type: 'employee',
      };
      setActivities((prev) => [newActivity, ...prev.slice(0, 6)]);
    }
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((item) => ({ ...item, unread: false })));
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'Overview':
        return (
          <>
            <section className="summary-grid" aria-label="Key metrics">
              {SUMMARY_METRICS.map((metric) => (
                <SummaryCard
                  key={metric.id}
                  label={metric.label}
                  value={metric.value}
                  detail={metric.detail}
                />
              ))}
            </section>

            <div className="overview-grid">
              <EmployeeTable
                title="Employee Overview"
                employees={filteredEmployees}
                totalCount={employees.length}
                departments={departments}
                selectedDepartment={selectedDepartment}
                onDepartmentChange={setSelectedDepartment}
                onToggleStatus={handleToggleEmployeeStatus}
              />
              <RecentActivity activities={activities} />
            </div>
          </>
        );

      case 'Employees':
        return (
          <EmployeeTable
            title="All Employees"
            employees={filteredEmployees}
            totalCount={employees.length}
            departments={departments}
            selectedDepartment={selectedDepartment}
            onDepartmentChange={setSelectedDepartment}
            onToggleStatus={handleToggleEmployeeStatus}
          />
        );

      case 'Departments':
        return <DepartmentsView departments={DEPARTMENTS_DATA} />;

      case 'Projects':
        return <ProjectsView projects={PROJECTS_DATA} />;

      case 'Reports':
        return <ReportsView employees={employees} departments={DEPARTMENTS_DATA} />;

      case 'Settings':
        return <SettingsView companyName="WorkDesk" />;

      default:
        return null;
    }
  };

  return (
    <div className="app-shell">
      <Sidebar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="main-area">
        <Header
          companyName="WorkDesk"
          pageTitle={SECTION_TITLES[activeSection] || 'Dashboard'}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          notifications={notifications}
          onMarkAllRead={handleMarkAllRead}
          user={CURRENT_USER}
          onMenuToggle={() => setIsSidebarOpen((prev) => !prev)}
        />

        <main className="main-content">
          <div className="mobile-search">
            <input
              type="search"
              className="mobile-search-input"
              placeholder="Search employees, ID, department..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search employees"
            />
          </div>

          {renderContent()}
        </main>
      </div>
    </div>
  );
}

export default App;
