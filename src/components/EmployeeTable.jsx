import styles from './EmployeeTable.module.css';

const STATUS_CLASS_MAP = {
  Active: styles.statusActive,
  'On Leave': styles.statusLeave,
  Inactive: styles.statusInactive,
};

function EmployeeTable({
  title = 'Employee Overview',
  employees,
  totalCount,
  departments,
  selectedDepartment,
  onDepartmentChange,
  onToggleStatus,
}) {
  return (
    <section className={styles.card} aria-label={title}>
      <div className={styles.cardHeader}>
        <div>
          <h2 className={styles.cardTitle}>{title}</h2>
          <p className={styles.cardSubtitle}>
            Showing {employees.length} of {totalCount} employees
          </p>
        </div>

        <div className={styles.controls}>
          <label htmlFor="department-filter" className={styles.srOnly}>
            Filter by department
          </label>
          <select
            id="department-filter"
            className={styles.select}
            value={selectedDepartment}
            onChange={(e) => onDepartmentChange(e.target.value)}
          >
            <option value="All">All Departments</option>
            {departments.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Employee ID</th>
              <th>Employee Name</th>
              <th>Department</th>
              <th>Designation</th>
              <th>Status</th>
              <th className={styles.actionCol}>Action</th>
            </tr>
          </thead>
          <tbody>
            {employees.length === 0 ? (
              <tr>
                <td colSpan="6" className={styles.emptyState}>
                  No employees match your current search or filter.
                </td>
              </tr>
            ) : (
              employees.map((employee) => (
                <tr key={employee.id}>
                  <td className={styles.idCell}>{employee.id}</td>
                  <td>
                    <div className={styles.nameCell}>
                      <span className={styles.empName}>{employee.name}</span>
                      <span className={styles.empEmail}>{employee.email}</span>
                    </div>
                  </td>
                  <td>{employee.department}</td>
                  <td className={styles.designationCell}>{employee.designation}</td>
                  <td>
                    <span
                      className={`${styles.statusBadge} ${STATUS_CLASS_MAP[employee.status] || ''}`}
                    >
                      {employee.status}
                    </span>
                  </td>
                  <td className={styles.actionCol}>
                    <button
                      type="button"
                      className={styles.actionButton}
                      onClick={() => onToggleStatus(employee.id)}
                      title="Cycle employee status"
                    >
                      Change Status
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default EmployeeTable;
