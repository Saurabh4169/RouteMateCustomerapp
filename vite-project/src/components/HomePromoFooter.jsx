import React from 'react';
import { Star } from 'lucide-react';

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
            height: 154,
            objectFit: 'cover',
            display: 'block',
          }}
        />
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
