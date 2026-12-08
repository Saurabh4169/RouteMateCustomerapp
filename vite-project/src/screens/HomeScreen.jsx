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
} from 'lucide-react';
import { LiveMap } from '../components/LiveMap';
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
      <div style={{ background: '#ffffff', minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
        {/* Top Interactive Map */}
        <div style={{ position: 'relative' }}>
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
            height={215}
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

        {/* Bottom Sheet: Choose a trip (ONLY Car, Auto, Van — NO Bike!) */}
        <div
          style={{
            flex: 1,
            background: '#ffffff',
            borderTopLeftRadius: 22,
            borderTopRightRadius: 22,
            marginTop: -14,
            position: 'relative',
            zIndex: 10,
            padding: '10px 14px 18px',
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

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
            <h2 style={{ fontSize: 16, fontWeight: 800, color: '#0f172a' }}>Choose a trip</h2>
            <span
              style={{
                fontSize: 10.5,
                fontWeight: 700,
                color: '#b91c1c',
                display: 'flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              <Tag size={11} /> 16% promotion applied
            </span>
          </div>

          {/* Office 500m Hub Notice */}
          {serviceMode === 'office' && (
            <div
              style={{
                background: '#eff6ff',
                borderRadius: 10,
                padding: '7px 10px',
                marginBottom: 8,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: 11,
                color: '#1e3a8a',
                fontWeight: 600,
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <Footprints size={13} color="#1d4ed8" />
                Pickup within 500m: <strong>{nearestHub.name}</strong>
              </span>
              <span>{nearestHub.distanceMeters}m</span>
            </div>
          )}

          {/* School Van Safety Notice */}
          {serviceMode === 'school' && (
            <div
              style={{
                background: '#fffbeb',
                borderRadius: 10,
                padding: '7px 10px',
                marginBottom: 8,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: 11,
                color: '#92400e',
                fontWeight: 700,
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <Video size={13} color="#d97706" />
                Live In-Van Camera & Parent SMS Active
              </span>
              <span>OTP</span>
            </div>
          )}

          {/* Vehicle Options (Auto, Car, Van ONLY — Zero Bike) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 7, marginBottom: 12 }}>
            {vehicles.map((v) => {
              const isSelected = v.id === selectedVehicle?.id;
              const fare = Math.round(v.baseFare + distanceKm * v.perKm);
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setSelectedVehicleId(v.id)}
                  style={{
                    border: isSelected ? '2px solid #0f172a' : '1px solid #e2e8f0',
                    background: isSelected ? '#f8fafc' : '#ffffff',
                    borderRadius: 14,
                    padding: '9px 11px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: 26 }}>{v.emoji}</span>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span style={{ fontSize: 13.5, fontWeight: 800, color: '#0f172a' }}>
                          {v.name}
                        </span>
                        <span style={{ fontSize: 11, color: '#475569', fontWeight: 600 }}>
                          👤{v.seats}
                        </span>
                        <span
                          style={{
                            fontSize: 9.5,
                            fontWeight: 700,
                            background: v.badgeColor,
                            color: '#ffffff',
                            padding: '1.5px 6px',
                            borderRadius: 5,
                          }}
                        >
                          {v.badge}
                        </span>
                      </div>
                      <div style={{ fontSize: 10.5, color: '#64748b', marginTop: 2 }}>
                        {v.etaMins} min away • {v.subtitle}
                      </div>
                    </div>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 14.5, fontWeight: 800, color: '#0f172a' }}>₹{fare}</div>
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

          {/* Subscription Plan Selector (1 Day, 7 Days, 1 Month, 3 Months) */}
          <div style={{ marginBottom: 12 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 6,
              }}
            >
              <span style={{ fontSize: 12, fontWeight: 800, color: '#0f172a' }}>
                Select Plan / Subscription
              </span>
              <span style={{ fontSize: 10.5, fontWeight: 700, color: '#16a34a' }}>
                Save up to 50%
              </span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6 }}>
              {plans.map((plan) => {
                const active = plan.id === selectedPlan.id;
                const price = plan.id === '1d' ? singleRideFare : plan.price;
                return (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => setSelectedPlanId(plan.id)}
                    style={{
                      border: active ? '2px solid #0f172a' : '1px solid #e2e8f0',
                      background: active ? '#0f172a' : '#f8fafc',
                      color: active ? '#ffffff' : '#0f172a',
                      borderRadius: 11,
                      padding: '7px 4px',
                      textAlign: 'center',
                      cursor: 'pointer',
                    }}
                  >
                    <div style={{ fontSize: 11, fontWeight: 800 }}>{plan.label}</div>
                    <div style={{ fontSize: 11.5, fontWeight: 800, marginTop: 2 }}>₹{price}</div>
                    {plan.save && (
                      <div
                        style={{
                          fontSize: 8.5,
                          fontWeight: 700,
                          color: active ? '#fbbf24' : '#16a34a',
                          marginTop: 1,
                        }}
                      >
                        {plan.save}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Payment Row + Primary CTA */}
          <div
            onClick={() =>
              setPaymentMethod((m) => (m === 'UPI / Cash' ? 'RouteMate Wallet' : 'UPI / Cash'))
            }
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '8px 4px',
              marginBottom: 8,
              cursor: 'pointer',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <CreditCard size={16} color="#16a34a" />
              <span style={{ fontSize: 12.5, fontWeight: 700, color: '#0f172a' }}>
                {paymentMethod}
              </span>
            </div>
            <ChevronRight size={16} color="#64748b" />
          </div>

          <button
            type="button"
            onClick={() => setStep('confirm_spot')}
            style={{
              width: '100%',
              border: 'none',
              borderRadius: 14,
              padding: '13px 16px',
              background: '#0f172a',
              color: '#ffffff',
              fontSize: 14,
              fontWeight: 800,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span>
              Choose {selectedVehicle.name} ({selectedPlan.label})
            </span>
            <span>₹{finalAmount} →</span>
          </button>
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
              background: '#0f172a',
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
    <div style={{ background: '#ffffff', minHeight: '100%', paddingBottom: 20 }}>
      {/* Top Dark Premium Promo Banner (like Screenshot 1) */}
      <div
        style={{
          background: 'radial-gradient(circle at 80% 30%, #1e293b 0%, #020617 75%)',
          color: '#ffffff',
          padding: '16px 16px 22px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Glowing Accent Orb */}
        <div
          style={{
            position: 'absolute',
            right: -18,
            bottom: -24,
            width: 110,
            height: 110,
            borderRadius: '50%',
            background: 'radial-gradient(circle, #f59e0b 0%, #ea580c 60%, transparent 75%)',
            opacity: 0.85,
          }}
        />
        <div style={{ position: 'relative', zIndex: 2, maxWidth: '75%' }}>
          <div style={{ fontSize: 10.5, fontWeight: 700, color: '#fbbf24', letterSpacing: 0.6 }}>
            ROUTEMATE 2026
          </div>
          <h1 style={{ fontSize: 19, fontWeight: 800, lineHeight: 1.2, marginTop: 3 }}>
            Smart Office, School Van & Driver
          </h1>
          <p style={{ fontSize: 11.5, color: '#cbd5e1', marginTop: 4, marginBottom: 12 }}>
            Save up to 40% with 1-Month & 3-Month passes
          </p>
          <button
            type="button"
            onClick={onGoToPasses}
            style={{
              border: 'none',
              borderRadius: 999,
              padding: '7px 14px',
              background: 'rgba(255,255,255,0.16)',
              color: '#ffffff',
              fontSize: 11.5,
              fontWeight: 700,
              cursor: 'pointer',
              backdropFilter: 'blur(8px)',
            }}
          >
            View Passes
          </button>
        </div>
      </div>

      {/* Main White Sheet */}
      <div
        style={{
          background: '#ffffff',
          borderTopLeftRadius: 22,
          borderTopRightRadius: 22,
          marginTop: -12,
          position: 'relative',
          zIndex: 5,
          padding: '14px 14px 0',
        }}
      >
        {/* Current Location & Inbox Row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 12,
          }}
        >
          <button
            type="button"
            onClick={onFetchLiveLocation}
            style={{
              border: 'none',
              background: 'transparent',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              cursor: 'pointer',
              padding: 0,
            }}
          >
            <span
              style={{
                width: 9,
                height: 9,
                borderRadius: '50%',
                background: '#2563eb',
                boxShadow: '0 0 0 3px #dbeafe',
              }}
            />
            <span style={{ fontSize: 13, fontWeight: 700, color: '#0f172a' }}>
              {isLocating ? 'Fetching GPS...' : currentLocation.shortName}
            </span>
            <ChevronDown size={14} color="#64748b" />
          </button>

          <button
            type="button"
            onClick={onGoToPasses}
            style={{
              border: 'none',
              background: '#f8fafc',
              padding: '5px 10px',
              borderRadius: 999,
              display: 'flex',
              alignItems: 'center',
              gap: 5,
              fontSize: 11.5,
              fontWeight: 700,
              color: '#0f172a',
              cursor: 'pointer',
            }}
          >
            <Bell size={13} />
            <span>Inbox</span>
          </button>
        </div>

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
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => handleModeSwitch(mode.id)}
                style={{
                  border: 'none',
                  borderBottom: active ? '2.5px solid #0f172a' : '2.5px solid transparent',
                  background: 'transparent',
                  padding: '8px 4px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  fontSize: 12.5,
                  fontWeight: active ? 800 : 600,
                  color: active ? '#0f172a' : '#64748b',
                  cursor: 'pointer',
                }}
              >
                <span style={{ fontSize: 16 }}>{mode.icon}</span>
                <span>{mode.label}</span>
              </button>
            );
          })}
        </div>

        {/* Prominent "Where to?" Pill Search Bar (Clicking opens Plan your trip) */}
        <div
          onClick={() => setStep('plan')}
          style={{
            background: '#f1f5f9',
            borderRadius: 999,
            padding: '8px 8px 8px 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            cursor: 'pointer',
            marginBottom: 14,
            border: '1px solid #e2e8f0',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Search size={18} color="#0f172a" strokeWidth={2.5} />
            <span style={{ fontSize: 16, fontWeight: 700, color: '#0f172a' }}>Where to?</span>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setStep('plan');
            }}
            style={{
              border: 'none',
              background: '#ffffff',
              borderRadius: 999,
              padding: '7px 12px',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 12,
              fontWeight: 700,
              color: '#0f172a',
              boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
              cursor: 'pointer',
            }}
          >
            <Calendar size={13} />
            <span>Later</span>
          </button>
        </div>

        {/* Recent / Quick Destinations (Clicking opens Choose a trip directly) */}
        <div
          style={{
            border: '1px solid #e2e8f0',
            borderRadius: 16,
            overflow: 'hidden',
            marginBottom: 14,
          }}
        >
          {DESTINATION_SUGGESTIONS.slice(0, 3).map((dest, idx) => (
            <button
              key={dest.id}
              type="button"
              onClick={() => handleSelectDestAndProceed(dest)}
              style={{
                width: '100%',
                border: 'none',
                borderBottom: idx < 2 ? '1px solid #f1f5f9' : 'none',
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

        {/* Service-Specific Highlights (Car, Auto, Van — NO Bike!) */}
        <div style={{ marginBottom: 14 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 8,
            }}
          >
            <h2 style={{ fontSize: 14.5, fontWeight: 800, color: '#0f172a' }}>
              Available Rides • {activeService.label}
            </h2>
            <span style={{ fontSize: 11, color: '#64748b', fontWeight: 600 }}>
              Car • Auto • Van
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
            {vehicles.slice(0, 3).map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => {
                  setSelectedVehicleId(v.id);
                  setStep('plan');
                }}
                style={{
                  border: '1px solid #e2e8f0',
                  background: '#f8fafc',
                  borderRadius: 14,
                  padding: '10px 8px',
                  textAlign: 'center',
                  cursor: 'pointer',
                }}
              >
                <div style={{ fontSize: 26, marginBottom: 4 }}>{v.emoji}</div>
                <div style={{ fontSize: 11.5, fontWeight: 800, color: '#0f172a' }}>{v.type}</div>
                <div style={{ fontSize: 10, color: '#64748b', marginTop: 1 }}>{v.etaMins} min</div>
              </button>
            ))}
          </div>
        </div>

        {/* Mode Info Banner (500m Office Hub OR School Van CCTV & Parent SMS) */}
        {serviceMode === 'office' ? (
          <div
            style={{
              background: '#eff6ff',
              border: '1px solid #bfdbfe',
              borderRadius: 14,
              padding: '10px 12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
              <Footprints size={18} color="#1d4ed8" />
              <div>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#1e3a8a' }}>
                  Nearest 500m Pickup: {nearestHub.name}
                </div>
                <div style={{ fontSize: 10.5, color: '#1e40af' }}>
                  {nearestHub.distanceMeters}m away • {nearestHub.walkMinutes} min walk
                </div>
              </div>
            </div>
            <Sparkles size={16} color="#1d4ed8" />
          </div>
        ) : serviceMode === 'school' ? (
          <div
            style={{
              background: '#fffbeb',
              border: '1px solid #fde68a',
              borderRadius: 14,
              padding: '10px 12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
              <ShieldCheck size={18} color="#d97706" />
              <div>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#92400e' }}>
                  School Van Safety: Live CCTV & Parent SMS
                </div>
                <div style={{ fontSize: 10.5, color: '#b45309' }}>
                  Doorstep pickup • OTP on boarding • {parentPhone}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={onToggleParentAlerts}
              style={{
                border: 'none',
                borderRadius: 999,
                padding: '4px 9px',
                fontSize: 10,
                fontWeight: 800,
                background: parentAlertsEnabled ? '#16a34a' : '#94a3b8',
                color: '#ffffff',
                cursor: 'pointer',
              }}
            >
              {parentAlertsEnabled ? 'ON' : 'OFF'}
            </button>
          </div>
        ) : (
          <div
            style={{
              background: '#ecfdf5',
              border: '1px solid #a7f3d0',
              borderRadius: 14,
              padding: '10px 12px',
              display: 'flex',
              alignItems: 'center',
              gap: 9,
            }}
          >
            <ShieldCheck size={18} color="#059669" />
            <div>
              <div style={{ fontSize: 12, fontWeight: 800, color: '#065f46' }}>
                Verified Chauffeurs for Your Own Car
              </div>
              <div style={{ fontSize: 10.5, color: '#047857' }}>
                1 Day, 7 Days, 1 Month & 3 Months plans available
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
