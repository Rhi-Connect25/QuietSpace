import React from 'react';
import { FocusSpot } from '../types';

interface SpotDetailModalProps {
  spot: FocusSpot | null;
  isOpen: boolean;
  onClose: () => void;
  onToggleSave: (spotId: string) => void;
  onOpenUpdateVibe: (spot: FocusSpot) => void;
  onCheckIn: (spot: FocusSpot) => void;
}

export const SpotDetailModal: React.FC<SpotDetailModalProps> = ({
  spot,
  isOpen,
  onClose,
  onToggleSave,
  onOpenUpdateVibe,
  onCheckIn,
}) => {
  if (!isOpen || !spot) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/45 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-fade-in">
      <div className="bg-[#fef7ff] text-[#2e1a28] rounded-[2.5rem] max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#f2e8f2] relative pb-8">
        {/* Cover Image Header */}
        <div className="relative h-64 sm:h-72 w-full">
          <img src={spot.imageUrl} alt={spot.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

          {/* Top Actions */}
          <div className="absolute top-4 inset-x-4 flex items-center justify-between">
            <button
              onClick={onClose}
              className="w-11 h-11 rounded-full bg-white/90 backdrop-blur-md text-[#2e1a28] flex items-center justify-center font-bold shadow-md hover:scale-105 transition-transform"
            >
              <span className="material-symbols-outlined">arrow_back</span>
            </button>
            <button
              onClick={() => onToggleSave(spot.id)}
              className={`w-11 h-11 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center font-bold shadow-md hover:scale-105 transition-transform ${
                spot.isSaved ? 'text-[#e040a0]' : 'text-[#604868]'
              }`}
            >
              <span
                className="material-symbols-outlined"
                style={{ fontVariationSettings: spot.isSaved ? "'FILL' 1" : "'FILL' 0" }}
              >
                bookmark
              </span>
            </button>
          </div>

          {/* Title on Image */}
          <div className="absolute bottom-4 left-6 right-6 text-white">
            <div className="flex items-center gap-2 mb-1">
              <span className="bg-[#e040a0] text-white px-3 py-0.5 rounded-full text-xs font-bold">
                {spot.category}
              </span>
              <span className="bg-white/30 backdrop-blur-md text-white px-2.5 py-0.5 rounded-full text-xs font-bold">
                {spot.distance} away
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-headline leading-tight">
              {spot.name}
            </h2>
            <p className="text-xs text-white/80 font-medium">{spot.address}</p>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6">
          {/* Rating & Location Bar */}
          <div className="flex items-center justify-between bg-white rounded-2xl p-4 shadow-sm border border-[#f2e8f2]">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#e040a0]" style={{ fontVariationSettings: "'FILL' 1" }}>
                star
              </span>
              <span className="font-bold text-lg text-[#2e1a28]">{spot.rating}</span>
              <span className="text-xs text-[#604868] font-semibold">({spot.reviewCount} community ratings)</span>
            </div>
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(spot.name + ' ' + spot.address)}`}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-bold text-[#0096cc] bg-[#c8eaff] px-3.5 py-1.5 rounded-full hover:bg-[#80d0f0] transition-colors flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-sm">directions</span>
              Directions
            </a>
          </div>

          {/* Live Vibe Stats Grid */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#f2e8f2] space-y-4">
            <h3 className="text-lg font-bold font-headline text-[#7c52aa] flex items-center gap-2">
              <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                sensors
              </span>
              Live Productivity Vibe
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {/* Noise */}
              <div className="bg-[#ffd6ee]/40 rounded-2xl p-3.5 text-center flex flex-col items-center">
                <span className="material-symbols-outlined text-[#e040a0] mb-1">volume_up</span>
                <span className="text-[10px] font-bold text-[#604868] uppercase">Noise Level</span>
                <span className="text-sm font-extrabold text-[#3d0028]">{spot.noiseDb} dB ({spot.noiseLevel})</span>
              </div>

              {/* Wi-Fi */}
              <div className="bg-[#c8eaff]/40 rounded-2xl p-3.5 text-center flex flex-col items-center">
                <span className="material-symbols-outlined text-[#0096cc] mb-1">wifi</span>
                <span className="text-[10px] font-bold text-[#604868] uppercase">Wi-Fi Speed</span>
                <span className="text-sm font-extrabold text-[#00334d]">{spot.wifiMbps} Mbps</span>
              </div>

              {/* Outlets */}
              <div className="bg-[#eedcff]/40 rounded-2xl p-3.5 text-center flex flex-col items-center">
                <span className="material-symbols-outlined text-[#7c52aa] mb-1">electrical_services</span>
                <span className="text-[10px] font-bold text-[#604868] uppercase">Outlets</span>
                <span className="text-sm font-extrabold text-[#2e2040]">{spot.outlets}</span>
              </div>

              {/* Seats */}
              <div className="bg-[#f2e8f2] rounded-2xl p-3.5 text-center flex flex-col items-center">
                <span className="material-symbols-outlined text-[#604868] mb-1">chair</span>
                <span className="text-[10px] font-bold text-[#604868] uppercase">Seats</span>
                <span className="text-sm font-extrabold text-[#2e1a28]">{spot.seatAvailability}</span>
              </div>
            </div>
          </div>

          {/* Quick Tip Quote */}
          {spot.recentQuickTip && (
            <div className="bg-[#ffd6ee]/30 rounded-3xl p-5 border border-[#f080c0]/30 flex items-start gap-3">
              <span className="material-symbols-outlined text-[#e040a0] text-2xl shrink-0 mt-0.5">
                format_quote
              </span>
              <div>
                <p className="text-xs font-bold text-[#e040a0] uppercase tracking-wider mb-0.5">
                  Latest Community Tip
                </p>
                <p className="text-sm font-medium text-[#2e1a28] italic">"{spot.recentQuickTip}"</p>
              </div>
            </div>
          )}

          {/* Tags */}
          <div>
            <h4 className="text-xs font-bold text-[#604868] uppercase mb-2">Amenities & Highlights</h4>
            <div className="flex flex-wrap gap-2">
              {spot.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-white text-[#2e1a28] font-bold text-xs px-3.5 py-1.5 rounded-full border border-[#f2e8f2] shadow-2xs"
                >
                  ✓ {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => onCheckIn(spot)}
              className="flex-1 bg-[#e040a0] text-white py-3.5 rounded-full font-bold text-base candy-shadow-primary bouncy-hover flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined">check_circle</span>
              Check-In Here
            </button>
            <button
              onClick={() => {
                onClose();
                onOpenUpdateVibe(spot);
              }}
              className="bg-[#eedcff] text-[#7c52aa] px-6 py-3.5 rounded-full font-bold text-base hover:bg-[#c8a8e8] transition-colors flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined">sensors</span>
              Update Vibe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
