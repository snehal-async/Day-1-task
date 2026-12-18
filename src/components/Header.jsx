import { useState } from 'react';
import styles from './Header.module.css';

function Header({
  companyName,
  pageTitle,
  searchQuery,
  onSearchChange,
  notifications,
  onMarkAllRead,
  user,
  onMenuToggle,
}) {
  const [showNotifications, setShowNotifications] = useState(false);

  const unreadCount = notifications.filter((item) => item.unread).length;

  return (
    <header className={styles.header}>
      <div className={styles.leftGroup}>
        <button
          type="button"
          className={styles.menuButton}
          onClick={onMenuToggle}
          aria-label="Toggle navigation menu"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>

        <div className={styles.titleBlock}>
          <span className={styles.companyLabel}>{companyName}</span>
          <h1 className={styles.pageTitle}>{pageTitle}</h1>
        </div>
      </div>

      <div className={styles.rightGroup}>
        <div className={styles.searchBox}>
          <svg
            className={styles.searchIcon}
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="search"
            className={styles.searchInput}
            placeholder="Search employees, ID, department..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search employees"
          />
        </div>

        <div className={styles.notificationWrapper}>
          <button
            type="button"
            className={styles.iconButton}
            onClick={() => setShowNotifications((prev) => !prev)}
            aria-label="Notifications"
            aria-expanded={showNotifications}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
            {unreadCount > 0 && <span className={styles.badge}>{unreadCount}</span>}
          </button>

          {showNotifications && (
            <div className={styles.dropdown} role="region" aria-label="Recent notifications">
              <div className={styles.dropdownHeader}>
                <span>Notifications</span>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    className={styles.markReadBtn}
                    onClick={onMarkAllRead}
                  >
                    Mark all read
                  </button>
                )}
              </div>
              <ul className={styles.notificationList}>
                {notifications.map((item) => (
                  <li
                    key={item.id}
                    className={`${styles.notificationItem} ${item.unread ? styles.unreadItem : ''}`}
                  >
                    <p className={styles.notificationMsg}>{item.message}</p>
                    <span className={styles.notificationTime}>{item.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className={styles.profile}>
          <div className={styles.avatar} aria-hidden="true">
            {user.initials}
          </div>
          <div className={styles.profileInfo}>
            <span className={styles.profileName}>{user.name}</span>
            <span className={styles.profileRole}>{user.role}</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
