import React, { useState, useEffect } from 'react';
import { VehicleIcon } from './VehicleIcon';
import {
  CheckCircle2,
  X,
  Phone,
  MessageSquare,
  ShieldCheck,
  Video,
  MapPin,
  Navigation,
  IndianRupee,
  Radio,
  BellRing,
  Camera,
} from 'lucide-react';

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
  const accent =
    booking.mode === 'school'
      ? '#d97706'
      : booking.mode === 'driver'
        ? '#059669'
        : '#1d4ed8';

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 100,
        background: 'rgba(15, 23, 42, 0.58)',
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
          padding: '16px 16px 22px',
          boxShadow: '0 -10px 30px rgba(0,0,0,0.25)',
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <CheckCircle2 size={22} color="#16a34a" />
            <div>
              <div style={{ fontSize: 15, fontWeight: 800, color: '#0f172a' }}>
                Booking Confirmed!
              </div>
              <div style={{ fontSize: 11, color: '#64748b' }}>
                ID: {booking.id} • {booking.planLabel}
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
            background: isSchool ? '#fffbeb' : '#eff6ff',
            border: `1.5px dashed ${accent}`,
            borderRadius: 16,
            padding: '12px 14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 12,
          }}
        >
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: accent, textTransform: 'uppercase' }}>
              Ride Start OTP
            </div>
            <div style={{ fontSize: 11, color: '#475569', marginTop: 2 }}>
              Share with driver at pickup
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
                  border: `1.5px solid ${accent}`,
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
              marginBottom: 12,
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
                <BellRing size={14} color="#fbbf24" />
                <span style={{ fontSize: 11.5, fontWeight: 700 }}>
                  Parent SMS Sent to {booking.parentPhone}
                </span>
              </div>
              <span
                style={{
                  fontSize: 10,
                  background: 'rgba(34,197,94,0.2)',
                  color: '#4ade80',
                  padding: '2px 7px',
                  borderRadius: 999,
                  fontWeight: 700,
                }}
              >
                LIVE TRACKING
              </span>
            </div>
            <p style={{ fontSize: 11, color: '#cbd5e1', lineHeight: 1.4, marginBottom: 10 }}>
              “RouteMate Alert: {booking.vehicleName} ({booking.vehicleNo}) dispatched. OTP:{' '}
              {booking.otp}. Attendant: {booking.attendant || 'Verified Staff'}.”
            </p>

            <button
              type="button"
              onClick={() => setShowCamera((prev) => !prev)}
              style={{
                width: '100%',
                border: 'none',
                borderRadius: 10,
                padding: '9px 12px',
                background: showCamera ? '#dc2626' : '#f59e0b',
                color: showCamera ? '#ffffff' : '#0f172a',
                fontSize: 12,
                fontWeight: 800,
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
                    height: 145,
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

                  {/* Simulated Cabin / Door Visual */}
                  <div style={{ textAlign: 'center', color: '#cbd5e1' }}>
                    <Camera size={28} color="#38bdf8" style={{ marginBottom: 4 }} />
                    <div style={{ fontSize: 11.5, fontWeight: 700 }}>
                      {booking.vehicleNo} • Speed 26 km/h
                    </div>
                    <div style={{ fontSize: 10, color: '#4ade80' }}>
                      Seatbelts Checked • Lady Attendant Onboard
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

        {/* Driver & Vehicle Info */}
        <div
          style={{
            background: '#f8fafc',
            border: '1px solid #e2e8f0',
            borderRadius: 14,
            padding: 12,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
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
              <div style={{ fontSize: 13, fontWeight: 700, color: '#0f172a' }}>
                {booking.vehicleName}
              </div>
              <div style={{ fontSize: 11.5, color: '#475569' }}>
                {booking.driver} • ★ {booking.rating}
              </div>
              <div
                style={{
                  fontSize: 10.5,
                  fontWeight: 700,
                  color: accent,
                  marginTop: 2,
                }}
              >
                {booking.vehicleNo} • Arriving in {booking.etaMins} min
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

        {/* Route & Fare Breakdown */}
        <div
          style={{
            border: '1px solid #e2e8f0',
            borderRadius: 14,
            padding: 12,
            marginBottom: 14,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
            <MapPin size={15} color="#16a34a" style={{ marginTop: 2, flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: 10, fontWeight: 700, color: '#64748b' }}>PICKUP</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: '#0f172a' }}>{booking.from}</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
            <Navigation size={15} color="#dc2626" style={{ marginTop: 2, flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: 10, fontWeight: 700, color: '#64748b' }}>DROP</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: '#0f172a' }}>{booking.to}</div>
            </div>
          </div>

          <div
            style={{
              borderTop: '1px solid #f1f5f9',
              paddingTop: 8,
              marginTop: 2,
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 8,
              textAlign: 'center',
            }}
          >
            <div style={{ background: '#f8fafc', padding: '7px 4px', borderRadius: 10 }}>
              <div style={{ fontSize: 10, color: '#64748b', fontWeight: 600 }}>Distance</div>
              <div style={{ fontSize: 13, fontWeight: 800, color: '#0f172a' }}>
                {booking.distanceKm} km
              </div>
            </div>
            <div style={{ background: '#f8fafc', padding: '7px 4px', borderRadius: 10 }}>
              <div style={{ fontSize: 10, color: '#64748b', fontWeight: 600 }}>Est. Time</div>
              <div style={{ fontSize: 13, fontWeight: 800, color: '#0f172a' }}>
                {booking.tripDuration} min
              </div>
            </div>
            <div style={{ background: '#ecfdf5', padding: '7px 4px', borderRadius: 10 }}>
              <div style={{ fontSize: 10, color: '#059669', fontWeight: 600 }}>Amount to Pay</div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 800,
                  color: '#047857',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <IndianRupee size={12} />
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
            padding: '12px',
            borderRadius: 14,
            border: 'none',
            background: accent,
            color: '#ffffff',
            fontSize: 14,
            fontWeight: 700,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
          }}
        >
          <ShieldCheck size={17} />
          <span>Done • Track on Map</span>
        </button>
      </div>
    </div>
  );
}
