import React from 'react';
import { Star, ChevronRight, Building2 } from 'lucide-react';

const POPULAR_CORRIDORS = [
  {
    id: 'cor-1',
    time: '8:30 AM',
    route: 'Sector 52 → Sector 62',
    price: '₹4,000/mo',
    rating: '4.8',
    image: '/corridor-1.jpg',
  },
  {
    id: 'cor-2',
    time: '8:45 AM',
    route: 'Sector 76 → Sector 126',
    price: '₹4,400/mo',
    rating: '4.7',
    image: '/corridor-2.jpg',
  },
];

/**
 * Clean, spacious Home bottom section featuring:
 * 1. AI Corporate Staff Cab Poster Banner
 * 2. Popular Corridors 2-card photo grid
 * 3. Seamless #goRouteMate cityscape watermark footer
 */
export function HomePromoFooter({ onOpenCorporateService, onViewPasses }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginTop: 4 }}>
      {/* 1. Modern Blue & White Corporate Cab & Van Service Poster Banner */}
      <button
        type="button"
        onClick={onOpenCorporateService}
        style={{
          position: 'relative',
          border: '1px solid #bfdbfe',
          padding: 0,
          borderRadius: 20,
          overflow: 'hidden',
          cursor: 'pointer',
          boxShadow: '0 10px 26px rgba(29, 78, 216, 0.16)',
          background: '#0f172a',
          display: 'block',
          width: '100%',
          height: 152,
          textAlign: 'left',
        }}
      >
        <img
          src="/pass-office.jpg"
          alt="Corporate Staff Cab & Van Service"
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
            height: '100%',
            padding: '14px 16px',
            background:
              'linear-gradient(102deg, rgba(2,6,23,0.92) 0%, rgba(29,78,216,0.78) 56%, rgba(29,78,216,0.28) 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
            <div>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  fontSize: 9.5,
                  fontWeight: 700,
                  background: 'rgba(255,255,255,0.16)',
                  backdropFilter: 'blur(6px)',
                  color: '#dbeafe',
                  padding: '3px 8px',
                  borderRadius: 999,
                  letterSpacing: 0.4,
                }}
              >
                <Building2 size={10} /> FOR COMPANIES
              </span>
              <div
                style={{
                  fontSize: 16.5,
                  fontWeight: 700,
                  color: '#ffffff',
                  marginTop: 7,
                  lineHeight: 1.2,
                }}
              >
                Corporate Cab & Van
              </div>
              <div style={{ fontSize: 11, color: '#dbeafe', marginTop: 3 }}>
                Daily staff pickup & shift shuttles
              </div>
            </div>

            <div>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  background: '#ffffff',
                  color: '#1d4ed8',
                  borderRadius: 999,
                  padding: '6px 13px',
                  fontSize: 11.5,
                  fontWeight: 700,
                  boxShadow: '0 4px 12px rgba(2,6,23,0.25)',
                }}
              >
                Click Here <ChevronRight size={13} strokeWidth={2.5} />
              </span>
            </div>
          </div>
        </div>
      </button>

      {/* 2. Popular Corridors Section (Matches Reference Screenshot) */}
      <div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 10,
          }}
        >
          <h2 style={{ fontSize: 16, fontWeight: 800, color: '#0f172a' }}>Popular corridors</h2>
          <button
            type="button"
            onClick={onViewPasses}
            style={{
              border: 'none',
              background: 'transparent',
              fontSize: 12.5,
              fontWeight: 600,
              color: '#64748b',
              cursor: 'pointer',
            }}
          >
            View all
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {POPULAR_CORRIDORS.map((cor) => (
            <button
              key={cor.id}
              type="button"
              onClick={onViewPasses}
              style={{
                position: 'relative',
                height: 175,
                borderRadius: 18,
                overflow: 'hidden',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                textAlign: 'left',
                background: '#0f172a',
                boxShadow: '0 6px 16px rgba(15, 23, 42, 0.14)',
              }}
            >
              <img
                src={cor.image}
                alt={cor.route}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
              <div
                style={{
                  position: 'relative',
                  zIndex: 2,
                  height: '100%',
                  padding: 10,
                  background:
                    'linear-gradient(180deg, rgba(2,6,23,0.12) 0%, rgba(2,6,23,0.25) 45%, rgba(2,6,23,0.92) 100%)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                {/* Top-right Time Pill */}
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <span
                    style={{
                      background: 'rgba(15, 23, 42, 0.72)',
                      backdropFilter: 'blur(6px)',
                      color: '#ffffff',
                      fontSize: 10.5,
                      fontWeight: 700,
                      padding: '4px 9px',
                      borderRadius: 999,
                    }}
                  >
                    {cor.time}
                  </span>
                </div>

                {/* Bottom Route, Price & Rating */}
                <div>
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 800,
                      color: '#ffffff',
                      lineHeight: 1.25,
                      marginBottom: 4,
                    }}
                  >
                    {cor.route}
                  </div>
                  <div style={{ fontSize: 11.5, color: '#e2e8f0', fontWeight: 600 }}>
                    {cor.price}
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 4,
                      marginTop: 4,
                      fontSize: 11.5,
                      fontWeight: 800,
                      color: '#ffffff',
                    }}
                  >
                    <Star size={12} fill="#60a5fa" color="#60a5fa" />
                    <span>{cor.rating}</span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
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
              color: '#94a3b8',
              letterSpacing: -0.8,
              lineHeight: 1,
              marginBottom: 10,
            }}
          >
            #goRouteMate
          </div>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#475569', marginBottom: 4 }}>
            🇮🇳 Made for India
          </div>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#475569' }}>
            ❤️ Crafted in Noida
          </div>
        </div>
      </div>
    </div>
  );
}
