import React, { useState } from 'react';
import { X, Building2, CheckCircle2, ShieldCheck, Users, CarFront, Sparkles } from 'lucide-react';

const CORPORATE_PLANS = [
  {
    id: 'corp-sedan',
    title: 'Corporate Sedan Fleet',
    subtitle: '4-Seater AC Cabs • Shift Pickup & Drop',
    price: '₹18,500',
    unit: '/cab /month',
    perEmployee: '₹85/trip approx',
    emoji: '🚗',
    features: ['GPS Live Tracking', 'Verified Uniformed Driver', 'Monthly GST Invoice'],
  },
  {
    id: 'corp-van',
    title: 'Executive AC Van Shuttle',
    subtitle: '10-Seater AC Van • Ideal for IT Teams',
    price: '₹36,000',
    unit: '/van /month',
    perEmployee: '₹55/trip approx',
    emoji: '🚐',
    popular: true,
    features: ['500m Hub or Doorstep', 'Automated Shift Roster', 'Dedicated Support'],
  },
  {
    id: 'corp-dedicated',
    title: '24x7 Dedicated Shift Fleet',
    subtitle: 'Mixed Cabs + Vans • Day & Night Shifts',
    price: '₹49,900',
    unit: '/pack /month',
    perEmployee: 'Custom SLA',
    emoji: '🏢',
    features: ['Admin Live Dashboard', 'SOS & Female Safety Escort', 'Priority Replacement'],
  },
];

export function CorporateServiceModal({ isOpen, onClose }) {
  const [selectedPlanId, setSelectedPlanId] = useState('corp-van');
  const [companyName, setCompanyName] = useState('');
  const [staffSize, setStaffSize] = useState('25–100');
  const [contactPhone, setContactPhone] = useState('');
  const [confirmedId, setConfirmedId] = useState(null);

  if (!isOpen) return null;

  const selectedPlan =
    CORPORATE_PLANS.find((p) => p.id === selectedPlanId) || CORPORATE_PLANS[1];

  const handleConfirm = (e) => {
    e.preventDefault();
    setConfirmedId(`CORP-${Math.floor(10000 + Math.random() * 89999)}`);
  };

  const handleResetAndClose = () => {
    setConfirmedId(null);
    onClose();
  };

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 110,
        background: 'rgba(15, 23, 42, 0.6)',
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
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 14,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 11,
                background: '#eff6ff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Building2 size={18} color="#1d4ed8" />
            </div>
            <div>
              <h2 style={{ fontSize: 16, fontWeight: 800, color: '#0f172a' }}>
                Corporate Cab & Van Service
              </h2>
              <p style={{ fontSize: 11, color: '#64748b' }}>
                Daily staff commute packages & pricing
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleResetAndClose}
            style={{
              width: 32,
              height: 32,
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

        {confirmedId ? (
          <div style={{ textAlign: 'center', padding: '14px 6px' }}>
            <CheckCircle2 size={44} color="#16a34a" style={{ marginBottom: 10 }} />
            <h3 style={{ fontSize: 17, fontWeight: 800, color: '#0f172a' }}>
              Corporate Service Booked!
            </h3>
            <p style={{ fontSize: 12, color: '#475569', marginTop: 4, marginBottom: 14 }}>
              Ref ID: <strong>{confirmedId}</strong> • Our fleet manager will activate your
              employee roster within 2 hours.
            </p>

            <div
              style={{
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
                borderRadius: 14,
                padding: 12,
                textAlign: 'left',
                marginBottom: 16,
                fontSize: 12,
                display: 'flex',
                flexDirection: 'column',
                gap: 5,
              }}
            >
              <div>
                <strong>Company:</strong> {companyName || 'Corporate Partner'}
              </div>
              <div>
                <strong>Package:</strong> {selectedPlan.title} ({selectedPlan.price}
                {selectedPlan.unit})
              </div>
              <div>
                <strong>Staff Size:</strong> {staffSize} employees
              </div>
            </div>

            <button
              type="button"
              onClick={handleResetAndClose}
              style={{
                width: '100%',
                border: 'none',
                borderRadius: 14,
                padding: '13px',
                background: '#0f172a',
                color: '#ffffff',
                fontSize: 13.5,
                fontWeight: 800,
                cursor: 'pointer',
              }}
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleConfirm} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {/* Package Cards with Pricing */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {CORPORATE_PLANS.map((plan) => {
                const active = plan.id === selectedPlanId;
                return (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => setSelectedPlanId(plan.id)}
                    style={{
                      position: 'relative',
                      border: active ? '2px solid #0f172a' : '1px solid #e2e8f0',
                      background: active ? '#f8fafc' : '#ffffff',
                      borderRadius: 15,
                      padding: '11px 12px',
                      textAlign: 'left',
                      cursor: 'pointer',
                    }}
                  >
                    {plan.popular && (
                      <span
                        style={{
                          position: 'absolute',
                          top: -8,
                          right: 12,
                          background: '#1d4ed8',
                          color: '#ffffff',
                          fontSize: 9,
                          fontWeight: 800,
                          padding: '2px 7px',
                          borderRadius: 999,
                        }}
                      >
                        MOST POPULAR
                      </span>
                    )}

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                        <span style={{ fontSize: 24 }}>{plan.emoji}</span>
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 800, color: '#0f172a' }}>
                            {plan.title}
                          </div>
                          <div style={{ fontSize: 10.5, color: '#64748b' }}>{plan.subtitle}</div>
                        </div>
                      </div>

                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: 14, fontWeight: 800, color: '#0f172a' }}>
                          {plan.price}
                        </div>
                        <div style={{ fontSize: 9.5, color: '#64748b' }}>{plan.unit}</div>
                      </div>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 6,
                        marginTop: 8,
                      }}
                    >
                      {plan.features.map((f) => (
                        <span
                          key={f}
                          style={{
                            fontSize: 9.5,
                            fontWeight: 600,
                            background: '#eff6ff',
                            color: '#1e40af',
                            padding: '2px 7px',
                            borderRadius: 6,
                          }}
                        >
                          ✓ {f}
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Quick Company Details */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <input
                type="text"
                required
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="Company / Office Name (e.g. UXDLAB Software)"
                style={{
                  border: '1px solid #cbd5e1',
                  borderRadius: 12,
                  padding: '10px 12px',
                  fontSize: 12.5,
                  outline: 'none',
                }}
              />

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                <input
                  type="tel"
                  required
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  placeholder="HR / Admin Phone"
                  style={{
                    border: '1px solid #cbd5e1',
                    borderRadius: 12,
                    padding: '10px 12px',
                    fontSize: 12.5,
                    outline: 'none',
                  }}
                />
                <select
                  value={staffSize}
                  onChange={(e) => setStaffSize(e.target.value)}
                  style={{
                    border: '1px solid #cbd5e1',
                    borderRadius: 12,
                    padding: '10px 10px',
                    fontSize: 12.5,
                    background: '#ffffff',
                    outline: 'none',
                  }}
                >
                  <option value="10–25">10–25 Staff</option>
                  <option value="25–100">25–100 Staff</option>
                  <option value="100+">100+ Staff</option>
                </select>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 11,
                color: '#475569',
              }}
            >
              <ShieldCheck size={14} color="#16a34a" />
              <span>Includes GST invoice, live GPS roster & 24x7 fleet replacement</span>
            </div>

            <button
              type="submit"
              style={{
                width: '100%',
                border: 'none',
                borderRadius: 14,
                padding: '13px 16px',
                background: '#0f172a',
                color: '#ffffff',
                fontSize: 13.5,
                fontWeight: 800,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Sparkles size={15} color="#fbbf24" />
                Book {selectedPlan.title}
              </span>
              <span>{selectedPlan.price}/mo →</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
