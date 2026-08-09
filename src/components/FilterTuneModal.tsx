import React, { useState } from 'react';
import { CategoryType } from '../types';

interface FilterTuneModalProps {
  isOpen: boolean;
  onClose: () => void;
  category: string;
  setCategory: (cat: 'All' | CategoryType) => void;
  quietOnly: boolean;
  setQuietOnly: (val: boolean) => void;
  fastWifi: boolean;
  setFastWifi: (val: boolean) => void;
  highOutlets: boolean;
  setHighOutlets: (val: boolean) => void;
  onApply: () => void;
  onReset: () => void;
}

export const FilterTuneModal: React.FC<FilterTuneModalProps> = ({
  isOpen,
  onClose,
  category,
  setCategory,
  quietOnly,
  setQuietOnly,
  fastWifi,
  setFastWifi,
  highOutlets,
  setHighOutlets,
  onApply,
  onReset,
}) => {
  if (!isOpen) return null;

  const categories: ('All' | CategoryType)[] = ['All', 'Cafe', 'Library', 'Coworking Space', 'Public Park'];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/40 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-fade-in">
      <div className="bg-[#fef7ff] text-[#2e1a28] rounded-[2.5rem] max-w-lg w-full shadow-2xl border border-[#f2e8f2] p-6 space-y-6">
        <div className="flex items-center justify-between border-b border-[#f2e8f2] pb-4">
          <h2 className="text-xl font-bold font-headline text-[#e040a0] flex items-center gap-2">
            <span className="material-symbols-outlined text-2xl">tune</span>
            Tune Focus Spot Filters
          </h2>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-[#f2e8f2] text-[#604868] flex items-center justify-center font-bold"
          >
            ✕
          </button>
        </div>

        {/* Category Filter */}
        <div className="space-y-2">
          <label className="text-sm font-bold text-[#2e1a28]">Category</label>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-full font-bold text-xs transition-all ${
                  category === cat
                    ? 'bg-[#e040a0] text-white candy-shadow-primary'
                    : 'bg-[#f2e8f2] text-[#604868] hover:bg-[#ffd6ee]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Amenity Switches */}
        <div className="space-y-3 bg-white rounded-2xl p-4 border border-[#f2e8f2]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#e040a0]">volume_off</span>
              <div>
                <p className="font-bold text-sm text-[#2e1a28]">Quiet Zone Only</p>
                <p className="text-xs text-[#604868]">Noise under 45 dB</p>
              </div>
            </div>
            <input
              type="checkbox"
              checked={quietOnly}
              onChange={(e) => setQuietOnly(e.target.checked)}
              className="w-5 h-5 accent-[#e040a0] rounded cursor-pointer"
            />
          </div>

          <hr className="border-[#f2e8f2]" />

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#0096cc]">wifi</span>
              <div>
                <p className="font-bold text-sm text-[#2e1a28]">Ultra Fast Wi-Fi</p>
                <p className="text-xs text-[#604868]">Speed over 100 Mbps</p>
              </div>
            </div>
            <input
              type="checkbox"
              checked={fastWifi}
              onChange={(e) => setFastWifi(e.target.checked)}
              className="w-5 h-5 accent-[#0096cc] rounded cursor-pointer"
            />
          </div>

          <hr className="border-[#f2e8f2]" />

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#7c52aa]">electrical_services</span>
              <div>
                <p className="font-bold text-sm text-[#2e1a28]">High Power Outlets</p>
                <p className="text-xs text-[#604868]">Plentiful sockets for laptops</p>
              </div>
            </div>
            <input
              type="checkbox"
              checked={highOutlets}
              onChange={(e) => setHighOutlets(e.target.checked)}
              className="w-5 h-5 accent-[#7c52aa] rounded cursor-pointer"
            />
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="flex items-center gap-3 pt-2">
          <button
            onClick={() => {
              onReset();
            }}
            className="px-5 py-3 rounded-full font-bold text-xs bg-[#f2e8f2] text-[#604868] hover:bg-[#dcc8e0]"
          >
            Reset All
          </button>
          <button
            onClick={() => {
              onApply();
              onClose();
            }}
            className="flex-1 py-3 rounded-full font-bold text-sm bg-[#e040a0] text-white candy-shadow-primary hover:opacity-90"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
};
