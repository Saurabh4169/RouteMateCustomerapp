import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { LocateFixed, Navigation, Footprints } from 'lucide-react';

export function LiveMap({
  currentLocation,
  destination,
  serviceMode,
  nearestHub,
  vehicles = [],
  selectedVehicleId,
  distanceKm,
  etaMins,
  isLocating,
  onFetchLiveLocation,
  height = 220,
  pickupSpotMode = false,
}) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const layerGroupRef = useRef(null);

  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [currentLocation.lat, currentLocation.lng],
      zoom: pickupSpotMode ? 16 : 14,
      zoomControl: false,
      attributionControl: false,
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      maxZoom: 19,
      subdomains: 'abcd',
    }).addTo(map);

    layerGroupRef.current = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Resize map when height changes
  useEffect(() => {
    if (mapInstanceRef.current) {
      setTimeout(() => {
        mapInstanceRef.current?.invalidateSize();
      }, 60);
    }
  }, [height, pickupSpotMode]);

  useEffect(() => {
    const map = mapInstanceRef.current;
    const group = layerGroupRef.current;
    if (!map || !group) return;

    group.clearLayers();

    const userLatLng = [currentLocation.lat, currentLocation.lng];

    // 1. Pulsing Blue GPS Marker
    const userIcon = L.divIcon({
      className: '',
      html: `<div class="gps-pulse"></div>`,
      iconSize: [14, 14],
      iconAnchor: [7, 7],
    });
    L.marker(userLatLng, { icon: userIcon }).addTo(group);

    // 2. Pickup Spot Confirmation Mode (like Screenshot 5)
    if (pickupSpotMode) {
      const targetLatLng =
        serviceMode === 'office' && nearestHub
          ? [nearestHub.lat, nearestHub.lng]
          : userLatLng;

      L.circle(userLatLng, {
        radius: serviceMode === 'office' ? 500 : 180,
        color: '#3b82f6',
        weight: 1.5,
        fillColor: '#3b82f6',
        fillOpacity: 0.14,
      }).addTo(group);

      if (serviceMode === 'office' && nearestHub) {
        L.polyline([userLatLng, targetLatLng], {
          color: '#0f172a',
          weight: 2.5,
          dashArray: '4, 6',
        }).addTo(group);
      }

      const pinIcon = L.divIcon({
        className: '',
        html: `<div style="display:flex;flex-direction:column;align-items:center;">
          <div style="width:26px;height:26px;border-radius:50%;background:#0f172a;border:3px solid #fff;box-shadow:0 4px 12px rgba(0,0,0,0.35);display:flex;align-items:center;justify-content:center;">
            <div style="width:6px;height:6px;background:#fff;border-radius:50%;"></div>
          </div>
          <div style="width:3px;height:14px;background:#0f172a;margin-top:-2px;"></div>
        </div>`,
        iconSize: [26, 40],
        iconAnchor: [13, 38],
      });
      L.marker(targetLatLng, { icon: pinIcon }).addTo(group);

      map.setView(targetLatLng, 16);
      return;
    }

    // 3. Normal Route Mode (Choose a trip)
    let routeStart = userLatLng;
    if (serviceMode === 'office' && nearestHub) {
      L.circle(userLatLng, {
        radius: 500,
        color: '#2563eb',
        weight: 1.5,
        dashArray: '5, 5',
        fillColor: '#3b82f6',
        fillOpacity: 0.1,
      }).addTo(group);

      const hubLatLng = [nearestHub.lat, nearestHub.lng];
      routeStart = hubLatLng;

      const hubIcon = L.divIcon({
        className: '',
        html: `<div style="background:#0f172a;color:#fff;padding:3px 8px;border-radius:999px;font-size:10px;font-weight:700;white-space:nowrap;border:2px solid #fff;box-shadow:0 3px 8px rgba(0,0,0,0.28);">📍 Hub ${nearestHub.distanceMeters}m</div>`,
        iconSize: [100, 24],
        iconAnchor: [50, 12],
      });

      L.marker(hubLatLng, { icon: hubIcon }).addTo(group);

      L.polyline([userLatLng, hubLatLng], {
        color: '#0f172a',
        weight: 2.5,
        dashArray: '4, 6',
      }).addTo(group);
    }

    if (destination) {
      const destLatLng = [destination.lat, destination.lng];
      const destColor = '#0f172a';

      const destIcon = L.divIcon({
        className: '',
        html: `<div style="background:#0f172a;color:#fff;padding:3px 8px;border-radius:8px;font-size:10px;font-weight:700;white-space:nowrap;border:2px solid #fff;box-shadow:0 3px 8px rgba(0,0,0,0.3);">■ Drop</div>`,
        iconSize: [64, 24],
        iconAnchor: [32, 12],
      });
      L.marker(destLatLng, { icon: destIcon }).addTo(group);

      const midLat = (routeStart[0] + destLatLng[0]) / 2 + 0.0022;
      const midLng = (routeStart[1] + destLatLng[1]) / 2 - 0.0018;

      L.polyline([routeStart, [midLat, midLng], destLatLng], {
        color: destColor,
        weight: 3.5,
        opacity: 0.9,
      }).addTo(group);
    }

    vehicles.forEach((v) => {
      const isSelected = v.id === selectedVehicleId;
      const vLat = currentLocation.lat + v.latOffset;
      const vLng = currentLocation.lng + v.lngOffset;

      const vIcon = L.divIcon({
        className: '',
        html: `<div style="background:${isSelected ? '#0f172a' : '#ffffff'};color:${isSelected ? '#ffffff' : '#0f172a'};padding:2px 6px;border-radius:10px;font-size:13px;border:2px solid ${isSelected ? '#0f172a' : '#cbd5e1'};box-shadow:0 2px 6px rgba(0,0,0,0.22);display:flex;align-items:center;gap:3px;"><span>${v.emoji}</span><span style="font-size:9px;font-weight:700;">${v.etaMins}m</span></div>`,
        iconSize: [48, 24],
        iconAnchor: [24, 12],
      });

      L.marker([vLat, vLng], { icon: vIcon }).addTo(group);
    });

    if (destination) {
      const bounds = L.latLngBounds([
        userLatLng,
        [destination.lat, destination.lng],
        ...(serviceMode === 'office' && nearestHub ? [[nearestHub.lat, nearestHub.lng]] : []),
      ]);
      map.fitBounds(bounds, { padding: [36, 36], maxZoom: 14 });
    } else {
      map.setView(userLatLng, 15);
    }
  }, [currentLocation, destination, serviceMode, nearestHub, vehicles, selectedVehicleId, pickupSpotMode]);

  return (
    <div
      style={{
        position: 'relative',
        height,
        width: '100%',
        background: '#e2e8f0',
        overflow: 'hidden',
      }}
    >
      <div ref={mapContainerRef} style={{ width: '100%', height: '100%' }} />

      {!pickupSpotMode && distanceKm && (
        <div
          style={{
            position: 'absolute',
            bottom: 12,
            left: 12,
            zIndex: 400,
            background: '#ffffff',
            padding: '5px 10px',
            borderRadius: 10,
            display: 'flex',
            alignItems: 'center',
            gap: 5,
            fontSize: 11,
            fontWeight: 700,
            color: '#0f172a',
            boxShadow: '0 2px 10px rgba(0,0,0,0.16)',
          }}
        >
          <Navigation size={11} color="#0f172a" />
          <span>
            {etaMins} mins • {distanceKm} km
          </span>
        </div>
      )}

      {serviceMode === 'office' && nearestHub && (
        <div
          style={{
            position: 'absolute',
            bottom: 12,
            right: 54,
            zIndex: 400,
            background: '#0f172a',
            color: '#ffffff',
            padding: '5px 9px',
            borderRadius: 10,
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            fontSize: 10,
            fontWeight: 700,
            boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
          }}
        >
          <Footprints size={11} />
          <span>{nearestHub.distanceMeters}m hub</span>
        </div>
      )}

      <button
        type="button"
        onClick={onFetchLiveLocation}
        title="Center on Live GPS"
        style={{
          position: 'absolute',
          bottom: 12,
          right: 12,
          zIndex: 400,
          width: 34,
          height: 34,
          borderRadius: '50%',
          background: '#ffffff',
          border: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          boxShadow: '0 2px 10px rgba(0,0,0,0.18)',
        }}
      >
        <LocateFixed size={16} color={isLocating ? '#2563eb' : '#0f172a'} />
      </button>
    </div>
  );
}
