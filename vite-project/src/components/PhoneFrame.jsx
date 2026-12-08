import React, { useState } from 'react';
import { Home, LayoutGrid, ReceiptText, User, Bell, PhoneCall, X } from 'lucide-react';

export function PhoneFrame({
  children,
  activeTab,
  onTabChange,
  activePassCount = 1,
  parentPhone = '+91 98104 54321',
}) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showEmergency, setShowEmergency] = useState(false);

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
          {/* Fixed Top Bar Across All Pages */}
          <header
            style={{
              background: '#020617',
              color: '#ffffff',
              padding: '12px 16px 10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '1px solid rgba(255,255,255,0.08)',
              flexShrink: 0,
              position: 'relative',
              zIndex: 55,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 9,
                  background: 'linear-gradient(135deg, #2563eb 0%, #38bdf8 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 13,
                  fontWeight: 800,
                  color: '#ffffff',
                }}
              >
                R
              </div>
              <span style={{ fontSize: 15, fontWeight: 800, letterSpacing: -0.2 }}>RouteMate</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              {/* Notification Bell */}
              <button
                type="button"
                title="Notifications"
                onClick={() => {
                  setShowNotifications((prev) => !prev);
                  setShowEmergency(false);
                }}
                style={{
                  position: 'relative',
                  width: 34,
                  height: 34,
                  borderRadius: 10,
                  border: '1px solid rgba(255,255,255,0.14)',
                  background: 'rgba(255,255,255,0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: '#ffffff',
                }}
              >
                <Bell size={16} />
                <span
                  style={{
                    position: 'absolute',
                    top: 6,
                    right: 7,
                    width: 7,
                    height: 7,
                    borderRadius: '50%',
                    background: '#f59e0b',
                    border: '1.5px solid #020617',
                  }}
                />
              </button>

              {/* Emergency Phone SOS */}
              <button
                type="button"
                title="Emergency Helpline"
                onClick={() => {
                  setShowEmergency((prev) => !prev);
                  setShowNotifications(false);
                }}
                style={{
                  height: 34,
                  padding: '0 10px',
                  borderRadius: 10,
                  border: '1px solid rgba(239,68,68,0.45)',
                  background: 'rgba(239,68,68,0.18)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 5,
                  cursor: 'pointer',
                  color: '#fca5a5',
                  fontSize: 11,
                  fontWeight: 800,
                }}
              >
                <PhoneCall size={14} color="#ef4444" />
                <span>SOS</span>
              </button>
            </div>
          </header>

          {/* Notification Popover */}
          {showNotifications && (
            <div
              style={{
                position: 'absolute',
                top: 56,
                left: 14,
                right: 14,
                zIndex: 80,
                background: '#ffffff',
                borderRadius: 16,
                padding: 12,
                border: '1px solid #e2e8f0',
                boxShadow: '0 12px 30px rgba(15,23,42,0.22)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 8,
                }}
              >
                <span style={{ fontSize: 13, fontWeight: 800, color: '#0f172a' }}>
                  Notifications
                </span>
                <button
                  type="button"
                  onClick={() => setShowNotifications(false)}
                  style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}
                >
                  <X size={15} color="#64748b" />
                </button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 7, fontSize: 11.5 }}>
                <div style={{ background: '#eff6ff', padding: '8px 10px', borderRadius: 10 }}>
                  <strong style={{ color: '#1d4ed8' }}>Office Pass Active:</strong> {activePassCount}{' '}
                  active subscription pass ready to use.
                </div>
                <div style={{ background: '#fffbeb', padding: '8px 10px', borderRadius: 10 }}>
                  <strong style={{ color: '#b45309' }}>School Van Alert:</strong> Live CCTV &
                  Parent SMS enabled for {parentPhone}.
                </div>
              </div>
            </div>
          )}

          {/* Emergency SOS Popover */}
          {showEmergency && (
            <div
              style={{
                position: 'absolute',
                top: 56,
                left: 14,
                right: 14,
                zIndex: 80,
                background: '#fef2f2',
                borderRadius: 16,
                padding: 13,
                border: '1.5px solid #fecaca',
                boxShadow: '0 12px 30px rgba(220,38,38,0.22)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 6,
                }}
              >
                <span style={{ fontSize: 13, fontWeight: 800, color: '#991b1b' }}>
                  24x7 Emergency & Safety Helpline
                </span>
                <button
                  type="button"
                  onClick={() => setShowEmergency(false)}
                  style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}
                >
                  <X size={15} color="#991b1b" />
                </button>
              </div>
              <p style={{ fontSize: 11, color: '#7f1d1d', marginBottom: 10 }}>
                Tap below to call emergency support or share your live GPS location with family.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                <a
                  href="tel:112"
                  style={{
                    textDecoration: 'none',
                    background: '#dc2626',
                    color: '#ffffff',
                    borderRadius: 10,
                    padding: '8px',
                    fontSize: 11.5,
                    fontWeight: 800,
                    textAlign: 'center',
                  }}
                >
                  Call Police (112)
                </a>
                <a
                  href="tel:18001029900"
                  style={{
                    textDecoration: 'none',
                    background: '#0f172a',
                    color: '#ffffff',
                    borderRadius: 10,
                    padding: '8px',
                    fontSize: 11.5,
                    fontWeight: 800,
                    textAlign: 'center',
                  }}
                >
                  RouteMate SOS
                </a>
              </div>
            </div>
          )}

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
