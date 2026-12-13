import React, { useState } from 'react';
import {
  X,
  Search,
  Send,
  PhoneCall,
  CheckCircle2,
  CreditCard,
  Plus,
  Trash2,
  History,
  RotateCcw,
  Receipt,
  ShieldCheck,
  AlertTriangle,
  Video,
  BellRing,
  Copy,
  Share2,
  Gift,
  Award,
  Ticket,
  Coins,
  ArrowUpRight,
  ArrowDownLeft,
  Bell,
  Check,
  Shield,
  FilePlus2,
  Palette,
  ChevronRight,
  Lock,
} from 'lucide-react';

export const APP_THEMES = [
  {
    id: 'navy',
    name: 'Navy & Blue',
    accent: '#1d4ed8',
    accentSoft: '#eff6ff',
    headerGrad: 'linear-gradient(135deg, #020617 0%, #0f172a 55%, #1d4ed8 100%)',
    swatch: ['#0f172a', '#1d4ed8'],
  },
  {
    id: 'indigo',
    name: 'Royal Indigo',
    accent: '#4f46e5',
    accentSoft: '#eef2ff',
    headerGrad: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 55%, #4f46e5 100%)',
    swatch: ['#1e1b4b', '#4f46e5'],
  },
  {
    id: 'emerald',
    name: 'Emerald Transit',
    accent: '#059669',
    accentSoft: '#ecfdf5',
    headerGrad: 'linear-gradient(135deg, #022c22 0%, #064e3b 55%, #059669 100%)',
    swatch: ['#064e3b', '#059669'],
  },
  {
    id: 'slate',
    name: 'Midnight Slate',
    accent: '#334155',
    accentSoft: '#f1f5f9',
    headerGrad: 'linear-gradient(135deg, #020617 0%, #1e293b 60%, #475569 100%)',
    swatch: ['#020617', '#475569'],
  },
];

const FAQ_ITEMS = [
  {
    id: 'faq-1',
    category: 'Passes',
    q: 'How do I pause or transfer my Office Commute Pass?',
    a: 'You can pause your active monthly pass for up to 5 days per month from the Passes tab. Unused rides automatically extend your validity.',
  },
  {
    id: 'faq-2',
    category: 'Safety',
    q: 'How does School Van Live CCTV & Parent SMS work?',
    a: 'Once your child boards with their 4-digit OTP, an instant SMS is sent to your registered parent number and live dual-cabin CCTV unlocks in the booking view.',
  },
  {
    id: 'faq-3',
    category: 'Payments',
    q: 'When are cancelled ride refunds credited?',
    a: 'RouteMate Credits refunds are instant. UPI and card refunds settle within 2–4 business hours.',
  },
  {
    id: 'faq-4',
    category: 'Pickups',
    q: 'Where is the Sector 62 Metro Gate 2 shuttle bay?',
    a: 'Exit Gate 2 towards Totem Mall; look for the blue RouteMate boarding pole 40m ahead on the service lane.',
  },
];

function SheetShell({ title, subtitle, onClose, accent = '#1d4ed8', children }) {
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
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: '#ffffff',
          borderTopLeftRadius: 26,
          borderTopRightRadius: 26,
          maxHeight: '90%',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 -12px 32px rgba(0,0,0,0.28)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            padding: '16px 16px 12px',
            borderBottom: '1px solid #e2e8f0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: '#ffffff',
            flexShrink: 0,
          }}
        >
          <div>
            <div style={{ fontSize: 16, fontWeight: 800, color: '#0f172a' }}>{title}</div>
            {subtitle && (
              <div style={{ fontSize: 11.5, color: '#64748b', marginTop: 2 }}>{subtitle}</div>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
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
            <X size={16} color={accent} />
          </button>
        </div>

        <div
          style={{
            padding: '14px 16px 26px',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

function TogglePill({ enabled, onToggle, accent = '#1d4ed8' }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={enabled}
      style={{
        width: 44,
        height: 24,
        borderRadius: 999,
        border: 'none',
        background: enabled ? accent : '#cbd5e1',
        padding: 2,
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: enabled ? 'flex-end' : 'flex-start',
        transition: 'background 0.2s ease',
        flexShrink: 0,
      }}
    >
      <span
        style={{
          width: 20,
          height: 20,
          borderRadius: '50%',
          background: '#ffffff',
          boxShadow: '0 1px 3px rgba(0,0,0,0.22)',
        }}
      />
    </button>
  );
}

/* 1. HELP & SUPPORT */
export function HelpSheet({ onClose, accent, onShowToast }) {
  const [query, setQuery] = useState('');
  const [expandedFaq, setExpandedFaq] = useState('faq-1');
  const [topic, setTopic] = useState('Trip Issue');
  const [message, setMessage] = useState('');
  const [tickets, setTickets] = useState([
    { id: 'TKT-4092', topic: 'Pass & Billing', status: 'Resolved', time: '05 Dec' },
  ]);

  const filteredFaqs = FAQ_ITEMS.filter(
    (item) =>
      item.q.toLowerCase().includes(query.toLowerCase()) ||
      item.a.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
  );

  const handleSubmitTicket = (e) => {
    e.preventDefault();
    if (!message.trim()) {
      onShowToast('Please describe your issue first');
      return;
    }
    const newTicket = {
      id: `TKT-${Math.floor(4100 + Math.random() * 5000)}`,
      topic,
      status: 'Open • Agent Assigned',
      time: 'Just now',
    };
    setTickets((prev) => [newTicket, ...prev]);
    setMessage('');
    onShowToast(`Support ticket ${newTicket.id} created`);
  };

  return (
    <SheetShell
      title="Help & Support"
      subtitle="24×7 Noida Commuter Support Desk"
      onClose={onClose}
      accent={accent}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          background: '#f8fafc',
          border: '1px solid #cbd5e1',
          borderRadius: 12,
          padding: '8px 12px',
        }}
      >
        <Search size={15} color="#64748b" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search FAQs (pass, CCTV, refund, pickup)..."
          style={{
            border: 'none',
            background: 'transparent',
            outline: 'none',
            fontSize: 12.5,
            color: '#0f172a',
            width: '100%',
          }}
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: '#334155' }}>Quick Answers</div>
        {filteredFaqs.map((faq) => {
          const isOpen = expandedFaq === faq.id;
          return (
            <button
              key={faq.id}
              type="button"
              onClick={() => setExpandedFaq(isOpen ? null : faq.id)}
              style={{
                textAlign: 'left',
                border: '1px solid #e2e8f0',
                borderRadius: 14,
                padding: '11px 12px',
                background: isOpen ? '#f8fafc' : '#ffffff',
                cursor: 'pointer',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                <span style={{ fontSize: 12.5, fontWeight: 700, color: '#0f172a' }}>{faq.q}</span>
                <span style={{ fontSize: 10, fontWeight: 700, color: accent, flexShrink: 0 }}>
                  {faq.category}
                </span>
              </div>
              {isOpen && (
                <div style={{ fontSize: 12, color: '#475569', marginTop: 6, lineHeight: 1.45 }}>
                  {faq.a}
                </div>
              )}
            </button>
          );
        })}
        {filteredFaqs.length === 0 && (
          <div style={{ fontSize: 12, color: '#64748b', padding: '8px 4px' }}>
            No matching FAQs. Raise a ticket below and we will respond within 5 mins.
          </div>
        )}
      </div>

      <form
        onSubmit={handleSubmitTicket}
        style={{
          border: '1px solid #e2e8f0',
          borderRadius: 16,
          padding: 12,
          background: '#f8fafc',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        <div style={{ fontSize: 12.5, fontWeight: 700, color: '#0f172a' }}>
          Raise a Support Ticket
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {['Trip Issue', 'Pass & Billing', 'Safety Concern', 'Lost Item'].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTopic(t)}
              style={{
                border: `1px solid ${topic === t ? accent : '#cbd5e1'}`,
                background: topic === t ? accent : '#ffffff',
                color: topic === t ? '#ffffff' : '#334155',
                borderRadius: 999,
                padding: '5px 10px',
                fontSize: 11,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {t}
            </button>
          ))}
        </div>
        <textarea
          rows={2}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Describe your issue or ride ID..."
          style={{
            width: '100%',
            borderRadius: 10,
            border: '1px solid #cbd5e1',
            padding: '8px 10px',
            fontSize: 12,
            resize: 'none',
            outline: 'none',
            fontFamily: 'inherit',
          }}
        />
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            type="submit"
            style={{
              flex: 1,
              border: 'none',
              borderRadius: 12,
              background: accent,
              color: '#ffffff',
              padding: '10px 12px',
              fontSize: 12.5,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
            }}
          >
            <Send size={14} /> Submit Ticket
          </button>
          <button
            type="button"
            onClick={() => onShowToast('Connecting to 24×7 Support (+91 120 400 8899)...')}
            style={{
              border: '1px solid #cbd5e1',
              borderRadius: 12,
              background: '#ffffff',
              color: '#0f172a',
              padding: '10px 12px',
              fontSize: 12,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 5,
            }}
          >
            <PhoneCall size={14} color={accent} /> Call
          </button>
        </div>
      </form>

      {tickets.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#334155' }}>Your Tickets</div>
          {tickets.map((t) => (
            <div
              key={t.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                border: '1px solid #e2e8f0',
                borderRadius: 12,
                padding: '9px 12px',
              }}
            >
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#0f172a' }}>
                  {t.id} • {t.topic}
                </div>
                <div style={{ fontSize: 11, color: '#64748b' }}>{t.time}</div>
              </div>
              <span
                style={{
                  fontSize: 10.5,
                  fontWeight: 700,
                  color: t.status === 'Resolved' ? '#047857' : accent,
                  background: t.status === 'Resolved' ? '#ecfdf5' : '#eff6ff',
                  padding: '3px 8px',
                  borderRadius: 999,
                }}
              >
                {t.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </SheetShell>
  );
}

/* 2. PAYMENT METHODS */
export function PaymentSheet({
  onClose,
  accent,
  methods,
  onAddMethod,
  onSetDefault,
  onRemoveMethod,
  autoRenewPass,
  onToggleAutoRenew,
  corpBilling,
  onToggleCorpBilling,
  onShowToast,
}) {
  const [addingType, setAddingType] = useState(null);
  const [inputVal, setInputVal] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    const trimmed = inputVal.trim();
    if (!trimmed) return;
    if (addingType === 'UPI' && !trimmed.includes('@')) {
      onShowToast('Enter a valid UPI ID (e.g. name@okaxis)');
      return;
    }
    if (addingType === 'Card' && trimmed.replace(/\s/g, '').length < 4) {
      onShowToast('Enter at least last 4 digits of card');
      return;
    }
    onAddMethod({
      id: `pm-${Date.now()}`,
      type: addingType,
      label:
        addingType === 'UPI'
          ? trimmed
          : `Visa •••• ${trimmed.replace(/\s/g, '').slice(-4)}`,
      isDefault: false,
    });
    setInputVal('');
    setAddingType(null);
  };

  return (
    <SheetShell
      title="Payment Methods"
      subtitle="UPI, Cards & Corporate Billing"
      onClose={onClose}
      accent={accent}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {methods.map((m) => (
          <div
            key={m.id}
            style={{
              border: `1.5px solid ${m.isDefault ? accent : '#e2e8f0'}`,
              borderRadius: 14,
              padding: '11px 12px',
              background: m.isDefault ? '#f8fafc' : '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <CreditCard size={18} color={accent} />
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#0f172a' }}>{m.label}</div>
                <div style={{ fontSize: 11, color: '#64748b' }}>
                  {m.type} {m.isDefault ? '• Default' : ''}
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              {!m.isDefault && (
                <>
                  <button
                    type="button"
                    onClick={() => onSetDefault(m.id)}
                    style={{
                      border: '1px solid #cbd5e1',
                      background: '#ffffff',
                      color: '#0f172a',
                      borderRadius: 999,
                      padding: '4px 9px',
                      fontSize: 10.5,
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    Set Default
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveMethod(m.id)}
                    aria-label="Remove payment method"
                    style={{
                      border: 'none',
                      background: '#fef2f2',
                      color: '#dc2626',
                      borderRadius: 8,
                      padding: 6,
                      cursor: 'pointer',
                    }}
                  >
                    <Trash2 size={13} />
                  </button>
                </>
              )}
              {m.isDefault && <CheckCircle2 size={17} color={accent} />}
            </div>
          </div>
        ))}
      </div>

      {!addingType ? (
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            onClick={() => setAddingType('UPI')}
            style={{
              flex: 1,
              border: `1px dashed ${accent}`,
              background: '#eff6ff',
              color: accent,
              borderRadius: 12,
              padding: '10px',
              fontSize: 12,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 5,
            }}
          >
            <Plus size={14} /> Add UPI ID
          </button>
          <button
            type="button"
            onClick={() => setAddingType('Card')}
            style={{
              flex: 1,
              border: '1px dashed #64748b',
              background: '#f8fafc',
              color: '#0f172a',
              borderRadius: 12,
              padding: '10px',
              fontSize: 12,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 5,
            }}
          >
            <Plus size={14} /> Add Card
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleAdd}
          style={{
            border: '1px solid #cbd5e1',
            borderRadius: 14,
            padding: 12,
            background: '#f8fafc',
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          <div style={{ fontSize: 12, fontWeight: 700, color: '#0f172a' }}>
            Add New {addingType}
          </div>
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder={addingType === 'UPI' ? 'e.g. saurabh@okicici' : 'Card number (last 4 digits)'}
            style={{
              border: '1px solid #cbd5e1',
              borderRadius: 10,
              padding: '8px 10px',
              fontSize: 12.5,
              outline: 'none',
            }}
          />
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="submit"
              style={{
                flex: 1,
                border: 'none',
                borderRadius: 10,
                background: accent,
                color: '#ffffff',
                padding: '8px',
                fontSize: 12,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Save {addingType}
            </button>
            <button
              type="button"
              onClick={() => {
                setAddingType(null);
                setInputVal('');
              }}
              style={{
                border: '1px solid #cbd5e1',
                borderRadius: 10,
                background: '#ffffff',
                color: '#334155',
                padding: '8px 12px',
                fontSize: 12,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div
        style={{
          border: '1px solid #e2e8f0',
          borderRadius: 14,
          padding: 12,
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: '#0f172a' }}>
              Auto-Renew Monthly Pass
            </div>
            <div style={{ fontSize: 11, color: '#64748b' }}>
              Charge default UPI 24h before pass expiry
            </div>
          </div>
          <TogglePill enabled={autoRenewPass} onToggle={onToggleAutoRenew} accent={accent} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: '#0f172a' }}>
              Corporate GST Invoices
            </div>
            <div style={{ fontSize: 11, color: '#64748b' }}>
              Auto-email tax receipts to saurabh@routemate.in
            </div>
          </div>
          <TogglePill enabled={corpBilling} onToggle={onToggleCorpBilling} accent={accent} />
        </div>
      </div>
    </SheetShell>
  );
}

/* 3. PAST RIDES */
export function PastRidesSheet({
  onClose,
  accent,
  bookings,
  onQuickBookMode,
  onOpenActivityTab,
  onShowToast,
}) {
  const totalSpent = bookings.reduce((sum, b) => sum + (b.amount || 0), 0);

  return (
    <SheetShell
      title="Past Rides & Receipts"
      subtitle={`${bookings.length} completed trips • ₹${totalSpent} total`}
      onClose={onClose}
      accent={accent}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {bookings.map((b) => (
          <div
            key={b.id}
            style={{
              border: '1px solid #e2e8f0',
              borderRadius: 16,
              padding: 12,
              background: '#ffffff',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 800, color: '#0f172a' }}>
                  {b.vehicleName}
                </div>
                <div style={{ fontSize: 11, color: '#64748b' }}>
                  {b.date} • {b.vehicleNo}
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 14, fontWeight: 800, color: '#0f172a' }}>₹{b.amount}</div>
                <div style={{ fontSize: 10.5, fontWeight: 700, color: '#059669' }}>{b.status}</div>
              </div>
            </div>

            <div
              style={{
                background: '#f8fafc',
                borderRadius: 10,
                padding: '8px 10px',
                fontSize: 11.5,
                color: '#334155',
                lineHeight: 1.45,
              }}
            >
              <div>
                <strong>From:</strong> {b.from}
              </div>
              <div>
                <strong>To:</strong> {b.to}
              </div>
              <div style={{ color: '#64748b', marginTop: 2 }}>
                ID: {b.id} • {b.distanceKm} km • OTP {b.otp}
              </div>
            </div>

            <div style={{ display: 'flex', gap: 8 }}>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onQuickBookMode(b.mode);
                }}
                style={{
                  flex: 1,
                  border: 'none',
                  borderRadius: 10,
                  background: accent,
                  color: '#ffffff',
                  padding: '8px',
                  fontSize: 11.5,
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 5,
                }}
              >
                <RotateCcw size={13} /> Rebook
              </button>
              <button
                type="button"
                onClick={() => onShowToast(`Receipt for ${b.id} sent to saurabh@routemate.in`)}
                style={{
                  flex: 1,
                  border: '1px solid #cbd5e1',
                  borderRadius: 10,
                  background: '#ffffff',
                  color: '#0f172a',
                  padding: '8px',
                  fontSize: 11.5,
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 5,
                }}
              >
                <Receipt size={13} color={accent} /> Email Receipt
              </button>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => {
          onClose();
          onOpenActivityTab();
        }}
        style={{
          border: '1px solid #cbd5e1',
          borderRadius: 12,
          background: '#f8fafc',
          color: '#0f172a',
          padding: '11px',
          fontSize: 12.5,
          fontWeight: 700,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 6,
        }}
      >
        <History size={15} color={accent} /> Open Full Activity Tab
      </button>
    </SheetShell>
  );
}

/* 4. SAFETY & EMERGENCY */
export function SafetySheet({
  onClose,
  accent,
  parentAlertsEnabled,
  onToggleParentAlerts,
  parentPhone,
  onShowToast,
}) {
  const [liveCctv, setLiveCctv] = useState(true);
  const [shakeSos, setShakeSos] = useState(true);
  const [shareLiveLink, setShareLiveLink] = useState(true);
  const [emergencyContact, setEmergencyContact] = useState(parentPhone);
  const [sosSent, setSosSent] = useState(false);

  return (
    <SheetShell
      title="Safety & SOS Center"
      subtitle="Parent SMS, Live CCTV & Emergency Controls"
      onClose={onClose}
      accent={accent}
    >
      <div
        style={{
          border: '1px solid #e2e8f0',
          borderRadius: 16,
          padding: 12,
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <BellRing size={18} color={accent} />
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#0f172a' }}>
                Parent SMS & Boarding Alerts
              </div>
              <div style={{ fontSize: 11, color: '#64748b' }}>
                Instant OTP & drop-off SMS to {emergencyContact}
              </div>
            </div>
          </div>
          <TogglePill
            enabled={parentAlertsEnabled}
            onToggle={onToggleParentAlerts}
            accent={accent}
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Video size={18} color={accent} />
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#0f172a' }}>
                School Van Live CCTV
              </div>
              <div style={{ fontSize: 11, color: '#64748b' }}>
                Dual-cabin encrypted stream during trips
              </div>
            </div>
          </div>
          <TogglePill
            enabled={liveCctv}
            onToggle={() => setLiveCctv((v) => !v)}
            accent={accent}
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <ShieldCheck size={18} color={accent} />
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#0f172a' }}>
                Share Live Route Link
              </div>
              <div style={{ fontSize: 11, color: '#64748b' }}>
                Auto-share trip ETA with trusted family
              </div>
            </div>
          </div>
          <TogglePill
            enabled={shareLiveLink}
            onToggle={() => setShareLiveLink((v) => !v)}
            accent={accent}
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <AlertTriangle size={18} color="#d97706" />
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#0f172a' }}>
                Shake Phone for SOS
              </div>
              <div style={{ fontSize: 11, color: '#64748b' }}>
                Triggers 5s countdown alert to Safety Desk
              </div>
            </div>
          </div>
          <TogglePill
            enabled={shakeSos}
            onToggle={() => setShakeSos((v) => !v)}
            accent={accent}
          />
        </div>
      </div>

      <div
        style={{
          border: '1px solid #e2e8f0',
          borderRadius: 14,
          padding: 12,
          background: '#f8fafc',
          display: 'flex',
          flexDirection: 'column',
          gap: 6,
        }}
      >
        <label style={{ fontSize: 11.5, fontWeight: 700, color: '#334155' }}>
          Emergency / Parent Phone Number
        </label>
        <div style={{ display: 'flex', gap: 8 }}>
          <input
            type="tel"
            value={emergencyContact}
            onChange={(e) => setEmergencyContact(e.target.value)}
            style={{
              flex: 1,
              border: '1px solid #cbd5e1',
              borderRadius: 10,
              padding: '8px 10px',
              fontSize: 12.5,
              background: '#ffffff',
            }}
          />
          <button
            type="button"
            onClick={() => onShowToast(`Emergency contact saved: ${emergencyContact}`)}
            style={{
              border: 'none',
              borderRadius: 10,
              background: accent,
              color: '#ffffff',
              padding: '0 14px',
              fontSize: 12,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Save
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        <button
          type="button"
          onClick={() => {
            setSosSent(true);
            onShowToast('Test SOS ping sent to RouteMate Safety Desk!');
          }}
          style={{
            flex: 1,
            border: 'none',
            borderRadius: 12,
            background: sosSent ? '#059669' : '#dc2626',
            color: '#ffffff',
            padding: '11px',
            fontSize: 12.5,
            fontWeight: 800,
            cursor: 'pointer',
          }}
        >
          {sosSent ? 'Test SOS Verified ✓' : 'Send Test SOS Alert'}
        </button>
        <button
          type="button"
          onClick={() => onShowToast('Dialing 112 Emergency Helpline...')}
          style={{
            border: '1px solid #fca5a5',
            borderRadius: 12,
            background: '#fef2f2',
            color: '#b91c1c',
            padding: '11px 14px',
            fontSize: 12.5,
            fontWeight: 800,
            cursor: 'pointer',
          }}
        >
          Call 112
        </button>
      </div>
    </SheetShell>
  );
}

/* 5. REFER AND EARN */
export function ReferSheet({ onClose, accent, onClaimBonus, onShowToast }) {
  const [friendCode, setFriendCode] = useState('');
  const [claimed, setClaimed] = useState(false);
  const myCode = 'SAURABH50';

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(myCode).catch(() => {});
    }
    onShowToast(`Referral code ${myCode} copied!`);
  };

  const handleApplyFriendCode = (e) => {
    e.preventDefault();
    if (claimed) {
      onShowToast('Referral bonus already claimed!');
      return;
    }
    if (friendCode.trim().length < 4) {
      onShowToast('Enter a valid referral code (e.g. NOIDA50)');
      return;
    }
    setClaimed(true);
    onClaimBonus(50, `Referral Bonus (${friendCode.trim().toUpperCase()})`);
    setFriendCode('');
  };

  return (
    <SheetShell
      title="Refer & Earn ₹50"
      subtitle="Invite Noida commuters & earn instant credits"
      onClose={onClose}
      accent={accent}
    >
      <div
        style={{
          background: 'linear-gradient(135deg, #0f172a 0%, #1d4ed8 100%)',
          color: '#ffffff',
          borderRadius: 18,
          padding: 16,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Gift size={20} color="#93c5fd" />
          <span style={{ fontSize: 14, fontWeight: 800 }}>Give ₹50, Get ₹50</span>
        </div>
        <div style={{ fontSize: 12, color: '#dbeafe', lineHeight: 1.45 }}>
          Your friend gets ₹50 off their first Office Commute or School Van pass, and you get ₹50
          RouteMate Credits when they complete 1 ride.
        </div>
        <div
          style={{
            background: 'rgba(255,255,255,0.12)',
            border: '1px dashed rgba(147,197,253,0.6)',
            borderRadius: 12,
            padding: '10px 12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontSize: 16, fontWeight: 800, letterSpacing: 1.2 }}>{myCode}</span>
          <div style={{ display: 'flex', gap: 6 }}>
            <button
              type="button"
              onClick={handleCopy}
              style={{
                border: 'none',
                borderRadius: 8,
                background: '#ffffff',
                color: '#0f172a',
                padding: '6px 10px',
                fontSize: 11.5,
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              <Copy size={12} /> Copy
            </button>
            <button
              type="button"
              onClick={() => onShowToast('Invite link ready to share on WhatsApp!')}
              style={{
                border: 'none',
                borderRadius: 8,
                background: '#2563eb',
                color: '#ffffff',
                padding: '6px 10px',
                fontSize: 11.5,
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              <Share2 size={12} /> Share
            </button>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
        {[
          { label: 'Invited', val: '4' },
          { label: 'Joined', val: '3' },
          { label: 'Earned', val: '₹150' },
        ].map((stat) => (
          <div
            key={stat.label}
            style={{
              border: '1px solid #e2e8f0',
              borderRadius: 12,
              padding: '10px 8px',
              textAlign: 'center',
              background: '#f8fafc',
            }}
          >
            <div style={{ fontSize: 16, fontWeight: 800, color: '#0f172a' }}>{stat.val}</div>
            <div style={{ fontSize: 11, color: '#64748b' }}>{stat.label}</div>
          </div>
        ))}
      </div>

      <form
        onSubmit={handleApplyFriendCode}
        style={{
          border: '1px solid #e2e8f0',
          borderRadius: 14,
          padding: 12,
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
        }}
      >
        <div style={{ fontSize: 12, fontWeight: 700, color: '#0f172a' }}>
          Have a friend&apos;s referral code?
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <input
            type="text"
            value={friendCode}
            onChange={(e) => setFriendCode(e.target.value)}
            placeholder="Enter code (e.g. NOIDA50)"
            disabled={claimed}
            style={{
              flex: 1,
              border: '1px solid #cbd5e1',
              borderRadius: 10,
              padding: '8px 10px',
              fontSize: 12.5,
              textTransform: 'uppercase',
            }}
          />
          <button
            type="submit"
            disabled={claimed}
            style={{
              border: 'none',
              borderRadius: 10,
              background: claimed ? '#059669' : accent,
              color: '#ffffff',
              padding: '0 14px',
              fontSize: 12,
              fontWeight: 700,
              cursor: claimed ? 'default' : 'pointer',
            }}
          >
            {claimed ? 'Credited ✓' : 'Apply ₹50'}
          </button>
        </div>
      </form>
    </SheetShell>
  );
}

/* 6. MY REWARDS */
export function RewardsSheet({ onClose, accent, onRedeemToWallet, onShowToast }) {
  const [points, setPoints] = useState(1240);
  const [redeemedIds, setRedeemedIds] = useState([]);

  const rewards = [
    {
      id: 'rew-1',
      title: '₹50 RouteMate Credits',
      desc: 'Instant wallet credit for any ride or pass',
      cost: 400,
      creditAmount: 50,
    },
    {
      id: 'rew-2',
      title: '₹100 Office Pass Voucher',
      desc: 'Applies automatically on next 1M Pass',
      cost: 750,
      creditAmount: 100,
    },
    {
      id: 'rew-3',
      title: 'Priority Metro Shuttle Seat',
      desc: '7-day reserved front seat at Sector 62 Hub',
      cost: 300,
      creditAmount: 0,
      promoCode: 'FRONTSEAT7',
    },
  ];

  const handleRedeem = (r) => {
    if (redeemedIds.includes(r.id)) return;
    if (points < r.cost) {
      onShowToast('Not enough commuter points yet');
      return;
    }
    setPoints((p) => p - r.cost);
    setRedeemedIds((prev) => [...prev, r.id]);
    if (r.creditAmount > 0) {
      onRedeemToWallet(r.creditAmount, `Reward Redeemed: ${r.title}`);
    } else {
      onShowToast(`Unlocked! Use code ${r.promoCode}`);
    }
  };

  return (
    <SheetShell
      title="My Rewards"
      subtitle="Noida Pilot Gold • 18.4 kg CO₂ saved"
      onClose={onClose}
      accent={accent}
    >
      <div
        style={{
          background: '#eff6ff',
          border: '1px solid #bfdbfe',
          borderRadius: 16,
          padding: 14,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <div style={{ fontSize: 11.5, fontWeight: 700, color: accent }}>Commuter Points</div>
          <div style={{ fontSize: 24, fontWeight: 800, color: '#0f172a' }}>{points} pts</div>
          <div style={{ fontSize: 11, color: '#475569' }}>260 pts away from Platinum Tier</div>
        </div>
        <Award size={36} color={accent} />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {rewards.map((r) => {
          const done = redeemedIds.includes(r.id);
          return (
            <div
              key={r.id}
              style={{
                border: '1px solid #e2e8f0',
                borderRadius: 14,
                padding: 12,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
              }}
            >
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#0f172a' }}>{r.title}</div>
                <div style={{ fontSize: 11, color: '#64748b', marginTop: 2 }}>{r.desc}</div>
                <div style={{ fontSize: 11, fontWeight: 700, color: accent, marginTop: 4 }}>
                  {r.cost} pts
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleRedeem(r)}
                disabled={done}
                style={{
                  border: 'none',
                  borderRadius: 10,
                  background: done ? '#059669' : accent,
                  color: '#ffffff',
                  padding: '8px 12px',
                  fontSize: 11.5,
                  fontWeight: 700,
                  cursor: done ? 'default' : 'pointer',
                  flexShrink: 0,
                }}
              >
                {done ? 'Claimed ✓' : 'Redeem'}
              </button>
            </div>
          );
        })}
      </div>
    </SheetShell>
  );
}

/* 7. ROUTEMATE PASS SUMMARY */
export function PassSummarySheet({ onClose, accent, passes, onOpenPassesTab }) {
  return (
    <SheetShell
      title="RouteMate Pass"
      subtitle={`${passes.length} active pass${passes.length === 1 ? '' : 'es'}`}
      onClose={onClose}
      accent={accent}
    >
      {passes.map((p) => {
        const pct = Math.round((p.ridesLeft / p.totalRides) * 100);
        return (
          <div
            key={p.id}
            style={{
              border: '1px solid #e2e8f0',
              borderRadius: 16,
              padding: 14,
              background: '#f8fafc',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 13.5, fontWeight: 800, color: '#0f172a' }}>{p.title}</span>
              <span
                style={{
                  fontSize: 10.5,
                  fontWeight: 700,
                  color: '#047857',
                  background: '#ecfdf5',
                  padding: '3px 8px',
                  borderRadius: 999,
                }}
              >
                {p.status}
              </span>
            </div>
            <div style={{ fontSize: 11.5, color: '#475569' }}>{p.route}</div>
            <div
              style={{
                height: 7,
                background: '#e2e8f0',
                borderRadius: 999,
                overflow: 'hidden',
              }}
            >
              <div style={{ width: `${pct}%`, height: '100%', background: accent }} />
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: 11,
                color: '#64748b',
                fontWeight: 600,
              }}
            >
              <span>
                {p.ridesLeft} / {p.totalRides} rides left
              </span>
              <span>Valid till {p.validTill}</span>
            </div>
          </div>
        );
      })}

      <button
        type="button"
        onClick={() => {
          onClose();
          onOpenPassesTab();
        }}
        style={{
          border: 'none',
          borderRadius: 12,
          background: accent,
          color: '#ffffff',
          padding: '12px',
          fontSize: 13,
          fontWeight: 700,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 6,
        }}
      >
        <Ticket size={15} /> Manage & Buy Passes
      </button>
    </SheetShell>
  );
}

/* 8. ROUTEMATE CREDITS */
export function CreditsSheet({
  onClose,
  accent,
  walletBalance,
  transactions,
  onAddMoney,
}) {
  const [customAmt, setCustomAmt] = useState('');

  const handleCustomTopup = (e) => {
    e.preventDefault();
    const num = Number(customAmt);
    if (!num || num < 10 || num > 10000) return;
    onAddMoney(num, 'Added via UPI (Instant)');
    setCustomAmt('');
  };

  return (
    <SheetShell
      title="RouteMate Credits"
      subtitle="Instant 1-tap checkout for rides & passes"
      onClose={onClose}
      accent={accent}
    >
      <div
        style={{
          background: 'linear-gradient(135deg, #020617 0%, #1d4ed8 100%)',
          color: '#ffffff',
          borderRadius: 18,
          padding: 16,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <div style={{ fontSize: 11.5, color: '#bfdbfe', fontWeight: 600 }}>Available Balance</div>
          <div style={{ fontSize: 28, fontWeight: 800, marginTop: 2 }}>₹{walletBalance}</div>
        </div>
        <Coins size={34} color="#93c5fd" />
      </div>

      <div>
        <div style={{ fontSize: 12, fontWeight: 700, color: '#334155', marginBottom: 8 }}>
          Quick Top-Up
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
          {[100, 250, 500, 1000].map((amt) => (
            <button
              key={amt}
              type="button"
              onClick={() => onAddMoney(amt, 'Added via UPI (Instant)')}
              style={{
                border: `1px solid ${accent}`,
                background: '#eff6ff',
                color: accent,
                borderRadius: 10,
                padding: '9px 4px',
                fontSize: 12,
                fontWeight: 800,
                cursor: 'pointer',
              }}
            >
              +₹{amt}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleCustomTopup} style={{ display: 'flex', gap: 8 }}>
        <input
          type="number"
          min={10}
          max={10000}
          value={customAmt}
          onChange={(e) => setCustomAmt(e.target.value)}
          placeholder="Custom amount (₹10 - ₹10,000)"
          style={{
            flex: 1,
            border: '1px solid #cbd5e1',
            borderRadius: 10,
            padding: '8px 10px',
            fontSize: 12.5,
          }}
        />
        <button
          type="submit"
          style={{
            border: 'none',
            borderRadius: 10,
            background: accent,
            color: '#ffffff',
            padding: '0 14px',
            fontSize: 12,
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          Add
        </button>
      </form>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: '#334155' }}>Recent Transactions</div>
        {transactions.map((tx) => (
          <div
            key={tx.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              border: '1px solid #e2e8f0',
              borderRadius: 12,
              padding: '9px 12px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
              {tx.type === 'credit' ? (
                <ArrowDownLeft size={16} color="#059669" />
              ) : (
                <ArrowUpRight size={16} color="#dc2626" />
              )}
              <div>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: '#0f172a' }}>{tx.title}</div>
                <div style={{ fontSize: 11, color: '#64748b' }}>{tx.date}</div>
              </div>
            </div>
            <span
              style={{
                fontSize: 13,
                fontWeight: 800,
                color: tx.type === 'credit' ? '#059669' : '#0f172a',
              }}
            >
              {tx.type === 'credit' ? '+' : '-'}₹{tx.amount}
            </span>
          </div>
        ))}
      </div>
    </SheetShell>
  );
}

/* 9. NOTIFICATIONS */
export function NotificationsSheet({
  onClose,
  accent,
  notifications,
  onMarkRead,
  onMarkAllRead,
}) {
  const [filter, setFilter] = useState('all');
  const [prefs, setPrefs] = useState({ rides: true, school: true, offers: true });

  const visible =
    filter === 'unread' ? notifications.filter((n) => !n.read) : notifications;

  return (
    <SheetShell
      title="Notifications"
      subtitle={`${notifications.filter((n) => !n.read).length} unread alerts`}
      onClose={onClose}
      accent={accent}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {['all', 'unread'].map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              style={{
                border: `1px solid ${filter === f ? accent : '#cbd5e1'}`,
                background: filter === f ? accent : '#ffffff',
                color: filter === f ? '#ffffff' : '#334155',
                borderRadius: 999,
                padding: '5px 12px',
                fontSize: 11.5,
                fontWeight: 700,
                cursor: 'pointer',
                textTransform: 'capitalize',
              }}
            >
              {f}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={onMarkAllRead}
          style={{
            border: 'none',
            background: 'transparent',
            color: accent,
            fontSize: 11.5,
            fontWeight: 700,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 4,
          }}
        >
          <Check size={13} /> Mark all read
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {visible.map((n) => (
          <button
            key={n.id}
            type="button"
            onClick={() => onMarkRead(n.id)}
            style={{
              textAlign: 'left',
              border: `1px solid ${n.read ? '#e2e8f0' : '#bfdbfe'}`,
              background: n.read ? '#ffffff' : '#eff6ff',
              borderRadius: 14,
              padding: '11px 12px',
              cursor: 'pointer',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 12.5, fontWeight: 700, color: '#0f172a' }}>{n.title}</span>
              {!n.read && (
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    background: accent,
                    flexShrink: 0,
                  }}
                />
              )}
            </div>
            <div style={{ fontSize: 11.5, color: '#475569', marginTop: 3 }}>{n.body}</div>
            <div style={{ fontSize: 10.5, color: '#64748b', marginTop: 4 }}>{n.time}</div>
          </button>
        ))}
        {visible.length === 0 && (
          <div style={{ fontSize: 12, color: '#64748b', textAlign: 'center', padding: 14 }}>
            All caught up! No unread notifications.
          </div>
        )}
      </div>

      <div
        style={{
          border: '1px solid #e2e8f0',
          borderRadius: 14,
          padding: 12,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        <div style={{ fontSize: 12, fontWeight: 700, color: '#0f172a' }}>Alert Preferences</div>
        {[
          { key: 'rides', label: 'Ride & Shuttle Arrival Updates' },
          { key: 'school', label: 'School Van Boarding & Drop SMS' },
          { key: 'offers', label: 'Pass Renewals & Credit Offers' },
        ].map((item) => (
          <div
            key={item.key}
            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
          >
            <span style={{ fontSize: 12, color: '#334155' }}>{item.label}</span>
            <TogglePill
              enabled={prefs[item.key]}
              onToggle={() => setPrefs((p) => ({ ...p, [item.key]: !p[item.key] }))}
              accent={accent}
            />
          </div>
        ))}
      </div>
    </SheetShell>
  );
}

/* 10. CLAIMS & TRIP PROTECTION */
export function ClaimsSheet({ onClose, accent, bookings, claims, onSubmitClaim, onShowToast }) {
  const [rideId, setRideId] = useState(bookings[0]?.id || 'RM-88412');
  const [claimType, setClaimType] = useState('Fare Dispute');
  const [details, setDetails] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!details.trim()) {
      onShowToast('Please enter brief claim details');
      return;
    }
    onSubmitClaim({
      id: `CLM-${Math.floor(2100 + Math.random() * 7000)}`,
      rideId,
      type: claimType,
      details: details.trim(),
      status: 'Under Review',
      date: 'Just now',
    });
    setDetails('');
  };

  return (
    <SheetShell
      title="Claims & Trip Protection"
      subtitle="₹5,00,000 Ride Insurance & Fare Guarantee"
      onClose={onClose}
      accent={accent}
    >
      <div
        style={{
          background: '#ecfdf5',
          border: '1px solid #a7f3d0',
          borderRadius: 14,
          padding: 12,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <Shield size={22} color="#059669" />
        <div>
          <div style={{ fontSize: 12.5, fontWeight: 800, color: '#065f46' }}>
            Active Trip Protection Coverage
          </div>
          <div style={{ fontSize: 11, color: '#047857' }}>
            Covers accidental medical, lost baggage & 15-min delay guarantee
          </div>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        style={{
          border: '1px solid #e2e8f0',
          borderRadius: 16,
          padding: 12,
          background: '#f8fafc',
          display: 'flex',
          flexDirection: 'column',
          gap: 9,
        }}
      >
        <div style={{ fontSize: 12.5, fontWeight: 700, color: '#0f172a', display: 'flex', alignItems: 'center', gap: 6 }}>
          <FilePlus2 size={15} color={accent} /> File a New Claim
        </div>
        <select
          value={rideId}
          onChange={(e) => setRideId(e.target.value)}
          style={{
            border: '1px solid #cbd5e1',
            borderRadius: 10,
            padding: '8px 10px',
            fontSize: 12,
            background: '#ffffff',
          }}
        >
          {bookings.map((b) => (
            <option key={b.id} value={b.id}>
              {b.id} • {b.vehicleName} (₹{b.amount})
            </option>
          ))}
        </select>
        <select
          value={claimType}
          onChange={(e) => setClaimType(e.target.value)}
          style={{
            border: '1px solid #cbd5e1',
            borderRadius: 10,
            padding: '8px 10px',
            fontSize: 12,
            background: '#ffffff',
          }}
        >
          <option value="Fare Dispute">Fare Dispute / Overcharge</option>
          <option value="Delay Guarantee">Shuttle Delay Guarantee</option>
          <option value="Lost Item">Lost Item Protection</option>
          <option value="Trip Insurance">Accidental / Medical Claim</option>
        </select>
        <textarea
          rows={2}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="Explain what happened..."
          style={{
            border: '1px solid #cbd5e1',
            borderRadius: 10,
            padding: '8px 10px',
            fontSize: 12,
            resize: 'none',
            fontFamily: 'inherit',
          }}
        />
        <button
          type="submit"
          style={{
            border: 'none',
            borderRadius: 10,
            background: accent,
            color: '#ffffff',
            padding: '10px',
            fontSize: 12.5,
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          Submit Claim
        </button>
      </form>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: '#334155' }}>Recent Claims</div>
        {claims.map((c) => (
          <div
            key={c.id}
            style={{
              border: '1px solid #e2e8f0',
              borderRadius: 12,
              padding: '10px 12px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <div>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: '#0f172a' }}>
                {c.id} • {c.type}
              </div>
              <div style={{ fontSize: 11, color: '#64748b' }}>
                Ride {c.rideId} • {c.date}
              </div>
            </div>
            <span
              style={{
                fontSize: 10.5,
                fontWeight: 700,
                color: c.status === 'Settled' ? '#047857' : '#b45309',
                background: c.status === 'Settled' ? '#ecfdf5' : '#fffbeb',
                padding: '3px 8px',
                borderRadius: 999,
                flexShrink: 0,
              }}
            >
              {c.status}
            </span>
          </div>
        ))}
      </div>
    </SheetShell>
  );
}

/* 11. APP THEME PICKER */
export function ThemeSheet({ onClose, currentThemeId, onSelectTheme }) {
  return (
    <SheetShell
      title="App Theme"
      subtitle="Choose your RouteMate visual palette"
      onClose={onClose}
      accent={APP_THEMES.find((t) => t.id === currentThemeId)?.accent || '#1d4ed8'}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {APP_THEMES.map((theme) => {
          const active = theme.id === currentThemeId;
          return (
            <button
              key={theme.id}
              type="button"
              onClick={() => onSelectTheme(theme.id)}
              style={{
                border: `2px solid ${active ? theme.accent : '#e2e8f0'}`,
                borderRadius: 16,
                padding: '12px 14px',
                background: active ? theme.accentSoft : '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 10,
                    background: theme.headerGrad,
                    border: '1px solid rgba(0,0,0,0.1)',
                  }}
                />
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontSize: 13.5, fontWeight: 700, color: '#0f172a' }}>
                    {theme.name}
                  </div>
                  <div style={{ fontSize: 11, color: '#64748b' }}>
                    {active ? 'Currently active' : 'Tap to apply theme'}
                  </div>
                </div>
              </div>
              {active ? (
                <CheckCircle2 size={18} color={theme.accent} />
              ) : (
                <ChevronRight size={16} color="#94a3b8" />
              )}
            </button>
          );
        })}
      </div>
      <div
        style={{
          fontSize: 11,
          color: '#64748b',
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          padding: '2px 4px',
        }}
      >
        <Palette size={13} />
        <span>Theme updates your portal header, icons, and accent controls immediately.</span>
      </div>
    </SheetShell>
  );
}
