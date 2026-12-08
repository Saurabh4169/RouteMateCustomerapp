import React, { useState } from 'react';
import { QrCode, CheckCircle2, ShieldCheck, Sparkles, Clock } from 'lucide-react';
import { SERVICE_MODES, SUBSCRIPTION_PLANS } from '../data/mockData';

export function PassesScreen({ passes, onActivatePass }) {
  const [buyMode, setBuyMode] = useState('office');
  const activeService = SERVICE_MODES.find((m) => m.id === buyMode) || SERVICE_MODES[0];
  const plans = SUBSCRIPTION_PLANS[buyMode] || [];

  return (
    <div style={{ padding: '14px 14px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div>
        <h1 style={{ fontSize: 19, fontWeight: 800, color: '#0f172a' }}>My Passes & Plans</h1>
        <p style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>
          Save up to 50% with 1 Day, 7 Days, 1 Month & 3 Months passes
        </p>
      </div>

      {/* Active Passes */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {passes.map((pass) => {
          const isSchool = pass.mode === 'school';
          const isDriver = pass.mode === 'driver';
          const cardBg = isSchool
            ? 'linear-gradient(135deg, #b45309 0%, #f59e0b 100%)'
            : isDriver
              ? 'linear-gradient(135deg, #047857 0%, #10b981 100%)'
              : 'linear-gradient(135deg, #1d4ed8 0%, #3b82f6 100%)';

          return (
            <div
              key={pass.id}
              style={{
                background: cardBg,
                color: '#ffffff',
                borderRadius: 20,
                padding: 15,
                boxShadow: '0 8px 22px rgba(15, 23, 42, 0.16)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 10,
                }}
              >
                <span
                  style={{
                    fontSize: 10,
                    fontWeight: 800,
                    background: 'rgba(255,255,255,0.2)',
                    padding: '3px 8px',
                    borderRadius: 999,
                    textTransform: 'uppercase',
                  }}
                >
                  {pass.status} • {pass.id}
                </span>
                <QrCode size={22} />
              </div>

              <div style={{ fontSize: 15, fontWeight: 800, marginBottom: 4 }}>{pass.title}</div>
              <div style={{ fontSize: 11.5, opacity: 0.9, marginBottom: 12 }}>{pass.route}</div>

              <div
                style={{
                  background: 'rgba(15, 23, 42, 0.22)',
                  borderRadius: 12,
                  padding: '9px 12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ fontSize: 10, opacity: 0.85 }}>RIDES LEFT</div>
                  <div style={{ fontSize: 14, fontWeight: 800 }}>
                    {pass.ridesLeft} / {pass.totalRides}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 10, opacity: 0.85 }}>VALID TILL</div>
                  <div style={{ fontSize: 13, fontWeight: 700 }}>{pass.validTill}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Buy / Upgrade Pass */}
      <div
        style={{
          background: '#ffffff',
          borderRadius: 18,
          padding: 14,
          border: '1px solid #e2e8f0',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
          <Sparkles size={16} color={activeService.accent} />
          <h2 style={{ fontSize: 14.5, fontWeight: 800, color: '#0f172a' }}>
            Buy New Subscription Pass
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 6,
            marginBottom: 12,
          }}
        >
          {SERVICE_MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setBuyMode(m.id)}
              style={{
                border: `1.5px solid ${buyMode === m.id ? m.accent : '#e2e8f0'}`,
                background: buyMode === m.id ? m.accentSoft : '#ffffff',
                color: buyMode === m.id ? m.accent : '#475569',
                borderRadius: 10,
                padding: '7px 4px',
                fontSize: 11,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {m.shortLabel}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {plans.map((plan) => (
            <div
              key={plan.id}
              style={{
                border: '1px solid #e2e8f0',
                borderRadius: 14,
                padding: '10px 12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: '#f8fafc',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontSize: 13, fontWeight: 800, color: '#0f172a' }}>
                    {plan.label}
                  </span>
                  {plan.save && (
                    <span
                      style={{
                        fontSize: 9.5,
                        fontWeight: 800,
                        background: activeService.accentSoft,
                        color: activeService.accent,
                        padding: '2px 6px',
                        borderRadius: 999,
                      }}
                    >
                      {plan.save}
                    </span>
                  )}
                </div>
                <div
                  style={{
                    fontSize: 11,
                    color: '#64748b',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                    marginTop: 2,
                  }}
                >
                  <Clock size={11} />
                  <span>
                    {plan.subtitle} • {plan.perDay}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onActivatePass(buyMode, plan)}
                style={{
                  border: 'none',
                  borderRadius: 10,
                  padding: '8px 12px',
                  background: activeService.accent,
                  color: '#ffffff',
                  fontSize: 12,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                ₹{plan.price}
              </button>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: 12,
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontSize: 11,
            color: '#475569',
          }}
        >
          <ShieldCheck size={14} color="#16a34a" />
          <span>Instant activation • Pause or reschedule rides anytime</span>
        </div>
      </div>
    </div>
  );
}
