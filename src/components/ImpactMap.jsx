import React, { useEffect, useRef, useState } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { useNavigate } from 'react-router-dom';

// Fallback lat/lng coordinates to major Indian cities (MapLibre uses [Lng, Lat])
const FALLBACK_COORDS = [
  [77.2090, 28.6139], // New Delhi
  [72.8777, 19.0760], // Mumbai
  [77.5946, 12.9716], // Bangalore
  [80.2707, 13.0827], // Chennai
  [88.3639, 22.5726], // Kolkata
  [78.4867, 17.3850], // Hyderabad
  [73.8567, 18.5204], // Pune
  [75.7873, 26.9124]  // Jaipur
];

export default function ImpactMap({ opportunities = [] }) {
  const mapContainer = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef([]);
  const navigate = useNavigate();
  const [userLoc, setUserLoc] = useState(null);

  useEffect(() => {
    // Attempt High-Accuracy Device GPS first
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          // Success: High precision Lng, Lat
          setUserLoc([position.coords.longitude, position.coords.latitude]);
        },
        () => {
          // Fallback if user denies permission or it fails
          fetchIpLocation();
        },
        { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
      );
    } else {
      fetchIpLocation();
    }

    // IP-based fallback if GPS is unavailable or denied
    async function fetchIpLocation() {
      try {
        const res = await fetch('https://ipapi.co/json/');
        const data = await res.json();
        if (data.latitude && data.longitude) {
          setUserLoc([data.longitude, data.latitude]);
        }
      } catch (e) {
        console.error("Location fetch failed", e);
      }
    }
  }, []);

  useEffect(() => {
    if (mapRef.current) return; // initialize map only once
    
    // Create new WebGL powered map instance
    mapRef.current = new maplibregl.Map({
      container: mapContainer.current,
      style: 'https://tiles.openfreemap.org/styles/positron', // A clean light WebGL style, no API key needed
      center: [78.9629, 20.5937], // Center of India (Lng, Lat)
      zoom: 4,
      scrollZoom: false,
      attributionControl: false
    });
    
    mapRef.current.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');
    mapRef.current.addControl(new maplibregl.AttributionControl({
      compact: true,
      customAttribution: '© OpenStreetMap contributors'
    }), 'bottom-right');

    // Wait for map load before doing bounds or moving
    mapRef.current.on('load', () => {
      if (userLoc) {
         mapRef.current.flyTo({ center: userLoc, zoom: 11, duration: 1500 });
      } else if (opportunities && opportunities.length > 0) {
         fitMapToBounds();
      }
    });

    return () => {
      if (mapRef.current) {
         mapRef.current.remove();
         mapRef.current = null;
      }
    };
  }, []);

  // Update bounds if opportunities change after load
  const fitMapToBounds = () => {
    if (!mapRef.current || !mapRef.current.loaded()) return;
    if (userLoc) {
        mapRef.current.flyTo({ center: userLoc, zoom: 11, duration: 1500 });
        return;
    }
    
    const bounds = new maplibregl.LngLatBounds();
    let hasCoords = false;
    
    opportunities.forEach((opp, idx) => {
       let coords = [...FALLBACK_COORDS[idx % FALLBACK_COORDS.length]];
       if (opp.location && opp.location.includes('|')) {
         const parts = opp.location.split('|');
         if (parts.length >= 3) {
            coords = [parseFloat(parts[2]), parseFloat(parts[1])]; // Lng, Lat
         }
       }
       bounds.extend(coords);
       hasCoords = true;
    });
    
    if (hasCoords) {
      mapRef.current.fitBounds(bounds, { padding: 50, maxZoom: 6 });
    }
  };

  // Render markers using DOM elements so we can keep our beautiful CSS clay animations
  useEffect(() => {
    if (!mapRef.current) return;
    
    // Clear old markers
    markersRef.current.forEach(m => m.remove());
    markersRef.current = [];
    
    // Add user location marker
    if (userLoc) {
      const el = document.createElement('div');
      el.className = 'custom-user-pin';
      el.innerHTML = `<div style="
        width: 28px; height: 28px; background: var(--blue-muted); 
        border-radius: 50%; box-shadow: 0 0 15px var(--blue-muted);
        border: 4px solid var(--bg-card); animation: pulse 2s infinite ease-in-out;
        display: flex; align-items: center; justify-content: center;
      "><div style="width:8px;height:8px;background:white;border-radius:50%"></div></div>`;
      
      const popup = new maplibregl.Popup({ offset: 15, closeButton: false, className: 'clay-popup' })
        .setHTML(`<div style="text-align: center; font-weight: bold; padding: 4px;">You are here</div>`);
        
      const marker = new maplibregl.Marker({ element: el })
        .setLngLat(userLoc)
        .setPopup(popup)
        .addTo(mapRef.current);
        
      markersRef.current.push(marker);
    }
    
    // Add opportunity markers
    opportunities.forEach((opp, idx) => {
      let coords = [...FALLBACK_COORDS[idx % FALLBACK_COORDS.length]];
      let displayLocation = 'Online / TBD';
      
      if (opp.location) {
        if (opp.location.includes('|')) {
          const parts = opp.location.split('|');
          displayLocation = parts[0];
          if (parts.length >= 3) {
             coords = [parseFloat(parts[2]), parseFloat(parts[1])]; // Maplibre uses Lng, Lat
          }
        } else {
          displayLocation = opp.location;
        }
      }
      
      const isHighMatch = (opp.computed_match || opp.match_score) >= 80;
      const pinColor = isHighMatch ? 'var(--clay-accent)' : 'var(--peach)';
      
      const el = document.createElement('div');
      el.className = 'custom-clay-pin';
      el.innerHTML = `<div style="
        width: 24px; height: 24px; background: ${pinColor}; 
        border-radius: 50%; box-shadow: var(--shadow-sm);
        border: 3px solid white; animation: floatSlow 3s infinite ease-in-out; cursor: pointer;
      "></div>`;
      
      // We create a DOM popup to safely bind React Router click events without innerHTML onclick hacks
      const popupDiv = document.createElement('div');
      popupDiv.style.textAlign = 'center';
      popupDiv.style.padding = '4px';
      popupDiv.innerHTML = `
        <div style="font-size: 2rem; margin-bottom: 8px;">${opp.icon || '🤝'}</div>
        <strong style="display: block; font-size: var(--fs-sm); margin-bottom: 2px;">${opp.title}</strong>
        <div style="font-size: var(--fs-xs); color: var(--text-secondary); margin-bottom: 12px;">
          ${opp.organization} 
          <span class="verified-badge" style="width:12px; height:12px; font-size:8px; margin-left:4px; animation:none; vertical-align: middle;">✓</span>
          <div style="margin-top: 4px; opacity: 0.8;">📍 ${displayLocation}</div>
        </div>
        <button class="clay-btn clay-btn-sm map-view-btn" style="
          padding: 6px 12px; background: var(--blue-muted); color: white; border: none;
          border-radius: 12px; font-weight: bold; font-size: var(--fs-xs); cursor: pointer; width: 100%;
        ">View Details</button>
      `;
      
      // Bind click event to router navigate
      popupDiv.querySelector('.map-view-btn')?.addEventListener('click', () => {
         navigate(`/opportunity?id=${opp.id}`);
      });
      
      const popup = new maplibregl.Popup({ offset: 15, closeButton: false, className: 'clay-popup' })
        .setDOMContent(popupDiv);
        
      const marker = new maplibregl.Marker({ element: el })
        .setLngLat(coords)
        .setPopup(popup)
        .addTo(mapRef.current);
        
      markersRef.current.push(marker);
    });
    
    fitMapToBounds();
  }, [opportunities, userLoc, navigate]);

  return (
    <div className="impact-map-container" style={{ position: 'relative', zIndex: 1, height: '400px' }}>
      <div 
        ref={mapContainer} 
        style={{ width: '100%', height: '100%', borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--bg-tertiary)' }} 
      />
      
      {/* Floating Legend Card Overlay */}
      <div className="map-legend" style={{
        position: 'absolute', bottom: '20px', left: '20px', zIndex: 2,
        background: 'var(--bg-card)', padding: 'var(--space-md)', 
        borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-md)',
        border: '1px solid var(--bg-tertiary)', minWidth: '150px'
      }}>
        <h4 style={{fontSize:'var(--fs-sm)', marginBottom:'var(--space-sm)'}}>Map Legend</h4>
        <div style={{display:'flex', flexDirection:'column', gap:'10px'}}>
          <div style={{display:'flex', alignItems:'center', gap:'8px', fontSize:'var(--fs-xs)'}}>
            <div style={{width:'12px', height:'12px', borderRadius:'50%', background:'var(--blue-muted)'}}></div> You Are Here
          </div>
          <div style={{display:'flex', alignItems:'center', gap:'8px', fontSize:'var(--fs-xs)'}}>
            <div style={{width:'12px', height:'12px', borderRadius:'50%', background:'var(--clay-accent)'}}></div> Perfect Match
          </div>
          <div style={{display:'flex', alignItems:'center', gap:'8px', fontSize:'var(--fs-xs)'}}>
            <div style={{width:'12px', height:'12px', borderRadius:'50%', background:'var(--peach)'}}></div> Suggested Event
          </div>
        </div>
      </div>
    </div>
  );
}
