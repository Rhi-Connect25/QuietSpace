import React, { useState } from 'react';
import { FocusSpot } from '../types';

interface MapViewProps {
  spots: FocusSpot[];
  onSelectSpot: (spot: FocusSpot) => void;
  onToggleSave: (spotId: string) => void;
  onOpenUpdateVibe: (spot: FocusSpot) => void;
  noiseFilter: string;
  setNoiseFilter: (val: string) => void;
  powerFilter: string;
  setPowerFilter: (val: string) => void;
}

export const MapView: React.FC<MapViewProps> = ({
  spots,
  onSelectSpot,
  onToggleSave,
  onOpenUpdateVibe,
  noiseFilter,
  setNoiseFilter,
  powerFilter,
  setPowerFilter,
}) => {
  const [selectedSpotId, setSelectedSpotId] = useState<string>(spots[0]?.id || 'spot-1');
  const selectedSpot = spots.find((s) => s.id === selectedSpotId) || spots[0];

  // Map Filter Options
  const noiseOptions = ['All Noise', 'Silent', 'Moderate'];
  const powerOptions = ['All Power', 'High Outlets', 'Standard'];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Cafe':
        return 'local_cafe';
      case 'Library':
        return 'menu_book';
      case 'Coworking Space':
        return 'groups';
      case 'Public Park':
        return 'park';
      default:
        return 'location_on';
    }
  };

  const getCategoryBg = (category: string) => {
    switch (category) {
      case 'Cafe':
        return 'bg-[#e040a0] text-white';
      case 'Library':
        return 'bg-[#7c52aa] text-white';
      case 'Coworking Space':
        return 'bg-[#0096cc] text-white';
      case 'Public Park':
        return 'bg-[#38a169] text-white';
      default:
        return 'bg-[#e040a0] text-white';
    }
  };

  return (
    <div className="relative w-full min-h-[calc(100vh-80px)] pb-32 flex flex-col overflow-hidden bg-[#e0f2fe]/40">
      {/* Map Filter Pills Header */}
      <div className="z-10 px-4 pt-20 pb-2 flex items-center gap-2 overflow-x-auto hide-scrollbar max-w-2xl mx-auto w-full">
        {/* Noise Filter Pill */}
        <div className="relative shrink-0">
          <select
            value={noiseFilter}
            onChange={(e) => setNoiseFilter(e.target.value)}
            className="appearance-none bg-white/90 backdrop-blur-md text-[#2e1a28] font-bold text-xs px-4 py-2 pr-8 rounded-full shadow-sm border border-[#f2e8f2] focus:outline-none focus:ring-2 focus:ring-[#e040a0] cursor-pointer"
          >
            {noiseOptions.map((opt) => (
              <option key={opt} value={opt}>
                Noise: {opt}
              </option>
            ))}
          </select>
          <span className="material-symbols-outlined absolute right-2.5 top-2 text-[#e040a0] text-sm pointer-events-none">
            expand_more
          </span>
        </div>

        {/* Power Filter Pill */}
        <div className="relative shrink-0">
          <select
            value={powerFilter}
            onChange={(e) => setPowerFilter(e.target.value)}
            className="appearance-none bg-white/90 backdrop-blur-md text-[#2e1a28] font-bold text-xs px-4 py-2 pr-8 rounded-full shadow-sm border border-[#f2e8f2] focus:outline-none focus:ring-2 focus:ring-[#e040a0] cursor-pointer"
          >
            {powerOptions.map((opt) => (
              <option key={opt} value={opt}>
                Power: {opt}
              </option>
            ))}
          </select>
          <span className="material-symbols-outlined absolute right-2.5 top-2 text-[#e040a0] text-sm pointer-events-none">
            expand_more
          </span>
        </div>

        {/* Fast Wi-Fi Badge */}
        <button
          onClick={() => alert('Filtering for 100+ Mbps Wi-Fi spots!')}
          className="shrink-0 bg-white/90 backdrop-blur-md text-[#0096cc] font-bold text-xs px-4 py-2 rounded-full shadow-sm border border-[#f2e8f2] hover:bg-[#c8eaff] transition-colors flex items-center gap-1"
        >
          <span className="material-symbols-outlined text-sm">wifi</span>
          Wi-Fi: 100+ Mbps
        </button>
      </div>

      {/* Styled Interactive Canvas / Vector Map of Kolkata & Barasat */}
      <div className="relative flex-1 w-full max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-inner my-2 border-2 border-white/80 min-h-[420px] bg-[#f8fafc]">
        {/* SVG Map Graphics - Hooghly River, E.M. Bypass, Jessore Road, Kolkata & Barasat */}
        <svg
          className="absolute inset-0 w-full h-full object-cover opacity-85"
          viewBox="0 0 800 600"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Main Landmass background */}
          <rect width="800" height="600" fill="#f8fafc" />
          
          {/* Hooghly River flowing vertically along the west */}
          <path
            d="M 120 0 C 180 150, 100 300, 160 450 C 190 520, 140 580, 120 600 L 0 600 L 0 0 Z"
            fill="#bae6fd"
            stroke="#38bdf8"
            strokeWidth="3"
          />

          {/* Howrah Bridge / Vidyasagar Setu Connections */}
          <path
            d="M 140 380 Q 200 375 240 380"
            stroke="#e040a0"
            strokeWidth="5"
            strokeDasharray="6 3"
            fill="none"
          />
          <path
            d="M 150 480 Q 210 475 250 480"
            stroke="#7c52aa"
            strokeWidth="4"
            strokeDasharray="6 3"
            fill="none"
          />

          {/* Major Express Highways / Arterials */}
          {/* Jessore Road to Barasat (North-East) */}
          <path d="M 380 320 L 720 120" stroke="#fed7aa" strokeWidth="16" fill="none" />
          <path d="M 380 320 L 720 120" stroke="#f97316" strokeWidth="4" fill="none" />

          {/* VIP Road / E.M. Bypass (Central to Salt Lake/New Town) */}
          <path d="M 360 460 L 580 240" stroke="#f1f5f9" strokeWidth="14" fill="none" />
          <path d="M 360 460 L 580 240" stroke="#0284c7" strokeWidth="4" fill="none" />

          {/* Central Park Street / College Street Arterial */}
          <path d="M 320 550 L 380 320" stroke="#f1f5f9" strokeWidth="12" fill="none" />
          <path d="M 320 550 L 380 320" stroke="#64748b" strokeWidth="3" fill="none" />

          {/* Neighborhood & Landmark Labels */}
          <text x="610" y="100" fill="#e040a0" fontSize="18" fontWeight="900" fontFamily="DM Sans">
            BARASAT
          </text>
          <text x="610" y="120" fill="#7c52aa" fontSize="11" fontWeight="bold" fontFamily="DM Sans">
            Champadali More / Court
          </text>

          <text x="440" y="190" fill="#64748b" fontSize="12" fontWeight="bold" fontFamily="DM Sans">
            DUM DUM PARK
          </text>

          <text x="500" y="270" fill="#0096cc" fontSize="13" fontWeight="bold" fontFamily="DM Sans">
            NEW TOWN
          </text>

          <text x="430" y="310" fill="#64748b" fontSize="13" fontWeight="bold" fontFamily="DM Sans">
            SALT LAKE SECTOR V
          </text>

          <text x="270" y="360" fill="#7c52aa" fontSize="13" fontWeight="bold" fontFamily="DM Sans">
            COLLEGE STREET
          </text>

          <text x="280" y="440" fill="#64748b" fontSize="13" fontWeight="bold" fontFamily="DM Sans">
            PARK STREET
          </text>

          <text x="220" y="520" fill="#64748b" fontSize="12" fontWeight="bold" fontFamily="DM Sans">
            ALIPORE
          </text>

          {/* Big Kolkata & Barasat Headline on Map */}
          <text
            x="490"
            y="520"
            textAnchor="middle"
            fill="#2e1a28"
            fontSize="32"
            fontWeight="900"
            fontFamily="DM Sans"
            letterSpacing="-0.5"
          >
            Kolkata & Barasat
          </text>
          <text
            x="490"
            y="545"
            textAnchor="middle"
            fill="#7c52aa"
            fontSize="12"
            fontWeight="bold"
            fontFamily="DM Sans"
          >
            Quiet Study & Focus Spot Map
          </text>
        </svg>

        {/* Map Pins */}
        {spots.map((spot) => {
          const isSelected = spot.id === selectedSpotId;
          const bgClass = getCategoryBg(spot.category);
          const icon = getCategoryIcon(spot.category);

          return (
            <button
              key={spot.id}
              onClick={() => {
                setSelectedSpotId(spot.id);
              }}
              style={{ left: `${spot.coordinates.x}%`, top: `${spot.coordinates.y}%` }}
              className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 z-20 group focus:outline-none ${
                isSelected ? 'scale-125 z-30' : 'hover:scale-110'
              }`}
            >
              {/* Pin Ripple / Ring when selected */}
              {isSelected && (
                <span className="absolute -inset-3 rounded-full bg-[#e040a0]/30 animate-ping pointer-events-none" />
              )}

              {/* Pin Bubble */}
              <div
                className={`flex items-center justify-center p-2.5 rounded-full shadow-lg border-2 border-white transition-all ${bgClass} ${
                  isSelected ? 'ring-4 ring-[#e040a0]/40 candy-shadow-primary' : ''
                }`}
              >
                <span className="material-symbols-outlined text-lg">{icon}</span>
              </div>

              {/* Spot Name Label Tag */}
              <div
                className={`absolute top-full left-1/2 transform -translate-x-1/2 mt-1 px-2.5 py-0.5 rounded-full bg-white/95 backdrop-blur-sm text-[#2e1a28] font-bold text-[10px] whitespace-nowrap shadow-md border border-[#f2e8f2] transition-all ${
                  isSelected ? 'scale-100 opacity-100 text-[#e040a0]' : 'scale-90 opacity-80 group-hover:opacity-100'
                }`}
              >
                {spot.name}
              </div>
            </button>
          );
        })}
      </div>

      {/* Bottom Sheet: Nearby Spots */}
      <div className="z-20 px-4 max-w-2xl mx-auto w-full mt-2">
        <div className="bg-[#fef7ff]/95 backdrop-blur-xl rounded-3xl p-5 shadow-[0_-8px_32px_rgba(224,64,160,0.12)] border border-[#f2e8f2]">
          <div className="w-12 h-1.5 bg-[#dcc8e0] rounded-full mx-auto mb-4" />

          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xl font-extrabold text-[#2e1a28] font-headline">Nearby Spots</h3>
            <span className="text-xs font-bold text-[#7c52aa] bg-[#eedcff] px-3 py-1 rounded-full">
              {spots.length} Available
            </span>
          </div>

          {/* Featured Selected Spot Card */}
          {selectedSpot && (
            <div className="bg-white rounded-2xl p-4 shadow-md border border-[#f2e8f2] flex flex-col sm:flex-row gap-4 bouncy-hover">
              {/* Image */}
              <div className="relative w-full sm:w-36 h-32 rounded-xl overflow-hidden shrink-0">
                <img
                  src={selectedSpot.imageUrl}
                  alt={selectedSpot.name}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => onToggleSave(selectedSpot.id)}
                  className="absolute top-2 right-2 p-1.5 rounded-full bg-white/90 backdrop-blur-sm text-[#e040a0] candy-shadow-primary hover:scale-110 transition-transform"
                >
                  <span
                    className="material-symbols-outlined text-sm"
                    style={{ fontVariationSettings: selectedSpot.isSaved ? "'FILL' 1" : "'FILL' 0" }}
                  >
                    bookmark
                  </span>
                </button>
              </div>

              {/* Info */}
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h4 className="text-lg font-bold text-[#2e1a28] line-clamp-1">
                      {selectedSpot.name}
                    </h4>
                    <span className="text-xs font-bold text-[#7c52aa] bg-[#eedcff] px-2.5 py-0.5 rounded-full shrink-0">
                      ★ {selectedSpot.rating}
                    </span>
                  </div>

                  <p className="text-xs font-semibold text-[#0096cc] flex items-center gap-1 mb-2">
                    <span className="material-symbols-outlined text-sm">
                      {getCategoryIcon(selectedSpot.category)}
                    </span>
                    {selectedSpot.category} • {selectedSpot.distance}
                  </p>

                  {/* Badges */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    <span className="bg-[#ffd6ee] text-[#3d0028] px-2.5 py-1 rounded-full text-[11px] font-bold">
                      {selectedSpot.noiseDb}dB {selectedSpot.noiseLevel.toUpperCase()}
                    </span>
                    <span className="bg-[#eedcff] text-[#2e2040] px-2.5 py-1 rounded-full text-[11px] font-bold">
                      OUTLETS {selectedSpot.outlets.toUpperCase()}
                    </span>
                    <span className="bg-[#c8eaff] text-[#00334d] px-2.5 py-1 rounded-full text-[11px] font-bold">
                      {selectedSpot.wifiMbps} Mbps
                    </span>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="flex items-center gap-2 pt-1 border-t border-[#f2e8f2]">
                  <button
                    onClick={() => onSelectSpot(selectedSpot)}
                    className="flex-1 bg-[#e040a0] text-white py-2 rounded-full font-bold text-xs candy-shadow-primary hover:opacity-90 transition-opacity text-center"
                  >
                    View Details
                  </button>
                  <button
                    onClick={() => onOpenUpdateVibe(selectedSpot)}
                    className="bg-[#f2e8f2] text-[#7c52aa] px-3 py-2 rounded-full font-bold text-xs hover:bg-[#eedcff] transition-colors flex items-center gap-1"
                  >
                    <span className="material-symbols-outlined text-sm">sensors</span>
                    Update Vibe
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
