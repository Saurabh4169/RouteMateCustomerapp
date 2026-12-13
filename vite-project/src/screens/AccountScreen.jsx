import React, { useState } from 'react';
import {
  HelpCircle,
  CreditCard,
  History,
  ShieldCheck,
  Gift,
  Award,
  Ticket,
  Coins,
  Bell,
  Shield,
  Moon,
  ChevronRight,
  MapPin,
  Send,
} from 'lucide-react';
import {
  APP_THEMES,
  HelpSheet,
  PaymentSheet,
  PastRidesSheet,
  SafetySheet,
  ReferSheet,
  RewardsSheet,
  PassSummarySheet,
  CreditsSheet,
  NotificationsSheet,
  ClaimsSheet,
  ThemeSheet,
} from '../components/AccountMenuSheets';

const PICKUP_SECTORS = [
  'Sector 62 Metro — Blue Line Gate 2',
  'Sector 52 Metro — Blue Line Gate 2',
  'Stellar IT Park Shuttle Bay',
  'Sector 18 Noida — Main Hub',
];

const INITIAL_PAYMENT_METHODS = [
  { id: 'pm-1', type: 'UPI', label: 'saurabh@okaxis', isDefault: true },
  { id: 'pm-2', type: 'Card', label: 'HDFC Visa •••• 4821', isDefault: false },
];

const INITIAL_TRANSACTIONS = [
  { id: 'tx-1', type: 'credit', title: 'Noida Pilot Welcome Bonus', date: '05 Dec 2026', amount: 250 },
  { id: 'tx-2', type: 'credit', title: 'Referral Reward (Amit K.)', date: '06 Dec 2026', amount: 200 },
  { id: 'tx-3', type: 'debit', title: 'Ride #RM-88412 Auto-Pay', date: '07 Dec 2026', amount: 131 },
];

const INITIAL_NOTIFICATIONS = [
  {
    id: 'n-1',
    title: 'School Van Arrived at DPS Sector 30',
    body: 'SafeRide AC Van (UP 16 SV 1104) reached school gate at 07:52 AM.',
    time: 'Today, 07:52 AM',
    read: false,
  },
  {
    id: 'n-2',
    title: '₹50 Referral Credit Available',
    body: 'Invite a Noida commuter with code SAURABH50 to earn ₹50.',
    time: 'Yesterday',
    read: false,
  },
  {
    id: 'n-3',
    title: 'Office Pass Active • 42 Rides Left',
    body: 'Your Sector 62 Metro Hub → UXDLAB pass is valid till 07 Jan 2027.',
    time: '06 Dec 2026',
    read: true,
  },
];

const INITIAL_CLAIMS = [
  {
    id: 'CLM-1942',
    rideId: 'RM-88205',
    type: 'Delay Guarantee',
    details: 'Van delayed by 18 mins due to Sector 62 traffic',
    status: 'Settled',
    date: '06 Dec 2026',
  },
];

export function AccountScreen({
  walletBalance,
  onAddWalletBalance,
  passes = [],
  bookings = [],
  parentAlertsEnabled,
  onToggleParentAlerts,
  parentPhone = '+91 98104 54321',
  onNavigateTab,
  onQuickBookMode,
  onShowToast,
  appTheme = 'navy',
  onChangeTheme,
}) {
  const [defaultSector, setDefaultSector] = useState(PICKUP_SECTORS[0]);
  const [activeSheet, setActiveSheet] = useState(null);

  const [paymentMethods, setPaymentMethods] = useState(INITIAL_PAYMENT_METHODS);
  const [autoRenewPass, setAutoRenewPass] = useState(true);
  const [corpBilling, setCorpBilling] = useState(false);

  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [claims, setClaims] = useState(INITIAL_CLAIMS);

  const currentTheme = APP_THEMES.find((t) => t.id === appTheme) || APP_THEMES[0];
  const accent = currentTheme.accent;

  const unreadCount = notifications.filter((n) => !n.read).length;
  const defaultPayment = paymentMethods.find((m) => m.isDefault) || paymentMethods[0];
  const lastBooking = bookings[0];

  const handleAddCredits = (amount, reason) => {
    onAddWalletBalance(amount);
    setTransactions((prev) => [
      {
        id: `tx-${Date.now()}`,
        type: 'credit',
        title: reason,
        date: 'Just now',
        amount,
      },
      ...prev,
    ]);
    onShowToast(`₹${amount} added to RouteMate Credits!`);
  };

  const rows = [
    {
      id: 'help',
      icon: HelpCircle,
      title: 'Help',
      subtitle: '24×7 Support & FAQs',
      action: () => setActiveSheet('help'),
    },
    {
      id: 'payment',
      icon: CreditCard,
      title: 'Payment',
      subtitle: defaultPayment ? `Default: ${defaultPayment.label}` : 'Add UPI or Card',
      action: () => setActiveSheet('payment'),
    },
    {
      id: 'pastRides',
      icon: History,
      title: 'Past Rides',
      subtitle: lastBooking
        ? `Last: ${lastBooking.date.split(',')[0]} 2026 • ₹${lastBooking.amount} (${bookings.length} rides)`
        : `${bookings.length} rides`,
      action: () => setActiveSheet('pastRides'),
    },
    {
      id: 'safety',
      icon: ShieldCheck,
      title: 'Safety',
      subtitle: parentAlertsEnabled ? 'Parent SMS & SOS Active' : 'Tap to enable alerts',
      action: () => setActiveSheet('safety'),
    },
    {
      id: 'refer',
      icon: Gift,
      title: 'Refer and Earn',
      subtitle: 'Get ₹50',
      action: () => setActiveSheet('refer'),
    },
    {
      id: 'rewards',
      icon: Award,
      title: 'My Rewards',
      subtitle: 'Noida Pilot Gold • 1,240 pts',
      action: () => setActiveSheet('rewards'),
    },
    {
      id: 'pass',
      icon: Ticket,
      title: 'RouteMate Pass',
      subtitle: `${passes.length} active pass${passes.length === 1 ? '' : 'es'}`,
      action: () => setActiveSheet('pass'),
    },
    {
      id: 'credits',
      icon: Coins,
      title: 'RouteMate Credits',
      subtitle: `₹${walletBalance} available`,
      action: () => setActiveSheet('credits'),
    },
    {
      id: 'notifications',
      icon: Bell,
      title: 'Notifications',
      subtitle: unreadCount > 0 ? `${unreadCount} unread alerts` : 'All caught up',
      action: () => setActiveSheet('notifications'),
    },
    {
      id: 'claims',
      icon: Shield,
      title: 'Claims',
      subtitle: `${claims.length} claim${claims.length === 1 ? '' : 's'} • ₹5L insured`,
      action: () => setActiveSheet('claims'),
    },
  ];

  return (
    <div style={{ background: '#f8fafc', minHeight: '100%' }}>
      {/* Fixed Sticky White Top Bar */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 20,
          background: '#ffffff',
          padding: '14px 16px 12px',
          borderBottom: '1px solid #e2e8f0',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <Send size={20} color={accent} strokeWidth={2.2} />
        <div style={{ lineHeight: 1.2 }}>
          <div style={{ fontSize: 15.5, fontWeight: 800, color: '#0f172a' }}>RouteMate</div>
          <div style={{ fontSize: 11, color: '#64748b', fontWeight: 500 }}>Commuter Portal</div>
        </div>
      </div>

      <div
        style={{
          padding: '14px 14px 28px',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        {/* Top Profile & Default Pickup Sector Card */}
        <div
          style={{
            background: '#ffffff',
            borderRadius: 20,
            border: '1px solid #e2e8f0',
            boxShadow: '0 6px 20px rgba(15, 23, 42, 0.06)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              background: currentTheme.headerGrad,
              color: '#ffffff',
              padding: '16px 16px 14px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 13 }}>
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.12)',
                  border: '1.5px solid rgba(147, 197, 253, 0.45)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 18,
                  fontWeight: 800,
                  color: '#ffffff',
                  flexShrink: 0,
                }}
              >
                SR
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 16.5, fontWeight: 800 }}>Saurabh</span>
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 700,
                      background: 'rgba(37, 99, 235, 0.38)',
                      border: '1px solid rgba(147, 197, 253, 0.45)',
                      color: '#dbeafe',
                      padding: '2px 8px',
                      borderRadius: 999,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                    }}
                  >
                    <ShieldCheck size={11} /> Verified
                  </span>
                </div>
                <div style={{ fontSize: 11.5, color: '#cbd5e1', marginTop: 3 }}>
                  {parentPhone}
                </div>
                <div style={{ fontSize: 11, color: '#93c5fd', marginTop: 1 }}>
                  saurabh@routemate.in
                </div>
              </div>
            </div>

            <div
              style={{
                marginTop: 13,
                paddingTop: 10,
                borderTop: '1px solid rgba(255,255,255,0.14)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: 11,
                color: '#dbeafe',
                fontWeight: 600,
              }}
            >
              <span>Commuter / Parent</span>
              <span>Noida Pilot Member</span>
            </div>
          </div>

          {/* Default Noida Pickup Sector Dropdown */}
          <div style={{ padding: '12px 14px 14px', background: '#ffffff' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 11.5,
                fontWeight: 700,
                color: '#0f172a',
                marginBottom: 8,
              }}
            >
              <MapPin size={13} color={accent} />
              <span>Default Noida Pickup Sector</span>
            </div>

            <select
              value={defaultSector}
              onChange={(e) => {
                setDefaultSector(e.target.value);
                onShowToast('Default pickup sector updated');
              }}
              style={{
                width: '100%',
                border: '1px solid #cbd5e1',
                borderRadius: 999,
                padding: '9px 14px',
                fontSize: 12,
                fontWeight: 600,
                color: '#0f172a',
                background: '#ffffff',
                outline: 'none',
                cursor: 'pointer',
              }}
            >
              {PICKUP_SECTORS.map((sec) => (
                <option key={sec} value={sec}>
                  {sec}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Menu Rows Card */}
        <div
          style={{
            background: '#ffffff',
            borderRadius: 20,
            border: '1px solid #e2e8f0',
            boxShadow: '0 4px 16px rgba(15, 23, 42, 0.04)',
            overflow: 'hidden',
          }}
        >
          {rows.map((row) => {
            const Icon = row.icon;
            return (
              <button
                key={row.id}
                type="button"
                onClick={row.action}
                style={{
                  width: '100%',
                  border: 'none',
                  borderBottom: '1px solid #f1f5f9',
                  background: '#ffffff',
                  padding: '14px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <Icon size={19} color={accent} strokeWidth={1.9} />
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: '#0f172a' }}>
                      {row.title}
                    </div>
                    {row.subtitle && (
                      <div style={{ fontSize: 11.5, color: '#64748b', marginTop: 2 }}>
                        {row.subtitle}
                      </div>
                    )}
                  </div>
                </div>
                <ChevronRight size={17} color="#94a3b8" />
              </button>
            );
          })}

          {/* Interactive App Theme Row */}
          <button
            type="button"
            onClick={() => setActiveSheet('theme')}
            style={{
              width: '100%',
              border: 'none',
              padding: '14px 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: '#ffffff',
              cursor: 'pointer',
              textAlign: 'left',
            }}
          >
            <span style={{ fontSize: 14, fontWeight: 600, color: '#0f172a' }}>App Theme</span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 11.5,
                fontWeight: 700,
                color: accent,
                background: currentTheme.accentSoft,
                padding: '4px 10px',
                borderRadius: 999,
              }}
            >
              <Moon size={14} color={accent} />
              {currentTheme.name}
            </span>
          </button>
        </div>
      </div>

      {/* Interactive Sheets for Every Menu Row */}
      {activeSheet === 'help' && (
        <HelpSheet
          onClose={() => setActiveSheet(null)}
          accent={accent}
          onShowToast={onShowToast}
        />
      )}

      {activeSheet === 'payment' && (
        <PaymentSheet
          onClose={() => setActiveSheet(null)}
          accent={accent}
          methods={paymentMethods}
          onAddMethod={(m) => {
            setPaymentMethods((prev) => [...prev, m]);
            onShowToast(`${m.type} added!`);
          }}
          onSetDefault={(id) => {
            setPaymentMethods((prev) =>
              prev.map((m) => ({ ...m, isDefault: m.id === id }))
            );
            onShowToast('Default payment method updated');
          }}
          onRemoveMethod={(id) => {
            setPaymentMethods((prev) => prev.filter((m) => m.id !== id));
            onShowToast('Payment method removed');
          }}
          autoRenewPass={autoRenewPass}
          onToggleAutoRenew={() => setAutoRenewPass((v) => !v)}
          corpBilling={corpBilling}
          onToggleCorpBilling={() => setCorpBilling((v) => !v)}
          onShowToast={onShowToast}
        />
      )}

      {activeSheet === 'pastRides' && (
        <PastRidesSheet
          onClose={() => setActiveSheet(null)}
          accent={accent}
          bookings={bookings}
          onQuickBookMode={onQuickBookMode}
          onOpenActivityTab={() => onNavigateTab('transport')}
          onShowToast={onShowToast}
        />
      )}

      {activeSheet === 'safety' && (
        <SafetySheet
          onClose={() => setActiveSheet(null)}
          accent={accent}
          parentAlertsEnabled={parentAlertsEnabled}
          onToggleParentAlerts={onToggleParentAlerts}
          parentPhone={parentPhone}
          onShowToast={onShowToast}
        />
      )}

      {activeSheet === 'refer' && (
        <ReferSheet
          onClose={() => setActiveSheet(null)}
          accent={accent}
          onClaimBonus={handleAddCredits}
          onShowToast={onShowToast}
        />
      )}

      {activeSheet === 'rewards' && (
        <RewardsSheet
          onClose={() => setActiveSheet(null)}
          accent={accent}
          onRedeemToWallet={handleAddCredits}
          onShowToast={onShowToast}
        />
      )}

      {activeSheet === 'pass' && (
        <PassSummarySheet
          onClose={() => setActiveSheet(null)}
          accent={accent}
          passes={passes}
          onOpenPassesTab={() => onNavigateTab('passes')}
        />
      )}

      {activeSheet === 'credits' && (
        <CreditsSheet
          onClose={() => setActiveSheet(null)}
          accent={accent}
          walletBalance={walletBalance}
          transactions={transactions}
          onAddMoney={handleAddCredits}
        />
      )}

      {activeSheet === 'notifications' && (
        <NotificationsSheet
          onClose={() => setActiveSheet(null)}
          accent={accent}
          notifications={notifications}
          onMarkRead={(id) =>
            setNotifications((prev) =>
              prev.map((n) => (n.id === id ? { ...n, read: true } : n))
            )
          }
          onMarkAllRead={() => {
            setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
            onShowToast('All notifications marked as read');
          }}
        />
      )}

      {activeSheet === 'claims' && (
        <ClaimsSheet
          onClose={() => setActiveSheet(null)}
          accent={accent}
          bookings={bookings}
          claims={claims}
          onSubmitClaim={(claim) => {
            setClaims((prev) => [claim, ...prev]);
            onShowToast(`Claim ${claim.id} submitted`);
          }}
          onShowToast={onShowToast}
        />
      )}

      {activeSheet === 'theme' && (
        <ThemeSheet
          onClose={() => setActiveSheet(null)}
          currentThemeId={appTheme}
          onSelectTheme={(id) => {
            onChangeTheme(id);
            const selected = APP_THEMES.find((t) => t.id === id);
            if (selected) onShowToast(`Theme switched to ${selected.name}`);
          }}
        />
      )}
    </div>
  );
}
