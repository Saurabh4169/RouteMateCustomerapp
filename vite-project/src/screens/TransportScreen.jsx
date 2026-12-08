import React, { useState } from 'react';
import { Calendar, ChevronDown, RotateCcw, ArrowRight } from 'lucide-react';
import { VehicleIcon } from '../components/VehicleIcon';

export function TransportScreen({ bookings, onQuickBookMode }) {
  const [categoryFilter, setCategoryFilter] = useState('all');

  const filteredBookings = bookings.filter(
    (b) => categoryFilter === 'all' || b.mode === categoryFilter
  );

  const getVehicleType = (b) => {
    if (b.mode === 'school') return 'school van';
    if (b.mode === 'driver') return 'driver';
    if (b.vehicleName?.toLowerCase().includes('auto')) return 'auto';
    if (b.vehicleName?.toLowerCase().includes('van')) return 'van';
    return 'car';
  };

  return (
    <div style={{ padding: '14px 14px 28px', background: '#ffffff', minHeight: '100%' }}>
      {/* Header */}
      <h1 style={{ fontSize: 22, fontWeight: 800, color: '#0f172a', marginBottom: 12 }}>
        Activity
      </h1>

      {/* Filter Pills: Category | Services */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
        <button
          type="button"
          onClick={() =>
            setCategoryFilter((prev) =>
              prev === 'all'
                ? 'office'
                : prev === 'office'
                  ? 'school'
                  : prev === 'school'
                    ? 'driver'
                    : 'all'
            )
          }
          style={{
            border: '1px solid #cbd5e1',
            background: categoryFilter !== 'all' ? '#eff6ff' : '#ffffff',
            color: categoryFilter !== 'all' ? '#1d4ed8' : '#0f172a',
            borderRadius: 999,
            padding: '6px 13px',
            fontSize: 12,
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            gap: 5,
            cursor: 'pointer',
          }}
        >
          <span>
            {categoryFilter === 'all'
              ? 'Category'
              : categoryFilter === 'office'
                ? 'Office'
                : categoryFilter === 'school'
                  ? 'School Van'
                  : 'Driver'}
          </span>
          <ChevronDown size={13} />
        </button>

        <button
          type="button"
          onClick={() => setCategoryFilter('all')}
          style={{
            border: '1px solid #cbd5e1',
            background: '#ffffff',
            color: '#0f172a',
            borderRadius: 999,
            padding: '6px 13px',
            fontSize: 12,
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            gap: 5,
            cursor: 'pointer',
          }}
        >
          <span>Services</span>
          <ChevronDown size={13} />
        </button>
      </div>

      {/* Upcoming Section (Exact Reference Layout) */}
      <div style={{ marginBottom: 20 }}>
        <h2 style={{ fontSize: 16, fontWeight: 800, color: '#0f172a', marginBottom: 10 }}>
          Upcoming
        </h2>
        <button
          type="button"
          onClick={() => onQuickBookMode('office')}
          style={{
            width: '100%',
            border: '1px solid #e2e8f0',
            background: '#ffffff',
            borderRadius: 16,
            padding: '13px 14px',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            cursor: 'pointer',
            textAlign: 'left',
          }}
        >
          <div
            style={{
              width: 42,
              height: 42,
              borderRadius: 12,
              background: '#eff6ff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Calendar size={20} color="#1d4ed8" />
          </div>
          <div>
            <div style={{ fontSize: 13.5, fontWeight: 800, color: '#0f172a' }}>
              You have no upcoming trips
            </div>
            <div
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: '#1d4ed8',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                marginTop: 2,
              }}
            >
              <span>Reserve your trip</span>
              <ArrowRight size={13} />
            </div>
          </div>
        </button>
      </div>

      {/* Past Section (ONLY Past Bookings — Exact Reference Layout) */}
      <div>
        <h2 style={{ fontSize: 16, fontWeight: 800, color: '#0f172a', marginBottom: 12 }}>Past</h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {filteredBookings.map((b) => {
            const parts = b.date.split(',');
            const datePart = parts[0] || 'Dec 7';
            const timePart = parts[1]?.trim() || '09:15 AM';
            const [dayOrMonth, numOrDay] = datePart.split(' ');

            return (
              <div
                key={b.id}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 10,
                }}
              >
                {/* Left Date Pill */}
                <div
                  style={{
                    width: 44,
                    padding: '8px 4px',
                    borderRadius: 12,
                    background: '#f1f5f9',
                    textAlign: 'center',
                    flexShrink: 0,
                  }}
                >
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#475569' }}>
                    {dayOrMonth}
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 800, color: '#0f172a' }}>
                    {numOrDay || '7'}
                  </div>
                </div>

                {/* Right Booking Card */}
                <div
                  style={{
                    flex: 1,
                    border: '1px solid #e2e8f0',
                    borderRadius: 16,
                    padding: 12,
                    background: '#ffffff',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 11 }}>
                    <div
                      style={{
                        width: 52,
                        height: 52,
                        borderRadius: 14,
                        background: '#f8fafc',
                        border: '1px solid #e2e8f0',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <VehicleIcon type={getVehicleType(b)} size={42} />
                    </div>

                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: 11.5, color: '#64748b', fontWeight: 600 }}>
                        {b.vehicleName} • {timePart}
                      </div>
                      <div
                        style={{
                          fontSize: 14,
                          fontWeight: 800,
                          color: '#0f172a',
                          marginTop: 2,
                          lineHeight: 1.25,
                        }}
                      >
                        {b.to}
                      </div>
                      <div style={{ fontSize: 12, color: '#475569', marginTop: 3 }}>
                        ₹{b.amount} • {b.distanceKm} km • {b.status}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onQuickBookMode(b.mode)}
                    style={{
                      marginTop: 10,
                      border: 'none',
                      borderRadius: 999,
                      padding: '7px 14px',
                      background: '#eff6ff',
                      color: '#1d4ed8',
                      fontSize: 12,
                      fontWeight: 700,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      cursor: 'pointer',
                    }}
                  >
                    <RotateCcw size={13} />
                    <span>Rebook</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
