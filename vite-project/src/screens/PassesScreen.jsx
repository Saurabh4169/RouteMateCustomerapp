import React, { useState } from 'react';
import {
  Sparkles,
  Ticket,
  ShieldCheck,
  CheckCircle2,
  MapPin,
  LocateFixed,
  ChevronDown,
  QrCode,
  Navigation,
  X,
} from 'lucide-react';
import {
  SERVICE_MODES,
  DESTINATION_SUGGESTIONS,
  calculateDistanceKm,
} from '../data/mockData';

const PASS_CATALOG = [
  {
    id: '7d',
    label: '7 Days',
    badge: 'QUICK STARTER',
    durationLabel: '7 Days',
    title: '7 Days Flex Pass',
    rides: 14,
    basePrice: 899,
    strikePrice: 1080,
    saveText: 'Save 17%',
    bullets: [
      '14 assured AC rides across your route',
      'Zero surge pricing during peak hours',
      'Free reschedule up to 2 hours prior',
    ],
  },
  {
    id: '1m',
    label: '1 Month',
    badge: 'MOST POPULAR',
    durationLabel: '30 Days',
    title: '1 Month Smart Pass',
    rides: 50,
    basePrice: 2999,
    strikePrice: 3800,
    saveText: 'Save 21%',
    bullets: [
      '50 assured AC rides + priority boarding',
      'Unlimited leave pauses & morning/evening swaps',
      '10% off Guest & weekend expressway rides',
      '₹150 instant cashback in RouteMate Credits',
    ],
  },
  {
    id: '3m',
    label: '3 Months',
    badge: 'BEST VALUE',
    durationLabel: '90 Days',
    title: '3 Months Pro Pass',
    rides: 150,
    basePrice: 7999,
    strikePrice: 10800,
    saveText: 'Save 26%',
    bullets: [
      '150 assured rides across Noida corridors',
      'Guaranteed front or window seat lock',
      '2 free Personal Driver shifts per quarter',
      '₹350 Wallet bonus + 24×7 priority support',
    ],
    featured: true,
  },
];

export function PassesScreen({
  passes,
  currentLocation,
  isLocating,
  onFetchLiveLocation,
  onActivatePass,
}) {
  const [viewTab, setViewTab] = useState('explore'); // 'explore' | 'my'
  const [filterId, setFilterId] = useState('all'); // 'all' | '7d' | '1m' | '3m'
  const [serviceMode, setServiceMode] = useState('office');

  // Location gate: passes show once Pickup & Drop are entered
  const [pickup, setPickup] = useState(currentLocation.name);
  const [selectedDrop, setSelectedDrop] = useState(null);
  const [showDropMenu, setShowDropMenu] = useState(false);

  const hasRoute = Boolean(pickup.trim() && selectedDrop);

  const routeKm = selectedDrop
    ? calculateDistanceKm(
        currentLocation.lat,
        currentLocation.lng,
        selectedDrop.lat,
        selectedDrop.lng
      )
    : 0;

  const multiplier = selectedDrop ? Math.max(1, Math.min(2.2, routeKm / 6)) : 1;

  const visiblePlans = PASS_CATALOG.filter(
    (p) => filterId === 'all' || p.id === filterId
  ).map((p) => {
    const modeBoost = serviceMode === 'driver' ? 2.4 : serviceMode === 'school' ? 1.15 : 1;
    const price = Math.round((p.basePrice * multiplier * modeBoost) / 10) * 10 - 1;
    const strike = Math.round((p.strikePrice * multiplier * modeBoost) / 10) * 10;
    const days = p.id === '7d' ? 7 : p.id === '1m' ? 30 : 90;
    return {
      ...p,
      price,
      strike,
      perDay: Math.round(price / days),
    };
  });

  return (
    <div style={{ padding: '14px 14px 28px', background: '#f8fafc', minHeight: '100%' }}>
      <h1 style={{ fontSize: 22, fontWeight: 800, color: '#0f172a', marginBottom: 12 }}>
        Passes
      </h1>

      {/* Top Segmented Control: Explore Passes | My Passes */}
      <div
        style={{
          background: '#ffffff',
          borderRadius: 999,
          padding: 4,
          border: '1px solid #e2e8f0',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 4,
          marginBottom: 14,
        }}
      >
        <button
          type="button"
          onClick={() => setViewTab('explore')}
          style={{
            border: 'none',
            borderRadius: 999,
            padding: '9px 8px',
            background: viewTab === 'explore' ? '#eff6ff' : 'transparent',
            color: viewTab === 'explore' ? '#1d4ed8' : '#64748b',
            fontSize: 12.5,
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
            cursor: 'pointer',
          }}
        >
          <Sparkles size={14} />
          <span>Explore Passes</span>
        </button>

        <button
          type="button"
          onClick={() => setViewTab('my')}
          style={{
            border: 'none',
            borderRadius: 999,
            padding: '9px 8px',
            background: viewTab === 'my' ? '#eff6ff' : 'transparent',
            color: viewTab === 'my' ? '#1d4ed8' : '#64748b',
            fontSize: 12.5,
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
            cursor: 'pointer',
          }}
        >
          <Ticket size={14} />
          <span>My Passes</span>
          <span
            style={{
              background: '#dbeafe',
              color: '#1d4ed8',
              fontSize: 10.5,
              fontWeight: 800,
              padding: '1px 7px',
              borderRadius: 999,
            }}
          >
            {passes.length}
          </span>
        </button>
      </div>

      {viewTab === 'my' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {passes.map((pass) => (
            <div
              key={pass.id}
              style={{
                position: 'relative',
                borderRadius: 20,
                overflow: 'hidden',
                color: '#ffffff',
                background: '#0f172a',
                boxShadow: '0 10px 24px rgba(15, 23, 42, 0.18)',
              }}
            >
              <img
                src="/pass-office.jpg"
                alt={pass.title}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  opacity: 0.65,
                }}
              />
              <div
                style={{
                  position: 'relative',
                  zIndex: 2,
                  padding: 16,
                  background:
                    'linear-gradient(95deg, rgba(2,6,23,0.92) 0%, rgba(29,78,216,0.65) 100%)',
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
                      background: '#facc15',
                      color: '#0f172a',
                      padding: '3px 9px',
                      borderRadius: 999,
                    }}
                  >
                    ACTIVE • {pass.id}
                  </span>
                  <QrCode size={22} />
                </div>

                <div style={{ fontSize: 16, fontWeight: 800, marginBottom: 4 }}>{pass.title}</div>
                <div style={{ fontSize: 11.5, color: '#dbeafe', marginBottom: 12 }}>
                  {pass.route}
                </div>

                <div
                  style={{
                    background: 'rgba(2, 6, 23, 0.55)',
                    borderRadius: 12,
                    padding: '9px 12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <div style={{ fontSize: 9.5, color: '#93c5fd' }}>RIDES LEFT</div>
                    <div style={{ fontSize: 14, fontWeight: 800 }}>
                      {pass.ridesLeft} / {pass.totalRides}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 9.5, color: '#93c5fd' }}>VALID TILL</div>
                    <div style={{ fontSize: 13, fontWeight: 700 }}>{pass.validTill}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* Hero Banner (Navy + Royal Blue with AI Image) */}
          <div
            style={{
              position: 'relative',
              borderRadius: 20,
              overflow: 'hidden',
              color: '#ffffff',
              background: '#0f172a',
              boxShadow: '0 10px 24px rgba(15, 23, 42, 0.16)',
            }}
          >
            <img
              src="/pass-office.jpg"
              alt="RouteMate Pass"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                opacity: 0.72,
              }}
            />
            <div
              style={{
                position: 'relative',
                zIndex: 2,
                padding: '16px',
                background:
                  'linear-gradient(100deg, rgba(2,6,23,0.92) 0%, rgba(29,78,216,0.68) 100%)',
              }}
            >
              <span
                style={{
                  display: 'inline-block',
                  background: '#facc15',
                  color: '#0f172a',
                  fontSize: 10,
                  fontWeight: 800,
                  padding: '3px 9px',
                  borderRadius: 999,
                  marginBottom: 8,
                }}
              >
                👑 ROUTEMATE PASS
              </span>

              <h2 style={{ fontSize: 18, fontWeight: 800, lineHeight: 1.2, marginBottom: 6 }}>
                One Pass. Every Noida Ride Covered.
              </h2>
              <p style={{ fontSize: 11.5, color: '#dbeafe', lineHeight: 1.45, marginBottom: 12 }}>
                Save up to 26% with zero peak surge, priority window seats & instant leave pauses.
              </p>

              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span
                  style={{
                    background: 'rgba(255,255,255,0.16)',
                    padding: '6px 10px',
                    borderRadius: 999,
                    fontSize: 11,
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  <ShieldCheck size={13} color="#facc15" /> Verified AC Fleet
                </span>
                <button
                  type="button"
                  onClick={() => setViewTab('my')}
                  style={{
                    border: 'none',
                    background: '#ffffff',
                    color: '#0f172a',
                    padding: '6px 12px',
                    borderRadius: 999,
                    fontSize: 11,
                    fontWeight: 800,
                    cursor: 'pointer',
                  }}
                >
                  My Passes ({passes.length}) →
                </button>
              </div>
            </div>
          </div>

          {/* Pickup & Drop Location Gate (Passes appear after selecting both) */}
          <div
            style={{
              background: '#ffffff',
              borderRadius: 18,
              padding: 13,
              border: '1px solid #dbeafe',
              boxShadow: '0 4px 12px rgba(29, 78, 216, 0.06)',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 9,
              }}
            >
              <span style={{ fontSize: 13, fontWeight: 800, color: '#0f172a' }}>
                Enter Pickup & Drop to View Passes
              </span>
              {hasRoute && (
                <span
                  style={{
                    fontSize: 10.5,
                    fontWeight: 700,
                    color: '#1d4ed8',
                    background: '#eff6ff',
                    padding: '3px 8px',
                    borderRadius: 999,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  <Navigation size={10} /> {routeKm} km
                </span>
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {/* Pickup Input */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: 12,
                  padding: '8px 10px',
                }}
              >
                <MapPin size={14} color="#1d4ed8" style={{ flexShrink: 0 }} />
                <input
                  type="text"
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  placeholder="Enter pickup location"
                  style={{
                    flex: 1,
                    border: 'none',
                    background: 'transparent',
                    outline: 'none',
                    fontSize: 12,
                    fontWeight: 600,
                    color: '#0f172a',
                  }}
                />
                <button
                  type="button"
                  onClick={() => {
                    onFetchLiveLocation();
                    setPickup(currentLocation.name);
                  }}
                  style={{
                    border: 'none',
                    background: '#eff6ff',
                    color: '#1d4ed8',
                    borderRadius: 8,
                    padding: '4px 8px',
                    fontSize: 10,
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 3,
                    cursor: 'pointer',
                  }}
                >
                  <LocateFixed size={11} />
                  {isLocating ? '...' : 'GPS'}
                </button>
              </div>

              {/* Drop Selector */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <button
                  type="button"
                  onClick={() => setShowDropMenu((p) => !p)}
                  style={{
                    flex: 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                    background: '#f8fafc',
                    border: `1px solid ${selectedDrop ? '#1d4ed8' : '#e2e8f0'}`,
                    borderRadius: 12,
                    padding: '9px 10px',
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                    <MapPin size={14} color="#0f172a" style={{ flexShrink: 0 }} />
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 600,
                        color: selectedDrop ? '#0f172a' : '#64748b',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {selectedDrop ? selectedDrop.name : 'Select drop location'}
                    </span>
                  </div>
                  <ChevronDown size={14} color="#64748b" />
                </button>

                {selectedDrop && (
                  <button
                    type="button"
                    onClick={() => setSelectedDrop(null)}
                    title="Clear drop"
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 10,
                      border: '1px solid #e2e8f0',
                      background: '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                    }}
                  >
                    <X size={14} color="#64748b" />
                  </button>
                )}
              </div>

              {showDropMenu && (
                <div
                  style={{
                    background: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    borderRadius: 12,
                    padding: 5,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 4,
                  }}
                >
                  {DESTINATION_SUGGESTIONS.map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => {
                        setSelectedDrop(d);
                        setShowDropMenu(false);
                      }}
                      style={{
                        border: 'none',
                        background: selectedDrop?.id === d.id ? '#eff6ff' : '#ffffff',
                        borderRadius: 8,
                        padding: '8px 10px',
                        textAlign: 'left',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <span style={{ fontSize: 12, fontWeight: 700, color: '#0f172a' }}>
                        {d.name}
                      </span>
                      <span style={{ fontSize: 10.5, fontWeight: 700, color: '#1d4ed8' }}>
                        {d.distanceKm} km
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Conditional Passes Display: Only shown after Pickup + Drop are selected */}
          {!hasRoute ? (
            <div
              style={{
                background: '#ffffff',
                borderRadius: 18,
                padding: '22px 16px',
                textAlign: 'center',
                border: '1px dashed #93c5fd',
              }}
            >
              <MapPin size={26} color="#1d4ed8" style={{ marginBottom: 8 }} />
              <div style={{ fontSize: 13.5, fontWeight: 800, color: '#0f172a' }}>
                Select your drop location above
              </div>
              <p style={{ fontSize: 11.5, color: '#64748b', marginTop: 4 }}>
                7-Day, 1-Month & 3-Month passes are tailored to your pickup & drop distance.
              </p>
            </div>
          ) : (
            <>
              {/* Service Mode Pills */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
                {SERVICE_MODES.map((m) => {
                  const active = serviceMode === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setServiceMode(m.id)}
                      style={{
                        border: active ? '1.5px solid #1d4ed8' : '1px solid #e2e8f0',
                        background: active ? '#eff6ff' : '#ffffff',
                        color: active ? '#1d4ed8' : '#475569',
                        borderRadius: 11,
                        padding: '7px 4px',
                        fontSize: 11,
                        fontWeight: 800,
                        cursor: 'pointer',
                      }}
                    >
                      {m.label}
                    </button>
                  );
                })}
              </div>

              {/* Filter Pills: All Plans | 7 Days | 1 Month | 3 Months */}
              <div style={{ display: 'flex', gap: 7, overflowX: 'auto', paddingBottom: 2 }}>
                {[
                  { id: 'all', label: 'All Plans' },
                  { id: '7d', label: '7 Days' },
                  { id: '1m', label: '1 Month' },
                  { id: '3m', label: '3 Months' },
                ].map((f) => {
                  const active = filterId === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFilterId(f.id)}
                      style={{
                        border: active ? 'none' : '1px solid #e2e8f0',
                        background: active ? '#1d4ed8' : '#ffffff',
                        color: active ? '#ffffff' : '#475569',
                        borderRadius: 999,
                        padding: '6px 13px',
                        fontSize: 11.5,
                        fontWeight: 700,
                        whiteSpace: 'nowrap',
                        cursor: 'pointer',
                      }}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>

              {/* Pass Cards (Reference Layout in Blue + White + Navy Blue) */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {visiblePlans.map((plan) => (
                  <div
                    key={plan.id}
                    style={{
                      background: '#ffffff',
                      borderRadius: 18,
                      border: plan.featured ? '1.5px solid #1d4ed8' : '1px solid #e2e8f0',
                      overflow: 'hidden',
                      boxShadow: '0 4px 14px rgba(15, 23, 42, 0.05)',
                    }}
                  >
                    {/* Card Top Header */}
                    <div
                      style={{
                        padding: '13px 14px',
                        background: plan.featured
                          ? 'linear-gradient(120deg, #020617 0%, #1d4ed8 100%)'
                          : 'linear-gradient(180deg, #eff6ff 0%, #ffffff 100%)',
                        color: plan.featured ? '#ffffff' : '#0f172a',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                      }}
                    >
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <span
                            style={{
                              fontSize: 9.5,
                              fontWeight: 800,
                              background: plan.featured ? '#facc15' : '#1d4ed8',
                              color: plan.featured ? '#0f172a' : '#ffffff',
                              padding: '3px 8px',
                              borderRadius: 999,
                            }}
                          >
                            {plan.badge}
                          </span>
                          <span
                            style={{
                              fontSize: 10,
                              fontWeight: 700,
                              background: plan.featured ? 'rgba(255,255,255,0.16)' : '#f1f5f9',
                              color: plan.featured ? '#ffffff' : '#475569',
                              padding: '3px 8px',
                              borderRadius: 999,
                            }}
                          >
                            {plan.durationLabel}
                          </span>
                        </div>
                        <div style={{ fontSize: 16, fontWeight: 800, marginTop: 7 }}>
                          {plan.title}
                        </div>
                        <div
                          style={{
                            fontSize: 11.5,
                            color: plan.featured ? '#dbeafe' : '#64748b',
                            marginTop: 2,
                          }}
                        >
                          {plan.rides} assured rides • ~₹{plan.perDay}/day
                        </div>
                      </div>

                      <div style={{ textAlign: 'right' }}>
                        <div
                          style={{
                            fontSize: 18,
                            fontWeight: 800,
                            color: plan.featured ? '#facc15' : '#1d4ed8',
                          }}
                        >
                          ₹{plan.price}
                        </div>
                        <div
                          style={{
                            fontSize: 11,
                            color: plan.featured ? '#cbd5e1' : '#94a3b8',
                            textDecoration: 'line-through',
                          }}
                        >
                          ₹{plan.strike}
                        </div>
                        <span
                          style={{
                            display: 'inline-block',
                            marginTop: 3,
                            fontSize: 9.5,
                            fontWeight: 800,
                            background: plan.featured ? 'rgba(255,255,255,0.18)' : '#dbeafe',
                            color: plan.featured ? '#ffffff' : '#1d4ed8',
                            padding: '2px 7px',
                            borderRadius: 999,
                          }}
                        >
                          {plan.saveText}
                        </span>
                      </div>
                    </div>

                    {/* Bullet Points + Buy Pass CTA */}
                    <div style={{ padding: '10px 14px 13px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 12 }}>
                        {plan.bullets.map((b) => (
                          <div
                            key={b}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: 7,
                              fontSize: 11.5,
                              color: '#334155',
                            }}
                          >
                            <CheckCircle2 size={14} color="#1d4ed8" style={{ flexShrink: 0 }} />
                            <span>{b}</span>
                          </div>
                        ))}
                      </div>

                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          borderTop: '1px solid #f1f5f9',
                          paddingTop: 10,
                        }}
                      >
                        <span style={{ fontSize: 10.5, color: '#64748b' }}>
                          Instant activation • {routeKm} km route
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onActivatePass(
                              serviceMode,
                              { id: plan.id, label: plan.label, price: plan.price },
                              `${pickup.split(',')[0]} → ${selectedDrop.name}`
                            )
                          }
                          style={{
                            border: 'none',
                            borderRadius: 12,
                            padding: '9px 16px',
                            background: '#1d4ed8',
                            color: '#ffffff',
                            fontSize: 12,
                            fontWeight: 800,
                            cursor: 'pointer',
                          }}
                        >
                          Buy Pass
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
