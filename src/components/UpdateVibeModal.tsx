import React, { useState } from 'react';
import { FocusSpot, NoiseLevelType, SeatAvailabilityType } from '../types';

interface UpdateVibeModalProps {
  spot: FocusSpot | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdateVibe: (
    spotId: string,
    noiseDb: number,
    noiseLevel: NoiseLevelType,
    seatAvailability: SeatAvailabilityType,
    quickTip?: string
  ) => void;
  onShowToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
}

export const UpdateVibeModal: React.FC<UpdateVibeModalProps> = ({
  spot,
  isOpen,
  onClose,
  onUpdateVibe,
  onShowToast,
}) => {
  if (!isOpen || !spot) return null;

  const [noiseSliderValue, setNoiseSliderValue] = useState(
    spot.noiseLevel === 'Silent' ? 20 : spot.noiseLevel === 'Moderate' ? 50 : 85
  );
  const [seatSliderValue, setSeatSliderValue] = useState(
    spot.seatAvailability === 'Empty' ? 15 : spot.seatAvailability === 'Half Full' ? 50 : 85
  );
  const [quickTip, setQuickTip] = useState('');

  // Compute Noise Status text and color
  const getNoiseStatus = (val: number): { label: NoiseLevelType; db: number; bgClass: string; textClass: string } => {
    if (val < 35) {
      return {
        label: 'Silent',
        db: Math.round(25 + val * 0.3),
        bgClass: 'bg-[#c8eaff]',
        textClass: 'text-[#00334d]',
      };
    } else if (val < 70) {
      return {
        label: 'Moderate',
        db: Math.round(35 + val * 0.25),
        bgClass: 'bg-[#ffd6ee]',
        textClass: 'text-[#3d0028]',
      };
    } else {
      return {
        label: 'Loud',
        db: Math.round(50 + val * 0.3),
        bgClass: 'bg-[#ffe8e8]',
        textClass: 'text-[#e53e3e]',
      };
    }
  };

  // Compute Seat Status text
  const getSeatStatus = (val: number): { label: SeatAvailabilityType; bgClass: string; textClass: string } => {
    if (val < 35) {
      return { label: 'Empty', bgClass: 'bg-[#c8eaff]', textClass: 'text-[#00334d]' };
    } else if (val < 70) {
      return { label: 'Half Full', bgClass: 'bg-[#eedcff]', textClass: 'text-[#2e2040]' };
    } else {
      return { label: 'Full', bgClass: 'bg-[#ffd6ee]', textClass: 'text-[#3d0028]' };
    }
  };

  const currentNoise = getNoiseStatus(noiseSliderValue);
  const currentSeat = getSeatStatus(seatSliderValue);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateVibe(
      spot.id,
      currentNoise.db,
      currentNoise.label,
      currentSeat.label,
      quickTip.trim() || undefined
    );
    onShowToast(`Updated real-time vibe for ${spot.name}!`, 'success');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/40 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-fade-in">
      <div className="bg-[#fef7ff] text-[#2e1a28] rounded-[2.5rem] max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#f2e8f2] relative pb-8">
        {/* Sticky Header */}
        <header className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[#fef7ff]/90 backdrop-blur-md border-b border-[#f2e8f2]">
          <button
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-[#f2e8f2] text-[#604868] hover:bg-[#eedcff] hover:text-[#7c52aa] font-bold"
          >
            ✕
          </button>
          <h2 className="text-lg font-bold font-headline text-[#7c52aa]">Real-Time Vibe Check</h2>
          <div className="w-10 h-10" />
        </header>

        <div className="px-6 pt-6 space-y-6">
          {/* Header Section */}
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#eedcff] text-[#7c52aa] mb-3 candy-shadow-secondary bouncy-hover">
              <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                location_on
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2e1a28] font-display tracking-tight">
              Update Real-Time Vibe
            </h2>
            <p className="text-base text-[#604868] font-bold mt-1">{spot.name}</p>
          </div>

          {/* Form Container */}
          <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-[#f2e8f2] space-y-8">
            {/* Noise Level Slider */}
            <div className="space-y-3">
              <div className="flex justify-between items-center mb-1">
                <label className="text-base font-bold text-[#2e1a28] flex items-center gap-2" htmlFor="noise-slider">
                  <span className="material-symbols-outlined text-[#e040a0]">volume_up</span>
                  Current Noise Level
                </label>
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${currentNoise.bgClass} ${currentNoise.textClass}`}>
                  {currentNoise.label} ({currentNoise.db} dB)
                </span>
              </div>
              <div className="relative pt-2">
                <input
                  id="noise-slider"
                  type="range"
                  min="0"
                  max="100"
                  value={noiseSliderValue}
                  onChange={(e) => setNoiseSliderValue(Number(e.target.value))}
                  className="w-full cursor-pointer"
                />
                <div className="flex justify-between text-xs text-[#604868] mt-2 font-bold px-1">
                  <span>Silent</span>
                  <span>Loud</span>
                </div>
              </div>
            </div>

            <hr className="border-[#f2e8f2]" />

            {/* Seat Availability Slider */}
            <div className="space-y-3">
              <div className="flex justify-between items-center mb-1">
                <label className="text-base font-bold text-[#2e1a28] flex items-center gap-2" htmlFor="seat-slider">
                  <span className="material-symbols-outlined text-[#7c52aa]">chair</span>
                  Seat Availability
                </label>
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${currentSeat.bgClass} ${currentSeat.textClass}`}>
                  {currentSeat.label}
                </span>
              </div>
              <div className="relative pt-2">
                <input
                  id="seat-slider"
                  type="range"
                  min="0"
                  max="100"
                  value={seatSliderValue}
                  onChange={(e) => setSeatSliderValue(Number(e.target.value))}
                  className="w-full secondary-slider cursor-pointer"
                />
                <div className="flex justify-between text-xs text-[#604868] mt-2 font-bold px-1">
                  <span>Empty</span>
                  <span>Full</span>
                </div>
              </div>
            </div>

            <hr className="border-[#f2e8f2]" />

            {/* Quick Tip Text Area */}
            <div className="space-y-2">
              <label className="text-base font-bold text-[#2e1a28] flex items-center gap-2" htmlFor="quick-tip">
                <span className="material-symbols-outlined text-[#0096cc]">lightbulb</span>
                Quick Tip
              </label>
              <textarea
                id="quick-tip"
                rows={3}
                value={quickTip}
                onChange={(e) => setQuickTip(e.target.value)}
                placeholder="e.g., 'AC is strong near the windows'"
                className="w-full bg-[#fbf2fb] border border-[#f2e8f2] rounded-2xl px-4 py-3 text-[#2e1a28] placeholder-[#604868]/60 focus:ring-2 focus:ring-[#e040a0] focus:outline-none text-sm font-medium resize-none"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full bg-[#e040a0] text-white font-bold text-lg py-4 rounded-full candy-shadow-primary bouncy-hover flex items-center justify-center gap-2 hover:opacity-95 transition-opacity"
              >
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                  send
                </span>
                Submit Update
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
