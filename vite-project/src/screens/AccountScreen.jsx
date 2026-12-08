import React from 'react';
import {
  User,
  Settings,
  History,
  Ticket,
  CarFront,
  BellRing,
  ShieldCheck,
  Wallet,
  HelpCircle,
  ChevronRight,
  LogOut,
  PhoneCall,
} from 'lucide-react';

export function AccountScreen({
  walletBalance,
  passesCount,
  bookingsCount,
  parentAlertsEnabled,
  onToggleParentAlerts,
  parentPhone,
  onNavigateTab,
}) {
  const menuItems = [
    {
      icon: History,
      title: 'Previous Bookings',
      subtitle: `${bookingsCount} rides & receipts`,
      color: '#1d4ed8',
      action: () => onNavigateTab('transport'),
    },
    {
      icon: Ticket,
      title: 'My Passes & Subscriptions',
      subtitle: `${passesCount} active pass`,
      color: '#d97706',
      action: () => onNavigateTab('passes'),
    },
    {
      icon: CarFront,
      title: 'Available Transport Nearby',
      subtitle: 'Cars, Autos, School Vans & Drivers',
      color: '#059669',
      action: () => onNavigateTab('transport'),
    },
    {
      icon: Wallet,
      title: 'RouteMate Wallet & UPI',
      subtitle: `Available balance: ₹${walletBalance}`,
      color: '#7c3aed',
      action: () => {},
    },
    {
      icon: Settings,
      title: 'App Settings & Preferences',
      subtitle: 'Live GPS, Language, Saved Places',
      color: '#475569',
      action: () => {},
    },
    {
      icon: HelpCircle,
      title: '24x7 Safety & Support',
      subtitle: 'SOS Emergency & Ride Helpdesk',
      color: '#dc2626',
      action: () => {},
    },
  ];

  return (
    <div style={{ padding: '14px 14px 26px', display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Profile Header Card */}
      <div
        style={{
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
          color: '#ffffff',
          borderRadius: 20,
          padding: 16,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: '50%',
              background: '#3b82f6',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 20,
              fontWeight: 800,
              border: '2px solid #93c5fd',
            }}
          >
            S
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontSize: 16, fontWeight: 800 }}>Saurabh</span>
              <ShieldCheck size={15} color="#4ade80" />
            </div>
            <div style={{ fontSize: 11.5, color: '#cbd5e1', marginTop: 2 }}>
              +91 98104 54321 • Noida, UP
            </div>
            <div style={{ fontSize: 10, color: '#93c5fd', fontWeight: 700, marginTop: 3 }}>
              Verified Commuter & Parent Account
            </div>
          </div>
        </div>
        <User size={18} color="#94a3b8" />
      </div>

      {/* Parent Safety Quick Setting */}
      <div
        style={{
          background: '#fffbeb',
          border: '1px solid #fde68a',
          borderRadius: 16,
          padding: 12,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <BellRing size={18} color="#d97706" />
          <div>
            <div style={{ fontSize: 12.5, fontWeight: 800, color: '#0f172a' }}>
              School Van Parent Alerts
            </div>
            <div style={{ fontSize: 10.5, color: '#64748b' }}>
              SMS & Live Cam link to {parentPhone}
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={onToggleParentAlerts}
          style={{
            border: 'none',
            borderRadius: 999,
            padding: '5px 11px',
            fontSize: 11,
            fontWeight: 700,
            cursor: 'pointer',
            background: parentAlertsEnabled ? '#16a34a' : '#cbd5e1',
            color: '#ffffff',
          }}
        >
          {parentAlertsEnabled ? 'ON' : 'OFF'}
        </button>
      </div>

      {/* Account Menu */}
      <div
        style={{
          background: '#ffffff',
          borderRadius: 18,
          border: '1px solid #e2e8f0',
          overflow: 'hidden',
        }}
      >
        {menuItems.map((item, idx) => {
          const Icon = item.icon;
          return (
            <button
              key={item.title}
              type="button"
              onClick={item.action}
              style={{
                width: '100%',
                border: 'none',
                borderBottom: idx < menuItems.length - 1 ? '1px solid #f1f5f9' : 'none',
                background: '#ffffff',
                padding: '12px 14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    background: '#f8fafc',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon size={17} color={item.color} />
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#0f172a' }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: 11, color: '#64748b' }}>{item.subtitle}</div>
                </div>
              </div>
              <ChevronRight size={16} color="#94a3b8" />
            </button>
          );
        })}
      </div>

      {/* Emergency SOS & Sign Out */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        <button
          type="button"
          style={{
            border: '1px solid #fecaca',
            background: '#fef2f2',
            color: '#dc2626',
            borderRadius: 12,
            padding: '10px',
            fontSize: 12,
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
            cursor: 'pointer',
          }}
        >
          <PhoneCall size={14} />
          SOS Helpline
        </button>
        <button
          type="button"
          style={{
            border: '1px solid #e2e8f0',
            background: '#ffffff',
            color: '#475569',
            borderRadius: 12,
            padding: '10px',
            fontSize: 12,
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
            cursor: 'pointer',
          }}
        >
          <LogOut size={14} />
          Sign Out
        </button>
      </div>
    </div>
  );
}
