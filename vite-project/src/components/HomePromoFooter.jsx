import React from 'react';
import { ChevronRight } from 'lucide-react';

/**
 * Clean, spacious Home bottom section featuring the AI-generated
 * Corporate Staff Cab Poster (opens CorporateServiceModal) and #goRouteMate footer.
 */
export function HomePromoFooter({ onOpenCorporateService, onViewPasses }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 4 }}>
      {/* 1. AI-Generated Corporate Cab & Van Service Poster Banner */}
      <button
        type="button"
        onClick={onOpenCorporateService}
        style={{
          border: '1px solid #cbd5e1',
          padding: 0,
          borderRadius: 18,
          overflow: 'hidden',
          cursor: 'pointer',
          boxShadow: '0 8px 22px rgba(15, 23, 42, 0.12)',
          background: '#0f172a',
          display: 'block',
          width: '100%',
        }}
      >
        <img
          src="/corporate-cab-banner.jpg"
          alt="Corporate Staff Cab & Van Service — Click Here"
          style={{
            width: '100%',
            height: 158,
            objectFit: 'cover',
            display: 'block',
          }}
        />
      </button>

      {/* 2. Spacious Passes Strip */}
      <div
        onClick={onViewPasses}
        style={{
          background: 'linear-gradient(135deg, #e0f2fe 0%, #f0f9ff 100%)',
          borderRadius: 16,
          padding: '12px 14px',
          border: '1px solid #bae6fd',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <div style={{ fontSize: 13, fontWeight: 800, color: '#0f172a' }}>
            1-Month & 3-Month Passes
          </div>
          <div style={{ fontSize: 11, color: '#475569', marginTop: 2 }}>
            Save up to 50% on daily Office & School Van
          </div>
        </div>
        <span
          style={{
            background: '#facc15',
            color: '#0f172a',
            border: '1.5px solid #0f172a',
            borderRadius: 999,
            padding: '5px 10px',
            fontSize: 11,
            fontWeight: 800,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 2,
          }}
        >
          Passes <ChevronRight size={12} strokeWidth={3} />
        </span>
      </div>

      {/* 3. Seamless Full-Bleed Cityscape Watermark & Brand Footer */}
      <div
        style={{
          position: 'relative',
          marginLeft: -14,
          marginRight: -14,
          marginBottom: -84,
          padding: '44px 20px 104px',
          overflow: 'hidden',
          backgroundColor: '#f1f5f9',
          backgroundImage: `linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(241,245,249,0.55) 38%, rgba(241,245,249,0.88) 100%), url('/city-watermark.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center bottom',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div style={{ position: 'relative', zIndex: 2 }}>
          <div
            style={{
              fontSize: 30,
              fontWeight: 900,
              fontStyle: 'italic',
              color: '#cbd5e1',
              letterSpacing: -0.8,
              lineHeight: 1,
              marginBottom: 10,
            }}
          >
            #goRouteMate
          </div>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#64748b', marginBottom: 4 }}>
            🇮🇳 Made for India
          </div>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#64748b' }}>
            ❤️ Crafted for Smart Commutes
          </div>
        </div>
      </div>
    </div>
  );
}
