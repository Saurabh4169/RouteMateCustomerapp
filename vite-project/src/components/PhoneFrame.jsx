import React from 'react';
import { Home, Ticket, CarFront, User, Wifi, Battery, Signal } from 'lucide-react';

export function PhoneFrame({
  children,
  activeTab,
  onTabChange,
  serviceMode,
  statusBarTheme = 'blue',
  activePassCount = 1,
}) {
  const isLightStatus = statusBarTheme === 'light';

  const statusBg = isLightStatus ? '#ffffff' : '#020617';

  const statusColor = isLightStatus ? '#0f172a' : '#ffffff';

  const accentClass =
    serviceMode === 'school'
      ? 'school-accent'
      : serviceMode === 'driver'
        ? 'driver-accent'
        : '';

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'passes', label: 'Passes', icon: Ticket, badge: activePassCount },
    { id: 'transport', label: 'Transport', icon: CarFront },
    { id: 'account', label: 'Account', icon: User },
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
          {/* Top Mobile Status Bar */}
          <div
            className="status-bar"
            style={{ backgroundColor: statusBg, color: statusColor }}
          >
            <span>9:41</span>
            <div className="dynamic-island">
              <div className="dynamic-island-cam" />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <Signal size={13} strokeWidth={2.4} />
              <Wifi size={13} strokeWidth={2.4} />
              <Battery size={15} strokeWidth={2.4} />
            </div>
          </div>

          {/* Scrollable App Content */}
          <div className="app-scroll">{children}</div>

          {/* Lower Navigation Bar */}
          <nav className="bottom-nav" aria-label="Bottom Navigation">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onTabChange(item.id)}
                  className={`nav-item ${isActive ? `active ${accentClass}` : ''}`}
                >
                  <div style={{ position: 'relative', display: 'flex' }}>
                    <Icon size={20} strokeWidth={isActive ? 2.4 : 2} />
                    {item.badge > 0 && (
                      <span
                        style={{
                          position: 'absolute',
                          top: -4,
                          right: -7,
                          minWidth: 15,
                          height: 15,
                          borderRadius: 999,
                          background: '#ef4444',
                          color: '#fff',
                          fontSize: 9,
                          fontWeight: 700,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          padding: '0 4px',
                          border: '1.5px solid #fff',
                        }}
                      >
                        {item.badge}
                      </span>
                    )}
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
