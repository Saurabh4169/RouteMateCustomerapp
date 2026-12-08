import React, { useState } from 'react';
import { CarFront, History, Star, MapPin, ShieldCheck, IndianRupee } from 'lucide-react';
import { VEHICLES_BY_MODE, SERVICE_MODES } from '../data/mockData';

export function TransportScreen({ bookings, onQuickBookMode }) {
  const [subTab, setSubTab] = useState('available');

  return (
    <div style={{ padding: '14px 14px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div>
        <h1 style={{ fontSize: 19, fontWeight: 800, color: '#0f172a' }}>
          Transport & Bookings
        </h1>
        <p style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>
          Available vehicles nearby & your previous ride history
        </p>
      </div>

      {/* Sub-tab Switcher */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 6,
          background: '#e2e8f0',
          padding: 4,
          borderRadius: 12,
        }}
      >
        <button
          type="button"
          onClick={() => setSubTab('available')}
          style={{
            border: 'none',
            borderRadius: 9,
            padding: '8px',
            fontSize: 12,
            fontWeight: 700,
            cursor: 'pointer',
            background: subTab === 'available' ? '#ffffff' : 'transparent',
            color: subTab === 'available' ? '#0f172a' : '#475569',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
          }}
        >
          <CarFront size={14} />
          Available Transport
        </button>
        <button
          type="button"
          onClick={() => setSubTab('history')}
          style={{
            border: 'none',
            borderRadius: 9,
            padding: '8px',
            fontSize: 12,
            fontWeight: 700,
            cursor: 'pointer',
            background: subTab === 'history' ? '#ffffff' : 'transparent',
            color: subTab === 'history' ? '#0f172a' : '#475569',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
          }}
        >
          <History size={14} />
          Previous Bookings ({bookings.length})
        </button>
      </div>

      {subTab === 'available' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {SERVICE_MODES.map((mode) => (
            <div
              key={mode.id}
              style={{
                background: '#ffffff',
                borderRadius: 16,
                padding: 12,
                border: '1px solid #e2e8f0',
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
                <span style={{ fontSize: 13, fontWeight: 800, color: mode.accent }}>
                  {mode.label}
                </span>
                <button
                  type="button"
                  onClick={() => onQuickBookMode(mode.id)}
                  style={{
                    border: 'none',
                    background: mode.accentSoft,
                    color: mode.accent,
                    padding: '4px 9px',
                    borderRadius: 999,
                    fontSize: 10.5,
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  Book Now →
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                {VEHICLES_BY_MODE[mode.id].map((v) => (
                  <div
                    key={v.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '8px 10px',
                      background: '#f8fafc',
                      borderRadius: 12,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                      <span style={{ fontSize: 20 }}>{v.emoji}</span>
                      <div>
                        <div style={{ fontSize: 12, fontWeight: 700, color: '#0f172a' }}>
                          {v.name}
                        </div>
                        <div style={{ fontSize: 10.5, color: '#64748b' }}>
                          {v.vehicleNo} • ★ {v.rating} • {v.etaMins} min
                        </div>
                      </div>
                    </div>
                    <div style={{ fontSize: 11.5, fontWeight: 800, color: '#0f172a' }}>
                      ₹{v.baseFare}+
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {bookings.map((b) => (
            <div
              key={b.id}
              style={{
                background: '#ffffff',
                borderRadius: 16,
                padding: 12,
                border: '1px solid #e2e8f0',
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
                <span style={{ fontSize: 12, fontWeight: 800, color: '#0f172a' }}>
                  {b.vehicleName}
                </span>
                <span
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    padding: '2px 8px',
                    borderRadius: 999,
                    background: b.status === 'Confirmed' ? '#eff6ff' : '#ecfdf5',
                    color: b.status === 'Confirmed' ? '#1d4ed8' : '#059669',
                  }}
                >
                  {b.status}
                </span>
              </div>

              <div style={{ fontSize: 11, color: '#64748b', marginBottom: 6 }}>
                {b.date} • ID: {b.id} • OTP: <strong>{b.otp}</strong>
              </div>

              <div
                style={{
                  fontSize: 11.5,
                  color: '#334155',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 5,
                  marginBottom: 8,
                }}
              >
                <MapPin size={12} color="#1d4ed8" style={{ flexShrink: 0 }} />
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {b.from} → {b.to}
                </span>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  borderTop: '1px solid #f1f5f9',
                  paddingTop: 7,
                  fontSize: 11.5,
                  fontWeight: 700,
                }}
              >
                <span style={{ color: '#475569' }}>{b.distanceKm} km</span>
                <span
                  style={{
                    color: '#0f172a',
                    display: 'inline-flex',
                    alignItems: 'center',
                  }}
                >
                  <IndianRupee size={12} />
                  {b.amount}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
