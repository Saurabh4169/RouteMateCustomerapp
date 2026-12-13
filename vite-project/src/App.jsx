import React, { useState } from 'react';
import { PhoneFrame } from './components/PhoneFrame';
import { BookingModal } from './components/BookingModal';
import { CorporateServiceModal } from './components/CorporateServiceModal';
import { HomeScreen } from './screens/HomeScreen';
import { PassesScreen } from './screens/PassesScreen';
import { TransportScreen } from './screens/TransportScreen';
import { AccountScreen } from './screens/AccountScreen';
import {
  DEFAULT_CURRENT_LOCATION,
  DESTINATION_SUGGESTIONS,
  INITIAL_PASSES,
  INITIAL_BOOKINGS,
} from './data/mockData';

export function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [serviceMode, setServiceMode] = useState('office');
  const [currentLocation, setCurrentLocation] = useState(DEFAULT_CURRENT_LOCATION);
  const [isLocating, setIsLocating] = useState(false);
  const [destination, setDestination] = useState(DESTINATION_SUGGESTIONS[0]);
  const [parentAlertsEnabled, setParentAlertsEnabled] = useState(true);
  const [parentPhone] = useState('+91 98104 54321');
  const [walletBalance, setWalletBalance] = useState(450);
  const [appTheme, setAppTheme] = useState('navy');
  const [passes, setPasses] = useState(INITIAL_PASSES);
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS);
  const [activeBookingModal, setActiveBookingModal] = useState(null);
  const [showCorporateModal, setShowCorporateModal] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 2800);
  };

  const handleFetchLiveLocation = () => {
    setIsLocating(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setCurrentLocation({
            name: `Live GPS (${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)})`,
            shortName: 'Live GPS',
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          });
          setIsLocating(false);
          showToast('Live GPS location updated!');
        },
        () => {
          setCurrentLocation(DEFAULT_CURRENT_LOCATION);
          setIsLocating(false);
          showToast('Using Sector 62, Noida live location');
        },
        { timeout: 5000 }
      );
    } else {
      setTimeout(() => {
        setIsLocating(false);
        showToast('Using Sector 62, Noida live location');
      }, 600);
    }
  };

  const handleChangeServiceMode = (mode) => {
    setServiceMode(mode);
    if (mode === 'school') {
      const schoolDest = DESTINATION_SUGGESTIONS.find((d) => d.category === 'School');
      if (schoolDest) setDestination(schoolDest);
    } else if (mode === 'office') {
      const officeDest = DESTINATION_SUGGESTIONS.find((d) => d.category === 'Office');
      if (officeDest) setDestination(officeDest);
    }
  };

  const handleConfirmBooking = (newBooking) => {
    setBookings((prev) => [newBooking, ...prev]);

    // If user booked a multi-day pass (7d, 1m, 3m), also add it to Active Passes
    if (newBooking.planId !== '1d') {
      const totalRides =
        newBooking.planId === '7d' ? 14 : newBooking.planId === '1m' ? 50 : 150;
      const newPass = {
        id: `PASS-${newBooking.mode.toUpperCase().slice(0, 3)}-${Math.floor(1000 + Math.random() * 8999)}`,
        mode: newBooking.mode,
        title: `${
          newBooking.mode === 'school'
            ? 'School Van'
            : newBooking.mode === 'driver'
              ? 'Driver Rent'
              : 'Office Commute'
        } • ${newBooking.planLabel}`,
        route: `${currentLocation.shortName} → ${destination.name.split(',')[0]}`,
        validTill:
          newBooking.planId === '7d'
            ? '15 Dec 2026'
            : newBooking.planId === '1m'
              ? '08 Jan 2027'
              : '08 Mar 2027',
        ridesLeft: totalRides,
        totalRides,
        status: 'Active',
        pricePaid: newBooking.amount,
      };
      setPasses((prev) => [newPass, ...prev]);
    }

    setActiveBookingModal(newBooking);
  };

  const handleActivatePass = (mode, plan, customRoute) => {
    const totalRides = plan.id === '1d' ? 2 : plan.id === '7d' ? 14 : plan.id === '1m' ? 50 : 150;
    const newPass = {
      id: `PASS-${mode.toUpperCase().slice(0, 3)}-${Math.floor(1000 + Math.random() * 8999)}`,
      mode,
      title: `${
        mode === 'school' ? 'School Van' : mode === 'driver' ? 'Driver Rent' : 'Office Commute'
      } • ${plan.label} Pass`,
      route: customRoute || `${currentLocation.shortName} → ${destination.name.split(',')[0]}`,
      validTill:
        plan.id === '1d'
          ? '09 Dec 2026'
          : plan.id === '7d'
            ? '15 Dec 2026'
            : plan.id === '1m'
              ? '08 Jan 2027'
              : '08 Mar 2027',
      ridesLeft: totalRides,
      totalRides,
      status: 'Active',
      pricePaid: plan.price,
    };
    setPasses((prev) => [newPass, ...prev]);
    showToast(`${plan.label} Pass activated!`);
  };

  return (
    <PhoneFrame
      activeTab={activeTab}
      onTabChange={setActiveTab}
      activePassCount={passes.length}
      parentPhone={parentPhone}
    >
      {/* Toast Notification */}
      {toastMsg && (
        <div
          style={{
            position: 'absolute',
            top: 52,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 120,
            background: '#0f172a',
            color: '#ffffff',
            padding: '7px 14px',
            borderRadius: 999,
            fontSize: 11.5,
            fontWeight: 700,
            whiteSpace: 'nowrap',
            boxShadow: '0 6px 18px rgba(0,0,0,0.28)',
          }}
        >
          {toastMsg}
        </div>
      )}

      {activeTab === 'home' && (
        <HomeScreen
          serviceMode={serviceMode}
          onChangeServiceMode={handleChangeServiceMode}
          currentLocation={currentLocation}
          isLocating={isLocating}
          onFetchLiveLocation={handleFetchLiveLocation}
          destination={destination}
          onSelectDestination={setDestination}
          parentAlertsEnabled={parentAlertsEnabled}
          onToggleParentAlerts={() => setParentAlertsEnabled((p) => !p)}
          parentPhone={parentPhone}
          walletBalance={walletBalance}
          onConfirmBooking={handleConfirmBooking}
          onGoToPasses={() => setActiveTab('passes')}
          onOpenCorporateService={() => setShowCorporateModal(true)}
        />
      )}

      {activeTab === 'passes' && (
        <PassesScreen
          passes={passes}
          currentLocation={currentLocation}
          destination={destination}
          isLocating={isLocating}
          onFetchLiveLocation={handleFetchLiveLocation}
          onActivatePass={handleActivatePass}
        />
      )}

      {activeTab === 'transport' && (
        <TransportScreen
          bookings={bookings}
          onQuickBookMode={(mode) => {
            handleChangeServiceMode(mode);
            setActiveTab('home');
          }}
        />
      )}

      {activeTab === 'account' && (
        <AccountScreen
          walletBalance={walletBalance}
          onAddWalletBalance={(amount) => {
            setWalletBalance((prev) => prev + amount);
          }}
          passes={passes}
          bookings={bookings}
          parentAlertsEnabled={parentAlertsEnabled}
          onToggleParentAlerts={() => setParentAlertsEnabled((p) => !p)}
          parentPhone={parentPhone}
          onNavigateTab={setActiveTab}
          onQuickBookMode={(mode) => {
            handleChangeServiceMode(mode);
            setActiveTab('home');
          }}
          onShowToast={showToast}
          appTheme={appTheme}
          onChangeTheme={setAppTheme}
        />
      )}

      <BookingModal
        booking={activeBookingModal}
        onClose={() => setActiveBookingModal(null)}
      />

      <CorporateServiceModal
        isOpen={showCorporateModal}
        onClose={() => setShowCorporateModal(false)}
      />
    </PhoneFrame>
  );
}

export default App;
