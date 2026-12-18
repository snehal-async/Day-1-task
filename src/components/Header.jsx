function Header({
  companyName,
  title,
  searchQuery,
  onSearchChange,
  hasUnread,
  onNotificationClick,
  onMenuToggle,
}) {
  return (
    <header className="header">
      <div className="header-left">
        <button
          type="button"
          className="menu-btn"
          onClick={onMenuToggle}
          aria-label="Toggle menu"
        >
          ☰
        </button>
        <div>
          <span className="company-name">{companyName}</span>
          <h1 className="header-title">{title}</h1>
        </div>
      </div>

      <div className="header-right">
        <input
          type="search"
          className="search-input"
          placeholder="Search employees..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search employees"
        />

        <button
          type="button"
          className="notif-btn"
          onClick={onNotificationClick}
          aria-label="Notifications"
          title="Notifications"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
          {hasUnread && <span className="notif-dot" />}
        </button>

        <div className="user-profile">
          <div className="user-avatar">PN</div>
          <div className="user-info">
            <span className="user-name">Priya Nair</span>
            <span className="user-role">HR Manager</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
