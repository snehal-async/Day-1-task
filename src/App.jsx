import { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import SummaryCard from './components/SummaryCard';
import EmployeeTable from './components/EmployeeTable';
import RecentActivity from './components/RecentActivity';
import {
  SUMMARY_CARDS,
  INITIAL_EMPLOYEES,
  INITIAL_ACTIVITIES,
} from './data/mockData';
import './App.css';

const NEXT_STATUS = {
  Active: 'On Leave',
  'On Leave': 'Inactive',
  Inactive: 'Active',
};

function App() {
  const [activeTab, setActiveTab] = useState('Overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [employees, setEmployees] = useState(INITIAL_EMPLOYEES);
  const [activities, setActivities] = useState(INITIAL_ACTIVITIES);
  const [hasUnread, setHasUnread] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const filteredEmployees = employees.filter((emp) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      emp.name.toLowerCase().includes(q) ||
      emp.id.toLowerCase().includes(q) ||
      emp.department.toLowerCase().includes(q) ||
      emp.designation.toLowerCase().includes(q)
    );
  });

  const handleStatusChange = (employeeId) => {
    let changedEmp = null;
    let updatedStatus = '';

    setEmployees((prev) =>
      prev.map((emp) => {
        if (emp.id !== employeeId) return emp;
        updatedStatus = NEXT_STATUS[emp.status] || 'Active';
        changedEmp = emp;
        return { ...emp, status: updatedStatus };
      })
    );

    if (changedEmp) {
      setActivities((prev) => [
        {
          id: Date.now(),
          text: `${changedEmp.name} status changed to ${updatedStatus}`,
          time: 'Just now',
        },
        ...prev.slice(0, 5),
      ]);
    }
  };

  return (
    <div className="app-layout">
      <Sidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="main-wrapper">
        <Header
          companyName="WorkDesk"
          title={activeTab === 'Overview' ? 'Employee Management Dashboard' : activeTab}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          hasUnread={hasUnread}
          onNotificationClick={() => setHasUnread(false)}
          onMenuToggle={() => setSidebarOpen((prev) => !prev)}
        />

        <main className="main-content">
          {activeTab === 'Overview' && (
            <>
              <div className="summary-grid">
                {SUMMARY_CARDS.map((card) => (
                  <SummaryCard
                    key={card.label}
                    label={card.label}
                    value={card.value}
                    note={card.note}
                  />
                ))}
              </div>

              <div className="dashboard-grid">
                <EmployeeTable
                  employees={filteredEmployees}
                  onStatusChange={handleStatusChange}
                />
                <RecentActivity activities={activities} />
              </div>
            </>
          )}

          {activeTab === 'Employees' && (
            <EmployeeTable
              employees={filteredEmployees}
              onStatusChange={handleStatusChange}
            />
          )}

          {activeTab !== 'Overview' && activeTab !== 'Employees' && (
            <section className="card simple-section">
              <h2 className="card-title">{activeTab}</h2>
              <p className="simple-text">
                {activeTab} management view for WorkDesk. Select Overview or Employees from the sidebar to manage employee records.
              </p>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
