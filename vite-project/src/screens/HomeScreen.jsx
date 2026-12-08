import React, { useState } from 'react';
import {
  Search,
  Calendar,
  Clock,
  ChevronRight,
  ChevronDown,
  Bell,
  ArrowLeft,
  Plus,
  Home as HomeIcon,
  Briefcase,
  Star,
  MapPin,
  Globe,
  LocateFixed,
  Tag,
  CreditCard,
  ShieldCheck,
  Video,
  Footprints,
  User,
  Sparkles,
  ArrowRight,
  GraduationCap,
  Send,
} from 'lucide-react';
import { LiveMap } from '../components/LiveMap';
import { HomePromoFooter } from '../components/HomePromoFooter';
import { VehicleIcon } from '../components/VehicleIcon';
import {
  SERVICE_MODES,
  NEAREST_PICKUP_HUBS,
  DESTINATION_SUGGESTIONS,
  VEHICLES_BY_MODE,
  SUBSCRIPTION_PLANS,
  calculateDistanceKm,
} from '../data/mockData';

export function HomeScreen({
  serviceMode,
  onChangeServiceMode,
  currentLocation,
  isLocating,
  onFetchLiveLocation,
  destination,
  onSelectDestination,
  parentAlertsEnabled,
  onToggleParentAlerts,
  parentPhone,
  onConfirmBooking,
  onGoToPasses,
  onOpenCorporateService,
}) {
  // 4-step Uber-style flow: 'home' | 'plan' | 'choose' | 'confirm_spot'
  const [step, setStep] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [pickupTimeLabel, setPickupTimeLabel] = useState('Pick-up now');
  const [riderFor, setRiderFor] = useState('For me');
  const [selectedHubId, setSelectedHubId] = useState(NEAREST_PICKUP_HUBS[0].id);
  const [selectedVehicleId, setSelectedVehicleId] = useState(VEHICLES_BY_MODE[serviceMode][0].id);
  const [selectedPlanId, setSelectedPlanId] = useState('1d');
  const [paymentMethod, setPaymentMethod] = useState('UPI / Cash');

  const activeService = SERVICE_MODES.find((m) => m.id === serviceMode) || SERVICE_MODES[0];
  const vehicles = VEHICLES_BY_MODE[serviceMode] || [];
  const selectedVehicle = vehicles.find((v) => v.id === selectedVehicleId) || vehicles[0];
  const plans = SUBSCRIPTION_PLANS[serviceMode] || [];
  const selectedPlan = plans.find((p) => p.id === selectedPlanId) || plans[0];
  const nearestHub =
    NEAREST_PICKUP_HUBS.find((h) => h.id === selectedHubId) || NEAREST_PICKUP_HUBS[0];

  const distanceKm = destination
    ? calculateDistanceKm(
        currentLocation.lat,
        currentLocation.lng,
        destination.lat,
        destination.lng
      )
    : 4.8;

  const etaMins = Math.max(12, Math.round(distanceKm * 2.4));
  const singleRideFare = selectedVehicle
    ? Math.round(selectedVehicle.baseFare + distanceKm * selectedVehicle.perKm)
    : 99;

  const finalAmount = selectedPlan.id === '1d' ? singleRideFare : selectedPlan.price;

  const filteredDestinations = DESTINATION_SUGGESTIONS.filter(
    (d) =>
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.subtitle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleModeSwitch = (modeId) => {
    onChangeServiceMode(modeId);
    const first = VEHICLES_BY_MODE[modeId]?.[0];
    if (first) setSelectedVehicleId(first.id);
    if (modeId === 'school') {
      setRiderFor('For Child');
    } else {
      setRiderFor('For me');
    }
  };

  const handleSelectDestAndProceed = (dest) => {
    onSelectDestination(dest);
    setStep('choose');
  };

  const handleFinalConfirmPickup = () => {
    const otp = String(Math.floor(1000 + Math.random() * 9000));
    const pickupText =
      serviceMode === 'office'
        ? `${nearestHub.name} (${nearestHub.distanceMeters}m walk)`
        : currentLocation.name;

    onConfirmBooking({
      id: `RM-${Math.floor(10000 + Math.random() * 89999)}`,
      mode: serviceMode,
      vehicleName: selectedVehicle.name,
      vehicleNo: selectedVehicle.vehicleNo,
      driver: selectedVehicle.driver,
      rating: selectedVehicle.rating,
      etaMins: selectedVehicle.etaMins,
      emoji: selectedVehicle.emoji,
      attendant: selectedVehicle.attendant,
      from: pickupText,
      to: destination.name,
      date: pickupTimeLabel === 'Pick-up now' ? 'Today, Now' : pickupTimeLabel,
      distanceKm,
      tripDuration: etaMins,
      planId: selectedPlan.id,
      planLabel: `${selectedPlan.label} Plan`,
      amount: finalAmount,
      otp,
      parentPhone,
      status: 'Confirmed',
    });

    setStep('home');
  };

  // ==========================================================
  // STEP 1: "PLAN YOUR TRIP" (Triggered on clicking "Where to?")
  // ==========================================================
  if (step === 'plan') {
    return (
      <div style={{ background: '#ffffff', minHeight: '100%', padding: '10px 14px 20px' }}>
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            marginBottom: 12,
          }}
        >
          <button
            type="button"
            onClick={() => setStep('home')}
            style={{
              width: 34,
              height: 34,
              borderRadius: '50%',
              border: 'none',
              background: '#f1f5f9',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <ArrowLeft size={18} color="#0f172a" />
          </button>
          <h1 style={{ fontSize: 18, fontWeight: 800, color: '#0f172a' }}>Plan your trip</h1>
        </div>

        {/* Pick-up now & For me/Child pills */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
          <button
            type="button"
            onClick={() =>
              setPickupTimeLabel((p) => (p === 'Pick-up now' ? 'Tomorrow, 9:00 AM' : 'Pick-up now'))
            }
            style={{
              border: 'none',
              background: '#f1f5f9',
              padding: '7px 12px',
              borderRadius: 999,
              fontSize: 12,
              fontWeight: 700,
              color: '#0f172a',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              cursor: 'pointer',
            }}
          >
            <Clock size={13} />
            <span>{pickupTimeLabel}</span>
            <ChevronDown size={13} />
          </button>

          <button
            type="button"
            onClick={() => setRiderFor((r) => (r === 'For me' ? 'For Child' : 'For me'))}
            style={{
              border: 'none',
              background: '#f1f5f9',
              padding: '7px 12px',
              borderRadius: 999,
              fontSize: 12,
              fontWeight: 700,
              color: '#0f172a',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              cursor: 'pointer',
            }}
          >
            <User size={13} />
            <span>{riderFor}</span>
            <ChevronDown size={13} />
          </button>
        </div>

        {/* Connected Start & Where to? Box */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
          <div
            style={{
              flex: 1,
              border: '2px solid #0f172a',
              borderRadius: 16,
              padding: '8px 12px',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              background: '#ffffff',
            }}
          >
            {/* Vertical connector */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: '#0f172a',
                }}
              />
              <div style={{ width: 1.5, height: 22, background: '#94a3b8' }} />
              <div style={{ width: 8, height: 8, background: '#0f172a' }} />
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingBottom: 7,
                  borderBottom: '1px solid #e2e8f0',
                }}
              >
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: '#0f172a',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {currentLocation.name}
                </span>
                <button
                  type="button"
                  onClick={onFetchLiveLocation}
                  title="Fetch Live GPS"
                  style={{
                    border: 'none',
                    background: 'transparent',
                    cursor: 'pointer',
                    padding: 2,
                    display: 'flex',
                  }}
                >
                  <LocateFixed size={14} color={isLocating ? '#2563eb' : '#64748b'} />
                </button>
              </div>

              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Where to?"
                style={{
                  width: '100%',
                  border: 'none',
                  outline: 'none',
                  paddingTop: 7,
                  fontSize: 13.5,
                  fontWeight: 600,
                  color: '#0f172a',
                  background: 'transparent',
                }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleSelectDestAndProceed(destination)}
            style={{
              width: 34,
              height: 34,
              borderRadius: '50%',
              border: 'none',
              background: '#f1f5f9',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <Plus size={18} color="#0f172a" />
          </button>
        </div>

        {/* Add Home / Add Work / Saved */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            paddingBottom: 12,
            borderBottom: '1px solid #f1f5f9',
            marginBottom: 8,
            fontSize: 12,
            fontWeight: 700,
            color: '#0f172a',
          }}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <HomeIcon size={14} /> Add Home
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <Briefcase size={14} /> Add Work
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <Star size={14} /> Saved
          </span>
        </div>

        {/* Suggestions List */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {filteredDestinations.map((dest) => (
            <button
              key={dest.id}
              type="button"
              onClick={() => handleSelectDestAndProceed(dest)}
              style={{
                border: 'none',
                borderBottom: '1px solid #f1f5f9',
                background: '#ffffff',
                padding: '11px 4px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 11, minWidth: 0 }}>
                <div style={{ textAlign: 'center', minWidth: 38 }}>
                  <Clock size={14} color="#64748b" />
                  <div style={{ fontSize: 9.5, color: '#64748b', fontWeight: 600 }}>
                    {dest.distanceKm} km
                  </div>
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#0f172a' }}>{dest.name}</div>
                  <div
                    style={{
                      fontSize: 11,
                      color: '#64748b',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {dest.subtitle}
                  </div>
                </div>
              </div>
              <Star size={15} color="#94a3b8" style={{ flexShrink: 0 }} />
            </button>
          ))}

          <button
            type="button"
            onClick={() => handleSelectDestAndProceed(destination)}
            style={{
              border: 'none',
              background: '#ffffff',
              padding: '12px 4px',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              fontSize: 13,
              fontWeight: 700,
              color: '#0f172a',
              cursor: 'pointer',
            }}
          >
            <Globe size={16} color="#475569" />
            <span>Search in a different city</span>
          </button>

          <button
            type="button"
            onClick={() => setStep('confirm_spot')}
            style={{
              border: 'none',
              background: '#ffffff',
              padding: '10px 4px',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              fontSize: 13,
              fontWeight: 700,
              color: '#0f172a',
              cursor: 'pointer',
            }}
          >
            <MapPin size={16} color="#475569" />
            <span>Set location on map</span>
          </button>
        </div>
      </div>
    );
  }

  // ==========================================================
  // STEP 2: "CHOOSE A TRIP" (Map + Auto/Car/Van + Subscriptions)
  // ==========================================================
  if (step === 'choose') {
    return (
      <div
        style={{
          background: '#ffffff',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {/* Top Interactive Map */}
        <div style={{ position: 'relative', flexShrink: 0 }}>
          <LiveMap
            currentLocation={currentLocation}
            destination={destination}
            serviceMode={serviceMode}
            nearestHub={nearestHub}
            vehicles={vehicles}
            selectedVehicleId={selectedVehicle?.id}
            distanceKm={distanceKm}
            etaMins={etaMins}
            isLocating={isLocating}
            onFetchLiveLocation={onFetchLiveLocation}
            height={195}
          />

          {/* Floating Back Button + Route Pill */}
          <button
            type="button"
            onClick={() => setStep('plan')}
            style={{
              position: 'absolute',
              top: 12,
              left: 12,
              zIndex: 500,
              width: 36,
              height: 36,
              borderRadius: '50%',
              border: 'none',
              background: '#ffffff',
              boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <ArrowLeft size={18} color="#0f172a" />
          </button>

          <div
            onClick={() => setStep('plan')}
            style={{
              position: 'absolute',
              top: 12,
              left: '50%',
              transform: 'translateX(-50%)',
              zIndex: 500,
              background: '#ffffff',
              padding: '6px 12px',
              borderRadius: 14,
              boxShadow: '0 2px 10px rgba(0,0,0,0.18)',
              maxWidth: '66%',
              textAlign: 'center',
              cursor: 'pointer',
            }}
          >
            <div
              style={{
                fontSize: 10.5,
                color: '#64748b',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              ● {currentLocation.shortName}
            </div>
            <div
              style={{
                fontSize: 11.5,
                fontWeight: 800,
                color: '#0f172a',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {destination.name}
            </div>
          </div>
        </div>

        {/* Middle Sheet: Choose a trip (Only Vehicle List scrolls; Select Plan & CTA stay pinned) */}
        <div
          style={{
            flex: 1,
            minHeight: 0,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            background: '#ffffff',
            borderTopLeftRadius: 22,
            borderTopRightRadius: 22,
            marginTop: -10,
            position: 'relative',
            zIndex: 10,
            padding: '10px 14px 8px',
            boxShadow: '0 -6px 20px rgba(15,23,42,0.1)',
          }}
        >
          <div
            style={{
              width: 38,
              height: 4,
              borderRadius: 999,
              background: '#cbd5e1',
              margin: '0 auto 10px',
            }}
          />

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 12,
            }}
          >
            <h2 style={{ fontSize: 17, fontWeight: 800, color: '#0f172a', letterSpacing: -0.2 }}>
              Choose a trip
            </h2>
            <span
              style={{
                fontSize: 10.5,
                fontWeight: 700,
                color: '#1d4ed8',
                background: '#eff6ff',
                padding: '3px 9px',
                borderRadius: 999,
                display: 'flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              <Tag size={11} /> 16% OFF
            </span>
          </div>

          {/* School Van Safety Notice */}
          {serviceMode === 'school' && (
            <div
              style={{
                background: '#eff6ff',
                borderRadius: 12,
                padding: '8px 11px',
                marginBottom: 10,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: 11,
                color: '#1e3a8a',
                fontWeight: 700,
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Video size={13} color="#1d4ed8" />
                Live In-Van Camera & Parent SMS Included
              </span>
              <span>OTP</span>
            </div>
          )}

          {/* Scrollable Vehicle Options (Auto, Car, Van ONLY — Scrolls independently) */}
          <div
            className="no-scrollbar"
            style={{
              flex: 1,
              minHeight: 0,
              overflowY: 'auto',
              WebkitOverflowScrolling: 'touch',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              paddingBottom: 8,
            }}
          >
            {vehicles.map((v) => {
              const isSelected = v.id === selectedVehicle?.id;
              const fare = Math.round(v.baseFare + distanceKm * v.perKm);
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setSelectedVehicleId(v.id)}
                  style={{
                    border: isSelected ? '2px solid #1d4ed8' : '1px solid #e2e8f0',
                    background: isSelected ? '#eff6ff' : '#ffffff',
                    borderRadius: 16,
                    padding: '10px 12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.15s ease',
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
                      <VehicleIcon type={v.type} size={38} />
                    </div>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span style={{ fontSize: 13.5, fontWeight: 600, color: '#0f172a' }}>
                          {v.name}
                        </span>
                        <span style={{ fontSize: 11, color: '#64748b', fontWeight: 500 }}>
                          • {v.seats} seats
                        </span>
                      </div>
                      <div style={{ fontSize: 11, color: '#475569', fontWeight: 400, marginTop: 2 }}>
                        {v.subtitle}
                      </div>
                    </div>
                  </div>

                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, color: '#0f172a' }}>₹{fare}</div>
                    {v.strikePriceAdd > 0 && (
                      <div
                        style={{
                          fontSize: 10.5,
                          color: '#94a3b8',
                          textDecoration: 'line-through',
                        }}
                      >
                        ₹{fare + v.strikePriceAdd}
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Pinned Subscription Plan Selector (Always visible without scrolling) */}
          <div style={{ flexShrink: 0, paddingTop: 8, borderTop: '1px solid #f1f5f9' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 8,
              }}
            >
              <span style={{ fontSize: 12.5, fontWeight: 600, color: '#0f172a' }}>
                Select Plan
              </span>
              <span
                style={{
                  fontSize: 10.5,
                  fontWeight: 600,
                  color: '#475569',
                  background: '#f1f5f9',
                  padding: '2px 8px',
                  borderRadius: 999,
                }}
              >
                Save up to 50%
              </span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: 7,
                background: '#f8fafc',
                padding: 5,
                borderRadius: 16,
                border: '1px solid #e2e8f0',
              }}
            >
              {plans.map((plan) => {
                const active = plan.id === selectedPlan.id;
                const price = plan.id === '1d' ? singleRideFare : plan.price;
                return (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => setSelectedPlanId(plan.id)}
                    style={{
                      position: 'relative',
                      border: active ? '1.5px solid #0f172a' : '1px solid #e2e8f0',
                      background: active
                        ? 'linear-gradient(145deg, rgba(226, 232, 240, 0.85) 0%, rgba(241, 245, 249, 0.95) 100%)'
                        : '#ffffff',
                      backdropFilter: active ? 'blur(10px)' : 'none',
                      color: '#0f172a',
                      borderRadius: 12,
                      padding: '9px 4px',
                      textAlign: 'center',
                      cursor: 'pointer',
                      boxShadow: active
                        ? '0 4px 12px rgba(15, 23, 42, 0.08), inset 0 1px 0 rgba(255,255,255,0.9)'
                        : '0 1px 2px rgba(15, 23, 42, 0.03)',
                      transition: 'all 0.16s ease',
                    }}
                  >
                    <div
                      style={{
                        fontSize: 10.5,
                        fontWeight: active ? 600 : 500,
                        color: active ? '#0f172a' : '#475569',
                      }}
                    >
                      {plan.label}
                    </div>
                    <div
                      style={{
                        fontSize: 12.5,
                        fontWeight: 600,
                        color: '#0f172a',
                        marginTop: 2,
                      }}
                    >
                      ₹{price}
                    </div>
                    {plan.save ? (
                      <div
                        style={{
                          fontSize: 8.5,
                          fontWeight: 600,
                          color: active ? '#1d4ed8' : '#64748b',
                          marginTop: 2,
                        }}
                      >
                        {plan.save}
                      </div>
                    ) : (
                      <div style={{ fontSize: 8.5, color: '#94a3b8', marginTop: 2 }}>
                        Single
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Fixed Bottom Action Bar (Never scrolls) */}
        <div
          style={{
            flexShrink: 0,
            zIndex: 25,
            background: '#ffffff',
            borderTop: '1px solid #e2e8f0',
            padding: '8px 14px 10px',
          }}
        >
          <div
            onClick={() =>
              setPaymentMethod((m) => (m === 'UPI / Cash' ? 'RouteMate Wallet' : 'UPI / Cash'))
            }
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '2px 4px 8px',
              cursor: 'pointer',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <CreditCard size={16} color="#1d4ed8" />
              <span style={{ fontSize: 12.5, fontWeight: 700, color: '#0f172a' }}>
                {paymentMethod}
              </span>
            </div>
            <ChevronRight size={16} color="#64748b" />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              type="button"
              onClick={() => setStep('confirm_spot')}
              style={{
                flex: 1,
                height: 48,
                border: 'none',
                borderRadius: 12,
                background: '#1d4ed8',
                color: '#ffffff',
                fontSize: 15,
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              Choose {selectedVehicle.type}
            </button>

            <button
              type="button"
              onClick={() => setStep('plan')}
              title="Schedule for later"
              style={{
                width: 48,
                height: 48,
                border: '1px solid #e2e8f0',
                borderRadius: 12,
                background: '#f1f5f9',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                flexShrink: 0,
              }}
            >
              <Calendar size={19} color="#0f172a" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================================
  // STEP 3: "CONFIRM THE PICK-UP SPOT" (Screenshot 5)
  // ==========================================================
  if (step === 'confirm_spot') {
    return (
      <div style={{ background: '#ffffff', minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <LiveMap
            currentLocation={currentLocation}
            destination={destination}
            serviceMode={serviceMode}
            nearestHub={nearestHub}
            isLocating={isLocating}
            onFetchLiveLocation={onFetchLiveLocation}
            height={470}
            pickupSpotMode={true}
          />

          <button
            type="button"
            onClick={() => setStep('choose')}
            style={{
              position: 'absolute',
              top: 12,
              left: 12,
              zIndex: 500,
              width: 38,
              height: 38,
              borderRadius: '50%',
              border: 'none',
              background: '#ffffff',
              boxShadow: '0 2px 10px rgba(0,0,0,0.22)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <ArrowLeft size={18} color="#0f172a" />
          </button>
        </div>

        <div
          style={{
            background: '#ffffff',
            borderTopLeftRadius: 22,
            borderTopRightRadius: 22,
            padding: '16px 16px 20px',
            boxShadow: '0 -6px 24px rgba(15,23,42,0.12)',
          }}
        >
          <h2 style={{ fontSize: 17, fontWeight: 800, color: '#0f172a', marginBottom: 6 }}>
            Confirm the pick-up spot
          </h2>
          <p style={{ fontSize: 12, color: '#475569', marginBottom: 14, lineHeight: 1.4 }}>
            {serviceMode === 'office'
              ? `Nearest 500m hub: ${nearestHub.name} (${nearestHub.distanceMeters}m • ${nearestHub.walkMinutes} min walk)`
              : `Doorstep pickup at: ${currentLocation.name}`}
          </p>

          <button
            type="button"
            onClick={handleFinalConfirmPickup}
            style={{
              width: '100%',
              border: 'none',
              borderRadius: 14,
              padding: '14px',
              background: '#1d4ed8',
              color: '#ffffff',
              fontSize: 14.5,
              fontWeight: 800,
              cursor: 'pointer',
            }}
          >
            Confirm pick-up • Get OTP
          </button>
        </div>
      </div>
    );
  }

  // ==========================================================
  // STEP 0: MODERN PREMIUM HOME SCREEN (Screenshot 1 Style)
  // ==========================================================
  return (
    <div style={{ background: '#ffffff', minHeight: '100%' }}>
      {/* Hero Banner (Exact Layout Match + RouteMate Navy/Blue/Gold Colors) */}
      <div
        style={{
          position: 'relative',
          minHeight: 252,
          padding: '14px 16px 34px',
          backgroundImage: `linear-gradient(180deg, rgba(2,6,23,0.82) 0%, rgba(15,23,42,0.45) 55%, rgba(2,6,23,0.55) 100%), url('/home-hero-bg.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          color: '#ffffff',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        {/* Top Row: RouteMate Brand (Left) + Current location pill (Right) */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 18,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <Send size={17} color="#38bdf8" strokeWidth={2.3} />
            <span style={{ fontSize: 16, fontWeight: 800, letterSpacing: -0.3 }}>
              <span style={{ color: '#ffffff' }}>Route</span>
              <span style={{ color: '#60a5fa' }}>Mate</span>
            </span>
          </div>

          <button
            type="button"
            onClick={onFetchLiveLocation}
            style={{
              border: '1px solid rgba(255,255,255,0.22)',
              background: 'rgba(15,23,42,0.58)',
              backdropFilter: 'blur(8px)',
              borderRadius: 999,
              padding: '5px 11px',
              display: 'flex',
              alignItems: 'center',
              gap: 5,
              color: '#ffffff',
              fontSize: 11,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            <MapPin size={12} color="#38bdf8" />
            <span>{isLocating ? 'Locating...' : 'Current location'}</span>
            <ChevronDown size={13} color="#cbd5e1" />
          </button>
        </div>

        <div>
          {/* Main Core Business Headline */}
          <h1
            style={{
              fontFamily: 'Georgia, Cambria, "Times New Roman", serif',
              fontSize: 20,
              fontWeight: 700,
              lineHeight: 1.2,
              letterSpacing: -0.3,
              marginBottom: 5,
              textShadow: '0 2px 10px rgba(0,0,0,0.45)',
            }}
          >
            Lowest Price.
            <br />
            <span style={{ color: '#60a5fa' }}>Premium Service.</span>
          </h1>

          <p
            style={{
              fontSize: 11,
              color: '#e2e8f0',
              fontWeight: 500,
              lineHeight: 1.35,
              marginBottom: 18,
              textShadow: '0 1px 6px rgba(0,0,0,0.4)',
            }}
          >
            Daily office cabs, school vans & verified drivers.
          </p>

          {/* Search Pill INSIDE Hero (just above white sheet) */}
        <div
          onClick={() => setStep('plan')}
          style={{
            background: '#ffffff',
            borderRadius: 999,
            padding: '6px 6px 6px 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            cursor: 'pointer',
            boxShadow: '0 10px 28px rgba(2, 6, 23, 0.28)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Search size={18} color="#64748b" />
            <span style={{ fontSize: 14.5, fontWeight: 600, color: '#475569' }}>
              Where to in Noida?
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onFetchLiveLocation();
              }}
              title="Fetch Live GPS"
              style={{
                border: 'none',
                background: 'transparent',
                padding: 4,
                display: 'flex',
                cursor: 'pointer',
              }}
            >
              <LocateFixed size={17} color="#1d4ed8" />
            </button>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: '50%',
                background: '#1d4ed8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                boxShadow: '0 4px 12px rgba(29, 78, 216, 0.35)',
              }}
            >
              <ArrowRight size={18} strokeWidth={2.5} />
            </div>
          </div>
        </div>
        </div>
      </div>

      {/* Main White Sheet */}
      <div
        style={{
          background: '#ffffff',
          borderTopLeftRadius: 24,
          borderTopRightRadius: 24,
          marginTop: -18,
          position: 'relative',
          zIndex: 5,
          padding: '8px 14px 0',
        }}
      >

        {/* Underlined Service Mode Tabs: Office | School Van | Driver Rent */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            borderBottom: '1px solid #e2e8f0',
            marginBottom: 14,
          }}
        >
          {SERVICE_MODES.map((mode) => {
            const active = mode.id === serviceMode;
            const ModeIcon =
              mode.id === 'school'
                ? GraduationCap
                : mode.id === 'driver'
                  ? User
                  : Briefcase;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => handleModeSwitch(mode.id)}
                style={{
                  border: 'none',
                  borderBottom: active ? '2.5px solid #1d4ed8' : '2.5px solid transparent',
                  background: 'transparent',
                  padding: '9px 4px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  fontSize: 12.5,
                  fontWeight: active ? 800 : 600,
                  color: active ? '#1d4ed8' : '#64748b',
                  cursor: 'pointer',
                }}
              >
                <ModeIcon size={15} />
                <span>{mode.label}</span>
              </button>
            );
          })}
        </div>

        {/* Recent / Quick Destinations (Spacious: top 2) */}
        <div
          style={{
            border: '1px solid #e2e8f0',
            borderRadius: 16,
            overflow: 'hidden',
            marginBottom: 16,
          }}
        >
          {DESTINATION_SUGGESTIONS.slice(0, 2).map((dest, idx) => (
            <button
              key={dest.id}
              type="button"
              onClick={() => handleSelectDestAndProceed(dest)}
              style={{
                width: '100%',
                border: 'none',
                borderBottom: idx < 1 ? '1px solid #f1f5f9' : 'none',
                background: '#ffffff',
                padding: '11px 12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 11, minWidth: 0 }}>
                <div
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 10,
                    background: '#f1f5f9',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Clock size={15} color="#0f172a" />
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#0f172a' }}>
                    {dest.name}
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: '#64748b',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {dest.subtitle}
                  </div>
                </div>
              </div>
              <ChevronRight size={16} color="#94a3b8" style={{ flexShrink: 0 }} />
            </button>
          ))}
        </div>

        {/* AI Corporate Cab Poster & #goRouteMate Footer */}
        <HomePromoFooter
          onOpenCorporateService={onOpenCorporateService}
          onViewPasses={onGoToPasses}
        />
      </div>
    </div>
  );
}
