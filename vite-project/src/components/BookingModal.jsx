import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  X,
  Phone,
  MessageSquare,
  Video,
  MapPin,
  Navigation,
  IndianRupee,
  Radio,
  BellRing,
  Camera,
} from 'lucide-react';
import { VehicleIcon } from './VehicleIcon';

export function BookingModal({ booking, onClose }) {
  const [showCamera, setShowCamera] = useState(false);
  const [activeCam, setActiveCam] = useState('CAM 01 • Cabin');
  const [liveTime, setLiveTime] = useState(() => new Date().toLocaleTimeString());

  useEffect(() => {
    if (!showCamera) return;
    const timer = setInterval(() => {
      setLiveTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, [showCamera]);

  if (!booking) return null;

  const isSchool = booking.mode === 'school';
  const accent = '#1d4ed8';

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 100,
        background: 'rgba(2, 6, 23, 0.62)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
      }}
    >
      <div
        style={{
          background: '#ffffff',
          borderTopLeftRadius: 26,
          borderTopRightRadius: 26,
          maxHeight: '92%',
          overflowY: 'auto',
          padding: '18px 16px 24px',
          boxShadow: '0 -10px 30px rgba(0,0,0,0.25)',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
            <CheckCircle2 size={22} color={accent} />
            <div>
              <div style={{ fontSize: 16, fontWeight: 800, color: '#0f172a' }}>
                Booking Confirmed
              </div>
              <div style={{ fontSize: 11, color: '#64748b' }}>
                {booking.id} • {booking.planLabel}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            style={{
              width: 30,
              height: 30,
              borderRadius: '50%',
              border: 'none',
              background: '#f1f5f9',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <X size={16} color="#334155" />
          </button>
        </div>

        {/* OTP Box */}
        <div
          style={{
            background: '#eff6ff',
            border: '1.5px dashed #1d4ed8',
            borderRadius: 16,
            padding: '12px 14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontSize: 11, fontWeight: 800, color: accent, letterSpacing: 0.4 }}>
              RIDE START OTP
            </div>
            <div style={{ fontSize: 11, color: '#475569', marginTop: 2 }}>
              Share at pickup point
            </div>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            {booking.otp.split('').map((digit, i) => (
              <span
                key={i}
                style={{
                  width: 32,
                  height: 36,
                  borderRadius: 9,
                  background: '#ffffff',
                  border: '1.5px solid #1d4ed8',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 17,
                  fontWeight: 800,
                  color: '#0f172a',
                }}
              >
                {digit}
              </span>
            ))}
          </div>
        </div>

        {/* School Van: Live Camera & Parent SMS Alerts */}
        {isSchool && (
          <div
            style={{
              background: '#0f172a',
              color: '#ffffff',
              borderRadius: 16,
              padding: 12,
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
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <BellRing size={14} color="#38bdf8" />
                <span style={{ fontSize: 11.5, fontWeight: 700 }}>
                  Parent SMS Sent • {booking.parentPhone}
                </span>
              </div>
              <span
                style={{
                  fontSize: 9.5,
                  background: 'rgba(56,189,248,0.2)',
                  color: '#38bdf8',
                  padding: '2px 7px',
                  borderRadius: 999,
                  fontWeight: 700,
                }}
              >
                LIVE
              </span>
            </div>

            <button
              type="button"
              onClick={() => setShowCamera((prev) => !prev)}
              style={{
                width: '100%',
                border: 'none',
                borderRadius: 10,
                padding: '9px 12px',
                background: showCamera ? '#dc2626' : '#1d4ed8',
                color: '#ffffff',
                fontSize: 12,
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 7,
                cursor: 'pointer',
              }}
            >
              <Video size={15} />
              <span>{showCamera ? 'Close Live Van Camera' : 'Watch Live In-Van Camera'}</span>
            </button>

            {showCamera && (
              <div
                style={{
                  marginTop: 10,
                  borderRadius: 12,
                  overflow: 'hidden',
                  border: '1px solid #334155',
                  background: '#020617',
                }}
              >
                <div
                  style={{
                    position: 'relative',
                    height: 140,
                    background:
                      'linear-gradient(160deg, #1e293b 0%, #0f172a 55%, #020617 100%)',
                    padding: 10,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      fontSize: 10,
                      fontWeight: 700,
                    }}
                  >
                    <span
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 5,
                        color: '#ef4444',
                        background: 'rgba(0,0,0,0.55)',
                        padding: '3px 7px',
                        borderRadius: 6,
                      }}
                    >
                      <Radio size={11} /> LIVE • {activeCam}
                    </span>
                    <span style={{ color: '#94a3b8', fontFamily: 'monospace' }}>{liveTime}</span>
                  </div>

                  <div style={{ textAlign: 'center', color: '#cbd5e1' }}>
                    <Camera size={26} color="#38bdf8" style={{ marginBottom: 4 }} />
                    <div style={{ fontSize: 11.5, fontWeight: 700 }}>
                      {booking.vehicleNo} • GPS Active
                    </div>
                    <div style={{ fontSize: 10, color: '#93c5fd' }}>
                      Seatbelts Checked • Attendant Onboard
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: 6 }}>
                    {['CAM 01 • Cabin', 'CAM 02 • Door', 'CAM 03 • Road'].map((cam) => (
                      <button
                        key={cam}
                        type="button"
                        onClick={() => setActiveCam(cam)}
                        style={{
                          flex: 1,
                          fontSize: 9.5,
                          fontWeight: 700,
                          padding: '4px 6px',
                          borderRadius: 6,
                          border: 'none',
                          cursor: 'pointer',
                          background: activeCam === cam ? '#38bdf8' : 'rgba(255,255,255,0.12)',
                          color: activeCam === cam ? '#0f172a' : '#e2e8f0',
                        }}
                      >
                        {cam.split(' • ')[1]}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Driver & Vehicle Info (No "Arriving in X min") */}
        <div
          style={{
            background: '#f8fafc',
            border: '1px solid #e2e8f0',
            borderRadius: 16,
            padding: 12,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
            <div
              style={{
                width: 46,
                height: 46,
                borderRadius: 12,
                background: '#ffffff',
                border: '1px solid #e2e8f0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <VehicleIcon
                type={
                  booking.mode === 'school'
                    ? 'school van'
                    : booking.mode === 'driver'
                      ? 'driver'
                      : booking.vehicleName
                }
                size={38}
              />
            </div>
            <div>
              <div style={{ fontSize: 13.5, fontWeight: 800, color: '#0f172a' }}>
                {booking.vehicleName}
              </div>
              <div style={{ fontSize: 11.5, color: '#475569', marginTop: 1 }}>
                {booking.driver} • ★ {booking.rating}
              </div>
              <div style={{ fontSize: 11, fontWeight: 700, color: accent, marginTop: 2 }}>
                {booking.vehicleNo}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 6 }}>
            <button
              type="button"
              title="Call Driver"
              style={{
                width: 34,
                height: 34,
                borderRadius: 10,
                border: '1px solid #cbd5e1',
                background: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <Phone size={15} color="#0f172a" />
            </button>
            <button
              type="button"
              title="Message Driver"
              style={{
                width: 34,
                height: 34,
                borderRadius: 10,
                border: '1px solid #cbd5e1',
                background: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <MessageSquare size={15} color="#0f172a" />
            </button>
          </div>
        </div>

        {/* Pickup Point, Drop & Fare */}
        <div
          style={{
            border: '1px solid #e2e8f0',
            borderRadius: 16,
            padding: 13,
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 9 }}>
            <MapPin size={15} color="#1d4ed8" style={{ marginTop: 2, flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: 10, fontWeight: 700, color: '#1d4ed8' }}>PICKUP POINT</div>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: '#0f172a', marginTop: 1 }}>
                {booking.from}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 9 }}>
            <Navigation size={15} color="#0f172a" style={{ marginTop: 2, flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: 10, fontWeight: 700, color: '#64748b' }}>DROP LOCATION</div>
              <div style={{ fontSize: 12.5, fontWeight: 600, color: '#0f172a', marginTop: 1 }}>
                {booking.to}
              </div>
            </div>
          </div>

          <div
            style={{
              borderTop: '1px solid #f1f5f9',
              paddingTop: 10,
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 10,
              textAlign: 'center',
            }}
          >
            <div style={{ background: '#f8fafc', padding: '8px 6px', borderRadius: 10 }}>
              <div style={{ fontSize: 10, color: '#64748b', fontWeight: 600 }}>Distance</div>
              <div style={{ fontSize: 14, fontWeight: 800, color: '#0f172a', marginTop: 1 }}>
                {booking.distanceKm} km
              </div>
            </div>
            <div style={{ background: '#eff6ff', padding: '8px 6px', borderRadius: 10 }}>
              <div style={{ fontSize: 10, color: '#1d4ed8', fontWeight: 700 }}>Amount to Pay</div>
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 800,
                  color: '#1d4ed8',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginTop: 1,
                }}
              >
                <IndianRupee size={13} />
                {booking.amount}
              </div>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          style={{
            width: '100%',
            padding: '12px 16px',
            borderRadius: 12,
            border: 'none',
            background: '#0f172a',
            color: '#ffffff',
            fontSize: 13.5,
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          Done
        </button>
      </div>
    </div>
  );
}
