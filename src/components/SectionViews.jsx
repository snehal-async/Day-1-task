import { useState } from 'react';
import styles from './SectionViews.module.css';

export function DepartmentsView({ departments }) {
  return (
    <section className={styles.card}>
      <div className={styles.cardHeader}>
        <h2 className={styles.cardTitle}>Departments</h2>
        <span className={styles.cardSubtitle}>{departments.length} active departments</span>
      </div>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Department</th>
              <th>Department Lead</th>
              <th>Headcount</th>
              <th>Active Projects</th>
            </tr>
          </thead>
          <tbody>
            {departments.map((dept) => (
              <tr key={dept.id}>
                <td className={styles.boldCell}>{dept.name}</td>
                <td>{dept.lead}</td>
                <td>{dept.headcount}</td>
                <td>{dept.activeProjects}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function ProjectsView({ projects }) {
  return (
    <section className={styles.card}>
      <div className={styles.cardHeader}>
        <h2 className={styles.cardTitle}>Active Projects</h2>
        <span className={styles.cardSubtitle}>{projects.length} tracked initiatives</span>
      </div>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Project ID</th>
              <th>Project Name</th>
              <th>Department</th>
              <th>Lead</th>
              <th>Target Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project) => (
              <tr key={project.id}>
                <td className={styles.monoCell}>{project.id}</td>
                <td className={styles.boldCell}>{project.name}</td>
                <td>{project.department}</td>
                <td>{project.lead}</td>
                <td>{project.dueDate}</td>
                <td>
                  <span className={styles.statusTag}>{project.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function ReportsView({ employees, departments }) {
  const activeCount = employees.filter((e) => e.status === 'Active').length;
  const onLeaveCount = employees.filter((e) => e.status === 'On Leave').length;
  const inactiveCount = employees.filter((e) => e.status === 'Inactive').length;

  return (
    <div className={styles.stack}>
      <section className={styles.card}>
        <div className={styles.cardHeader}>
          <h2 className={styles.cardTitle}>Workforce Status Summary</h2>
          <span className={styles.cardSubtitle}>Based on tracked directory records</span>
        </div>
        <div className={styles.reportGrid}>
          <div className={styles.reportItem}>
            <span className={styles.reportLabel}>Active Staff</span>
            <strong className={styles.reportValue}>{activeCount}</strong>
          </div>
          <div className={styles.reportItem}>
            <span className={styles.reportLabel}>On Leave</span>
            <strong className={styles.reportValue}>{onLeaveCount}</strong>
          </div>
          <div className={styles.reportItem}>
            <span className={styles.reportLabel}>Inactive</span>
            <strong className={styles.reportValue}>{inactiveCount}</strong>
          </div>
        </div>
      </section>

      <section className={styles.card}>
        <div className={styles.cardHeader}>
          <h2 className={styles.cardTitle}>Department Headcount Breakdown</h2>
          <span className={styles.cardSubtitle}>Current quarter</span>
        </div>
        <div className={styles.barList}>
          {departments.map((dept) => {
            const percentage = Math.round((dept.headcount / 128) * 100);
            return (
              <div key={dept.id} className={styles.barRow}>
                <div className={styles.barMeta}>
                  <span>{dept.name}</span>
                  <span>{dept.headcount} ({percentage}%)</span>
                </div>
                <div className={styles.barTrack}>
                  <div className={styles.barFill} style={{ width: `${percentage}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export function SettingsView({ companyName }) {
  const [orgName, setOrgName] = useState(companyName);
  const [workHours, setWorkHours] = useState('09:00 AM - 06:00 PM');
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <section className={styles.card}>
      <div className={styles.cardHeader}>
        <h2 className={styles.cardTitle}>Workspace Settings</h2>
        <span className={styles.cardSubtitle}>General configuration</span>
      </div>
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.field}>
          <label htmlFor="org-name" className={styles.label}>
            Company Name
          </label>
          <input
            id="org-name"
            type="text"
            className={styles.input}
            value={orgName}
            onChange={(e) => setOrgName(e.target.value)}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="work-hours" className={styles.label}>
            Standard Working Hours
          </label>
          <input
            id="work-hours"
            type="text"
            className={styles.input}
            value={workHours}
            onChange={(e) => setWorkHours(e.target.value)}
          />
        </div>

        <label className={styles.checkboxRow}>
          <input
            type="checkbox"
            checked={emailAlerts}
            onChange={(e) => setEmailAlerts(e.target.checked)}
          />
          <span>Send email notifications for employee status updates</span>
        </label>

        <div className={styles.formActions}>
          <button type="submit" className={styles.primaryButton}>
            Save Changes
          </button>
          {savedNotice && <span className={styles.savedText}>Settings saved.</span>}
        </div>
      </form>
    </section>
  );
}
