import React, { useState } from 'react';
import { X, Building2, CheckCircle2, ShieldCheck, Send } from 'lucide-react';

const FLEET_TYPES = ['Sedan Cabs', 'AC Vans', 'Cabs + Vans'];

export function CorporateServiceModal({ isOpen, onClose }) {
  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [officeLocation, setOfficeLocation] = useState('');
  const [staffSize, setStaffSize] = useState('25–100');
  const [fleetType, setFleetType] = useState('Cabs + Vans');
  const [notes, setNotes] = useState('');
  const [submittedRef, setSubmittedRef] = useState(null);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedRef(`CORP-${Math.floor(10000 + Math.random() * 89999)}`);
  };

  const handleClose = () => {
    setSubmittedRef(null);
    onClose();
  };

  const inputStyle = {
    width: '100%',
    border: '1px solid #cbd5e1',
    borderRadius: 12,
    padding: '10px 12px',
    fontSize: 12.5,
    color: '#0f172a',
    background: '#f8fafc',
    outline: 'none',
  };

  const labelStyle = {
    display: 'block',
    fontSize: 11,
    fontWeight: 700,
    color: '#334155',
    marginBottom: 4,
  };

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 110,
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
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 16,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 12,
                background: '#eff6ff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Building2 size={19} color="#1d4ed8" />
            </div>
            <div>
              <h2 style={{ fontSize: 16, fontWeight: 800, color: '#0f172a' }}>
                Corporate Cab & Van Inquiry
              </h2>
              <p style={{ fontSize: 11, color: '#64748b' }}>
                Share your requirements • We’ll contact you shortly
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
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

        {submittedRef ? (
          <div style={{ textAlign: 'center', padding: '16px 6px' }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: '50%',
                background: '#eff6ff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 12px',
              }}
            >
              <CheckCircle2 size={32} color="#1d4ed8" />
            </div>
            <h3 style={{ fontSize: 18, fontWeight: 800, color: '#0f172a' }}>
              Request Submitted!
            </h3>
            <p style={{ fontSize: 12.5, color: '#475569', marginTop: 6, lineHeight: 1.5 }}>
              Thank you! Humari corporate fleet team aapki details review karke{' '}
              <strong>aapse jaldi contact karegi</strong>.
            </p>

            <div
              style={{
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
                borderRadius: 14,
                padding: 13,
                textAlign: 'left',
                marginTop: 14,
                marginBottom: 16,
                fontSize: 12,
                color: '#334155',
                display: 'flex',
                flexDirection: 'column',
                gap: 5,
              }}
            >
              <div>
                <strong>Reference ID:</strong> {submittedRef}
              </div>
              <div>
                <strong>Company:</strong> {companyName}
              </div>
              <div>
                <strong>Fleet Needed:</strong> {fleetType} ({staffSize} staff)
              </div>
              <div>
                <strong>Callback On:</strong> {contactPhone}
              </div>
            </div>

            <button
              type="button"
              onClick={handleClose}
              style={{
                width: '100%',
                border: 'none',
                borderRadius: 12,
                padding: '13px',
                background: '#0f172a',
                color: '#ffffff',
                fontSize: 14,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
            <div>
              <label style={labelStyle}>Company / Office Name *</label>
              <input
                type="text"
                required
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="e.g. UXDLAB Software Pvt. Ltd."
                style={inputStyle}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 9 }}>
              <div>
                <label style={labelStyle}>Contact Person *</label>
                <input
                  type="text"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="HR / Admin Name"
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Phone Number *</label>
                <input
                  type="tel"
                  required
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  style={inputStyle}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 9 }}>
              <div>
                <label style={labelStyle}>Work Email</label>
                <input
                  type="email"
                  value={workEmail}
                  onChange={(e) => setWorkEmail(e.target.value)}
                  placeholder="hr@company.com"
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Total Staff</label>
                <select
                  value={staffSize}
                  onChange={(e) => setStaffSize(e.target.value)}
                  style={inputStyle}
                >
                  <option value="10–25">10–25 Staff</option>
                  <option value="25–100">25–100 Staff</option>
                  <option value="100–500">100–500 Staff</option>
                  <option value="500+">500+ Staff</option>
                </select>
              </div>
            </div>

            <div>
              <label style={labelStyle}>Office Location / Sector *</label>
              <input
                type="text"
                required
                value={officeLocation}
                onChange={(e) => setOfficeLocation(e.target.value)}
                placeholder="e.g. Sector 62, Noida"
                style={inputStyle}
              />
            </div>

            {/* Fleet Type Selector */}
            <div>
              <label style={labelStyle}>Fleet Type Required</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 7 }}>
                {FLEET_TYPES.map((type) => {
                  const active = fleetType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setFleetType(type)}
                      style={{
                        border: active ? '1.5px solid #1d4ed8' : '1px solid #cbd5e1',
                        background: active ? '#eff6ff' : '#ffffff',
                        color: active ? '#1d4ed8' : '#475569',
                        borderRadius: 10,
                        padding: '8px 4px',
                        fontSize: 11,
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label style={labelStyle}>Shift Timings / Notes (Optional)</label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Morning 9 AM & Evening 6:30 PM shifts"
                style={{ ...inputStyle, resize: 'none', fontFamily: 'inherit' }}
              />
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
              <ShieldCheck size={14} color="#1d4ed8" />
              <span>Dedicated fleet manager will reach out with custom pricing</span>
            </div>

            <button
              type="submit"
              style={{
                width: '100%',
                border: 'none',
                borderRadius: 12,
                padding: '13px 16px',
                background: '#1d4ed8',
                color: '#ffffff',
                fontSize: 14,
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                marginTop: 2,
              }}
            >
              <Send size={15} />
              <span>Submit Request</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
