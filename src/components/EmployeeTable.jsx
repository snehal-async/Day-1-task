function EmployeeTable({ employees, onStatusChange }) {
  const getStatusClass = (status) => {
    if (status === 'Active') return 'status-badge status-active';
    if (status === 'On Leave') return 'status-badge status-leave';
    return 'status-badge status-inactive';
  };

  return (
    <section className="card">
      <div className="card-header">
        <h2 className="card-title">Employee Overview</h2>
        <span className="card-count">{employees.length} employees</span>
      </div>

      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Employee ID</th>
              <th>Employee Name</th>
              <th>Department</th>
              <th>Designation</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {employees.length === 0 ? (
              <tr>
                <td colSpan="6" className="empty-row">
                  No matching employees found.
                </td>
              </tr>
            ) : (
              employees.map((emp) => (
                <tr key={emp.id}>
                  <td className="mono">{emp.id}</td>
                  <td className="emp-name">{emp.name}</td>
                  <td>{emp.department}</td>
                  <td>{emp.designation}</td>
                  <td>
                    <span className={getStatusClass(emp.status)}>{emp.status}</span>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="action-btn"
                      onClick={() => onStatusChange(emp.id)}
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
