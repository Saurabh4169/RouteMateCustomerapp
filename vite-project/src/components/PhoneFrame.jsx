import React from 'react';
import { Home, LayoutGrid, ReceiptText, User } from 'lucide-react';

export function PhoneFrame({
  children,
  activeTab,
  onTabChange,
  activePassCount = 1,
}) {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'passes', label: 'Passes', icon: LayoutGrid },
    { id: 'transport', label: 'Activity', icon: ReceiptText },
    { id: 'account', label: 'Account', icon: User, dot: activePassCount > 0 },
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

          {/* Uber-style Floating Pill Bottom Navigation Bar */}
          <nav className="bottom-nav" aria-label="Bottom Navigation">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onTabChange(item.id)}
                  className={`nav-item ${isActive ? 'active' : ''}`}
                >
                  <div style={{ position: 'relative', display: 'flex' }}>
                    <Icon size={19} strokeWidth={isActive ? 2.5 : 2} />
                    {item.dot && (
                      <span
                        style={{
                          position: 'absolute',
                          top: -2,
                          right: -5,
                          width: 8,
                          height: 8,
                          borderRadius: '50%',
                          background: '#2563eb',
                          border: '1.5px solid #ffffff',
                        }}
                      />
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
