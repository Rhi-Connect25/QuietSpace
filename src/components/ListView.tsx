import React from 'react';
import { FocusSpot } from '../types';

interface ListViewProps {
  spots: FocusSpot[];
  onSelectSpot: (spot: FocusSpot) => void;
  onToggleSave: (spotId: string) => void;
  onOpenUpdateVibe: (spot: FocusSpot) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  quietOnlyFilter: boolean;
  setQuietOnlyFilter: (val: boolean) => void;
  fastWifiFilter: boolean;
  setFastWifiFilter: (val: boolean) => void;
}

export const ListView: React.FC<ListViewProps> = ({
  spots,
  onSelectSpot,
  onToggleSave,
  onOpenUpdateVibe,
  selectedCategory,
  setSelectedCategory,
  quietOnlyFilter,
  setQuietOnlyFilter,
  fastWifiFilter,
  setFastWifiFilter,
}) => {
  const categories = ['All Spots', 'Quiet Only', 'Fast Wi-Fi', 'Cafe', 'Library', 'Coworking Space', 'Public Park'];

  const handleFilterClick = (cat: string) => {
    if (cat === 'All Spots') {
      setSelectedCategory('All');
      setQuietOnlyFilter(false);
      setFastWifiFilter(false);
    } else if (cat === 'Quiet Only') {
      setQuietOnlyFilter(!quietOnlyFilter);
    } else if (cat === 'Fast Wi-Fi') {
      setFastWifiFilter(!fastWifiFilter);
    } else {
      setSelectedCategory(selectedCategory === cat ? 'All' : cat);
    }
  };

  return (
    <div className="pt-24 pb-32 px-4 max-w-2xl mx-auto space-y-6">
      {/* Filter Pills Horizontal Scroll */}
      <div className="flex items-center space-x-3 overflow-x-auto pb-2 scrollbar-hide snap-x">
        {categories.map((cat) => {
          let isActive = false;
          if (cat === 'All Spots') isActive = selectedCategory === 'All' && !quietOnlyFilter && !fastWifiFilter;
          else if (cat === 'Quiet Only') isActive = quietOnlyFilter;
          else if (cat === 'Fast Wi-Fi') isActive = fastWifiFilter;
          else isActive = selectedCategory === cat;

          return (
            <button
              key={cat}
              onClick={() => handleFilterClick(cat)}
              className={`snap-start shrink-0 px-6 py-2 rounded-full font-bold text-sm transition-all duration-300 bouncy-hover focus:outline-none ${
                isActive
                  ? 'bg-[#e040a0] text-white shadow-[0_4px_16px_rgba(224,64,160,0.3)] scale-105'
                  : 'bg-[#f2e8f2] text-[#604868] hover:bg-[#ffd6ee] hover:text-[#3d0028]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Spots List */}
      {spots.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-3xl p-8 shadow-sm border border-[#f2e8f2]">
          <span className="material-symbols-outlined text-5xl text-[#e040a0] mb-3">search_off</span>
          <h3 className="text-xl font-bold text-[#2e1a28]">No focus spots match your criteria</h3>
          <p className="text-sm text-[#604868] mt-1 mb-4">Try relaxing your search or filter options!</p>
          <button
            onClick={() => {
              setSelectedCategory('All');
              setQuietOnlyFilter(false);
              setFastWifiFilter(false);
            }}
            className="bg-[#e040a0] text-white px-6 py-2.5 rounded-full font-bold text-sm candy-shadow-primary"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {spots.map((spot) => (
            <article
              key={spot.id}
              className="bg-white rounded-3xl overflow-hidden candy-shadow candy-shadow-hover bouncy-hover border border-[#f2e8f2] transition-all"
            >
              {/* Image & Distance Badge Header */}
              <div
                onClick={() => onSelectSpot(spot)}
                className="h-52 w-full relative overflow-hidden cursor-pointer group"
              >
                <img
                  src={spot.imageUrl}
                  alt={spot.name}
                  className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
                />

                {/* Distance Badge */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md rounded-full px-3.5 py-1 flex items-center space-x-1 text-xs font-bold text-[#e040a0] shadow-sm">
                  <span className="material-symbols-outlined text-[16px]">location_on</span>
                  <span>{spot.distance}</span>
                </div>

                {/* Category Badge */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md rounded-full px-3.5 py-1 flex items-center space-x-1 text-xs font-bold text-[#7c52aa] shadow-sm">
                  <span className="material-symbols-outlined text-[16px]">
                    {spot.category === 'Cafe'
                      ? 'local_cafe'
                      : spot.category === 'Library'
                      ? 'menu_book'
                      : spot.category === 'Coworking Space'
                      ? 'groups'
                      : 'park'}
                  </span>
                  <span>{spot.category}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <div onClick={() => onSelectSpot(spot)} className="cursor-pointer flex-1 mr-2">
                    <h2 className="text-2xl font-headline font-bold text-[#2e1a28] leading-tight hover:text-[#e040a0] transition-colors">
                      {spot.name}
                    </h2>
                    <p className="text-xs text-[#604868] mt-0.5">{spot.address}</p>
                  </div>

                  {/* Bookmark Toggle Button */}
                  <button
                    onClick={() => onToggleSave(spot.id)}
                    className={`flex items-center justify-center w-11 h-11 rounded-full transition-all duration-300 bouncy-hover ${
                      spot.isSaved
                        ? 'bg-[#eedcff] text-[#7c52aa] candy-shadow-secondary scale-105'
                        : 'bg-[#f2e8f2] text-[#604868] hover:bg-[#eedcff] hover:text-[#7c52aa]'
                    }`}
                    title={spot.isSaved ? 'Saved in favorites' : 'Save spot'}
                  >
                    <span
                      className="material-symbols-outlined text-[22px]"
                      style={{ fontVariationSettings: spot.isSaved ? "'FILL' 1" : "'FILL' 0" }}
                    >
                      bookmark
                    </span>
                  </button>
                </div>

                {/* Bento-style Badges */}
                <div className="grid grid-cols-3 gap-3 mt-4">
                  {/* Noise Badge */}
                  <div className="bg-[#ffd6ee]/60 rounded-2xl p-3 flex flex-col items-center justify-center text-center">
                    <span className="material-symbols-outlined text-[#e040a0] text-xl mb-1">
                      {spot.noiseDb < 35 ? 'volume_off' : spot.noiseDb < 50 ? 'volume_mute' : 'volume_up'}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#604868]">
                      Noise
                    </span>
                    <span className="text-xs font-bold text-[#3d0028] mt-0.5">{spot.noiseDb} dB</span>
                  </div>

                  {/* Wi-Fi Badge */}
                  <div className="bg-[#c8eaff]/60 rounded-2xl p-3 flex flex-col items-center justify-center text-center">
                    <span className="material-symbols-outlined text-[#0096cc] text-xl mb-1">wifi</span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#604868]">
                      Wi-Fi
                    </span>
                    <span className="text-xs font-bold text-[#00334d] mt-0.5">{spot.wifiMbps} Mbps</span>
                  </div>

                  {/* Outlets Badge */}
                  <div className="bg-[#eedcff]/60 rounded-2xl p-3 flex flex-col items-center justify-center text-center">
                    <span className="material-symbols-outlined text-[#7c52aa] text-xl mb-1">
                      electrical_services
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#604868]">
                      Outlets
                    </span>
                    <span className="text-xs font-bold text-[#2e2040] mt-0.5">{spot.outlets}</span>
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="mt-4 pt-3 flex items-center justify-between border-t border-[#f2e8f2]">
                  <span className="text-xs text-[#604868] font-medium flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm text-[#e040a0]">schedule</span>
                    Updated {spot.lastUpdated || 'recently'}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onOpenUpdateVibe(spot)}
                      className="bg-[#f2e8f2] text-[#7c52aa] px-3.5 py-1.5 rounded-full font-bold text-xs hover:bg-[#eedcff] transition-colors flex items-center gap-1"
                    >
                      <span className="material-symbols-outlined text-sm">sensors</span>
                      Update Vibe
                    </button>
                    <button
                      onClick={() => onSelectSpot(spot)}
                      className="bg-[#e040a0] text-white px-4 py-1.5 rounded-full font-bold text-xs candy-shadow-primary hover:opacity-90 transition-opacity"
                    >
                      Details
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
