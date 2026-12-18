const NAV_ITEMS = [
  { id: 'Overview', label: 'Overview', icon: '⊞' },
  { id: 'Employees', label: 'Employees', icon: '👥' },
  { id: 'Departments', label: 'Departments', icon: '🏢' },
  { id: 'Projects', label: 'Projects', icon: '📁' },
  { id: 'Reports', label: 'Reports', icon: '📊' },
  { id: 'Settings', label: 'Settings', icon: '⚙' },
];

function Sidebar({ activeTab, onSelectTab, isOpen, onClose }) {
  const handleSelect = (id) => {
    onSelectTab(id);
    onClose();
  };

  return (
    <>
      {isOpen && <div className="sidebar-backdrop" onClick={onClose} />}

      <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-brand">
          <span className="brand-badge">W</span>
          <span className="brand-text">WorkDesk</span>
        </div>

        <nav className="sidebar-nav">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-item ${activeTab === item.id ? 'nav-item-active' : ''}`}
              onClick={() => handleSelect(item.id)}
            >
              <span className="nav-icon" aria-hidden="true">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </aside>
    </>
  );
}

export default Sidebar;
