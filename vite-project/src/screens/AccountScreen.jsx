import React, { useState } from 'react';
import {
  HelpCircle,
  CreditCard,
  History,
  ShieldCheck,
  Gift,
  Award,
  Ticket,
  Coins,
  Bell,
  Shield,
  Moon,
  ChevronRight,
  MapPin,
  Send,
} from 'lucide-react';

const PICKUP_SECTORS = [
  'Sector 62 Metro — Blue Line Gate 2',
  'Sector 52 Metro — Blue Line Gate 2',
  'Stellar IT Park Shuttle Bay',
  'Sector 18 Noida — Main Hub',
];

export function AccountScreen({
  walletBalance,
  bookingsCount,
  parentAlertsEnabled,
  onToggleParentAlerts,
  onNavigateTab,
}) {
  const [defaultSector, setDefaultSector] = useState(PICKUP_SECTORS[0]);
  const rows = [
    { icon: HelpCircle, title: 'Help', subtitle: null, action: () => {} },
    { icon: CreditCard, title: 'Payment', subtitle: null, action: () => {} },
    {
      icon: History,
      title: 'Past Rides',
      subtitle: `Last: 07 Dec 2026 • ₹131 (${bookingsCount} rides)`,
      action: () => onNavigateTab('transport'),
    },
    {
      icon: ShieldCheck,
      title: 'Safety',
      subtitle: parentAlertsEnabled ? 'Parent SMS & SOS Active' : 'Tap to enable alerts',
      action: onToggleParentAlerts,
    },
    { icon: Gift, title: 'Refer and Earn', subtitle: 'Get ₹50', action: () => {} },
    { icon: Award, title: 'My Rewards', subtitle: null, action: () => {} },
    {
      icon: Ticket,
      title: 'RouteMate Pass',
      subtitle: null,
      action: () => onNavigateTab('passes'),
    },
    {
      icon: Coins,
      title: 'RouteMate Credits',
      subtitle: `₹${walletBalance} available`,
      action: () => {},
    },
    { icon: Bell, title: 'Notifications', subtitle: null, action: () => {} },
    { icon: Shield, title: 'Claims', subtitle: null, action: () => {} },
  ];

  return (
    <div style={{ background: '#f8fafc', minHeight: '100%' }}>
      {/* Fixed Sticky White Top Bar matching Reference Image */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 20,
          background: '#ffffff',
          padding: '14px 16px 12px',
          borderBottom: '1px solid #e2e8f0',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <Send size={20} color="#1d4ed8" strokeWidth={2.2} />
        <div style={{ lineHeight: 1.2 }}>
          <div style={{ fontSize: 15.5, fontWeight: 800, color: '#0f172a' }}>RouteMate</div>
          <div style={{ fontSize: 11, color: '#64748b', fontWeight: 500 }}>Commuter Portal</div>
        </div>
      </div>

      <div
        style={{
          padding: '14px 14px 28px',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
      {/* Top Profile & Default Pickup Sector Card (Navy & Blue Theme) */}
      <div
        style={{
          background: '#ffffff',
          borderRadius: 20,
          border: '1px solid #e2e8f0',
          boxShadow: '0 6px 20px rgba(15, 23, 42, 0.06)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            background: 'linear-gradient(135deg, #020617 0%, #0f172a 55%, #1d4ed8 100%)',
            color: '#ffffff',
            padding: '16px 16px 14px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 13 }}>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.12)',
                border: '1.5px solid rgba(147, 197, 253, 0.45)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 18,
                fontWeight: 800,
                color: '#ffffff',
                flexShrink: 0,
              }}
            >
              SR
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 16.5, fontWeight: 800 }}>Saurabh</span>
                <span
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    background: 'rgba(37, 99, 235, 0.38)',
                    border: '1px solid rgba(147, 197, 253, 0.45)',
                    color: '#dbeafe',
                    padding: '2px 8px',
                    borderRadius: 999,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  <ShieldCheck size={11} /> Verified
                </span>
              </div>
              <div style={{ fontSize: 11.5, color: '#cbd5e1', marginTop: 3 }}>
                +91 98104 54321
              </div>
              <div style={{ fontSize: 11, color: '#93c5fd', marginTop: 1 }}>
                saurabh@routemate.in
              </div>
            </div>
          </div>

          <div
            style={{
              marginTop: 13,
              paddingTop: 10,
              borderTop: '1px solid rgba(255,255,255,0.14)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: 11,
              color: '#dbeafe',
              fontWeight: 600,
            }}
          >
            <span>Commuter / Parent</span>
            <span>Noida Pilot Member</span>
          </div>
        </div>

        {/* Default Noida Pickup Sector Dropdown */}
        <div style={{ padding: '12px 14px 14px', background: '#ffffff' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 11.5,
              fontWeight: 700,
              color: '#0f172a',
              marginBottom: 8,
            }}
          >
            <MapPin size={13} color="#1d4ed8" />
            <span>Default Noida Pickup Sector</span>
          </div>

          <select
            value={defaultSector}
            onChange={(e) => setDefaultSector(e.target.value)}
            style={{
              width: '100%',
              border: '1px solid #cbd5e1',
              borderRadius: 999,
              padding: '9px 14px',
              fontSize: 12,
              fontWeight: 600,
              color: '#0f172a',
              background: '#ffffff',
              outline: 'none',
              cursor: 'pointer',
            }}
          >
            {PICKUP_SECTORS.map((sec) => (
              <option key={sec} value={sec}>
                {sec}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Clean Grouped Card matching Reference Screenshot (Blue + White + Navy Blue) */}
      <div
        style={{
          background: '#ffffff',
          borderRadius: 20,
          border: '1px solid #e2e8f0',
          boxShadow: '0 4px 16px rgba(15, 23, 42, 0.04)',
          overflow: 'hidden',
        }}
      >
        {rows.map((row) => {
          const Icon = row.icon;
          return (
            <button
              key={row.title}
              type="button"
              onClick={row.action}
              style={{
                width: '100%',
                border: 'none',
                borderBottom: '1px solid #f1f5f9',
                background: '#ffffff',
                padding: '14px 16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <Icon size={19} color="#1d4ed8" strokeWidth={1.9} />
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: '#0f172a' }}>{row.title}</div>
                  {row.subtitle && (
                    <div style={{ fontSize: 11.5, color: '#64748b', marginTop: 2 }}>
                      {row.subtitle}
                    </div>
                  )}
                </div>
              </div>
              <ChevronRight size={17} color="#94a3b8" />
            </button>
          );
        })}

        {/* App Theme Row */}
        <div
          style={{
            padding: '14px 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: '#ffffff',
          }}
        >
          <span style={{ fontSize: 14, fontWeight: 600, color: '#0f172a' }}>App Theme</span>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 11.5,
              fontWeight: 700,
              color: '#1d4ed8',
              background: '#eff6ff',
              padding: '4px 10px',
              borderRadius: 999,
            }}
          >
            <Moon size={14} color="#1d4ed8" />
            Navy & Blue
          </span>
        </div>
      </div>
    </div>
    </div>
  );
}
