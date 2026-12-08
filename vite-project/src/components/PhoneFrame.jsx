import React from 'react';

function NavTabIcon({ id, active }) {
  const color = active ? '#1d4ed8' : '#1e293b';

  if (id === 'home') {
    return active ? (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M3 10.2L12 3L21 10.2V20C21 20.8 20.3 21.5 19.5 21.5H14.5V14.5H9.5V21.5H4.5C3.7 21.5 3 20.8 3 20V10.2Z"
          fill="#1d4ed8"
        />
      </svg>
    ) : (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M3 10.2L12 3L21 10.2V20C21 20.8 20.3 21.5 19.5 21.5H15V14.5H9V21.5H4.5C3.7 21.5 3 20.8 3 20V10.2Z"
          stroke={color}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (id === 'passes') {
    return active ? (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="8" height="8" rx="2.2" fill="#1d4ed8" />
        <rect x="13" y="3" width="8" height="8" rx="2.2" fill="#1d4ed8" />
        <rect x="3" y="13" width="8" height="8" rx="2.2" fill="#1d4ed8" />
        <rect x="13" y="13" width="8" height="8" rx="2.2" fill="#1d4ed8" />
      </svg>
    ) : (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3.5" y="3.5" width="7" height="7" rx="1.8" stroke={color} strokeWidth="2" />
        <rect x="13.5" y="3.5" width="7" height="7" rx="1.8" stroke={color} strokeWidth="2" />
        <rect x="3.5" y="13.5" width="7" height="7" rx="1.8" stroke={color} strokeWidth="2" />
        <rect x="13.5" y="13.5" width="7" height="7" rx="1.8" stroke={color} strokeWidth="2" />
      </svg>
    );
  }

  if (id === 'transport') {
    return active ? (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M5 3.5C5 2.7 5.7 2 6.5 2H17.5C18.3 2 19 2.7 19 3.5V21L16.5 19.3L14.2 21L12 19.3L9.8 21L7.5 19.3L5 21V3.5Z"
          fill="#1d4ed8"
        />
        <path d="M8.5 7.5H15.5M8.5 11.5H15.5M8.5 15.2H12.5" stroke="#ffffff" strokeWidth="1.9" strokeLinecap="round" />
      </svg>
    ) : (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M5 3.5C5 2.7 5.7 2 6.5 2H17.5C18.3 2 19 2.7 19 3.5V20.5L16.5 19L14.2 20.5L12 19L9.8 20.5L7.5 19L5 20.5V3.5Z"
          stroke={color}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path d="M8.5 7.5H15.5M8.5 11.5H15.5M8.5 15H12.5" stroke={color} strokeWidth="1.9" strokeLinecap="round" />
      </svg>
    );
  }

  // Account
  return active ? (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="8" r="4.2" fill="#1d4ed8" />
      <path d="M4.5 20.2C4.5 16.4 7.8 14 12 14C16.2 14 19.5 16.4 19.5 20.2V21H4.5V20.2Z" fill="#1d4ed8" />
    </svg>
  ) : (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="8" r="3.8" stroke={color} strokeWidth="2" />
      <path
        d="M5 20C5 16.5 8 14.3 12 14.3C16 14.3 19 16.5 19 20"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PhoneFrame({
  children,
  activeTab,
  onTabChange,
}) {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'passes', label: 'Passes' },
    { id: 'transport', label: 'Activity' },
    { id: 'account', label: 'Account' },
  ];

  return (
    <div className="desktop-stage">
      <div className="stage-badge">
        <span className="dot" />
        <span>RouteMate Mobile App Preview • Interactive Prototype</span>
      </div>

      <div className="phone-chassis">
        <div className="phone-btn-vol-up" />
        <div className="phone-btn-vol-down" />
        <div className="phone-btn-power" />

        <div className="phone-screen">
          {/* Scrollable App Content */}
          <div className="app-scroll">{children}</div>

          {/* Liquid Glass Floating Pill Bottom Navigation Bar */}
          <nav className="bottom-nav" aria-label="Bottom Navigation">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onTabChange(item.id)}
                  className={`nav-item ${isActive ? 'active' : ''}`}
                >
                  <div style={{ position: 'relative', display: 'flex' }}>
                    <NavTabIcon id={item.id} active={isActive} />
                  </div>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="home-indicator-wrap">
            <div className="home-indicator" />
          </div>
        </div>
      </div>
    </div>
  );
}
