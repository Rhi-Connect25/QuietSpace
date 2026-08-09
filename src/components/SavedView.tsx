import React from 'react';
import { FocusSpot } from '../types';

interface SavedViewProps {
  savedSpots: FocusSpot[];
  onSelectSpot: (spot: FocusSpot) => void;
  onToggleSave: (spotId: string) => void;
  onOpenUpdateVibe: (spot: FocusSpot) => void;
}

export const SavedView: React.FC<SavedViewProps> = ({
  savedSpots,
  onSelectSpot,
  onToggleSave,
  onOpenUpdateVibe,
}) => {
  return (
    <main className="pt-24 pb-32 max-w-5xl mx-auto px-4 md:px-6">
      {/* Saved Header */}
      <div className="mb-8 mt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-extrabold font-display text-[#e040a0] tracking-tight">
            Saved Spots
          </h2>
          <p className="text-[#604868] mt-1 text-sm font-medium">
            Your curated list of joyful focus zones.
          </p>
        </div>
        <div className="bg-[#ffd6ee] text-[#3d0028] px-4 py-1.5 rounded-full text-sm font-bold candy-shadow-primary shrink-0 self-start sm:self-auto">
          {savedSpots.length} {savedSpots.length === 1 ? 'Venue' : 'Venues'}
        </div>
      </div>

      {/* Bento Grid for Saved Spots */}
      {savedSpots.length === 0 ? (
        <div className="bg-white rounded-3xl p-10 text-center shadow-sm border border-[#f2e8f2] my-8">
          <div className="w-20 h-20 bg-[#ffd6ee] text-[#e040a0] rounded-full flex items-center justify-center mx-auto mb-4 candy-shadow-primary">
            <span className="material-symbols-outlined text-4xl">bookmark_border</span>
          </div>
          <h3 className="text-2xl font-bold text-[#2e1a28] mb-2">No Saved Spots Yet</h3>
          <p className="text-sm text-[#604868] max-w-md mx-auto mb-6">
            Explore nearby focus spots on the map or list, and bookmark your favorite quiet cafes and libraries here!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedSpots.map((spot) => (
            <article
              key={spot.id}
              className="bg-white rounded-3xl p-4 flex flex-col gap-4 bouncy-hover cursor-pointer border-2 border-transparent hover:border-[#ffd6ee] shadow-sm hover:shadow-md transition-all"
            >
              {/* Image & Bookmark Header */}
              <div
                onClick={() => onSelectSpot(spot)}
                className="relative h-44 w-full rounded-2xl overflow-hidden group"
              >
                <img
                  src={spot.imageUrl}
                  alt={spot.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleSave(spot.id);
                  }}
                  className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full p-2 candy-shadow-primary text-[#e040a0] hover:scale-110 transition-transform"
                  title="Remove from saved"
                >
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
                    bookmark
                  </span>
                </button>
              </div>

              {/* Card Details */}
              <div className="flex-1 flex flex-col justify-between" onClick={() => onSelectSpot(spot)}>
                <div>
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-xl font-bold text-[#2e1a28] line-clamp-1 hover:text-[#e040a0] transition-colors">
                      {spot.name}
                    </h3>
                    <div className="flex items-center gap-1 bg-[#eedcff] text-[#2e2040] px-2.5 py-0.5 rounded-full text-xs font-bold shrink-0">
                      <span className="material-symbols-outlined text-[14px] text-[#7c52aa]" style={{ fontVariationSettings: "'FILL' 1" }}>
                        star
                      </span>
                      {spot.rating}
                    </div>
                  </div>

                  <p className="text-[#0096cc] text-sm font-medium flex items-center gap-1 mb-3">
                    <span className="material-symbols-outlined text-[16px]">
                      {spot.category === 'Cafe'
                        ? 'local_cafe'
                        : spot.category === 'Library'
                        ? 'menu_book'
                        : spot.category === 'Coworking Space'
                        ? 'groups'
                        : 'park'}
                    </span>
                    {spot.category}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {spot.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="bg-[#fbf2fb] text-[#604868] px-3 py-1 rounded-full text-xs font-medium border border-[#e0d6e0]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Quick Action */}
                <div className="pt-2 flex items-center justify-between border-t border-[#f2e8f2]">
                  <span className="text-xs font-bold text-[#e040a0]">
                    {spot.noiseDb} dB • {spot.wifiMbps} Mbps
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenUpdateVibe(spot);
                    }}
                    className="text-xs font-bold text-[#7c52aa] bg-[#eedcff] px-3 py-1 rounded-full hover:bg-[#c8a8e8] transition-colors flex items-center gap-1"
                  >
                    <span className="material-symbols-outlined text-xs">sensors</span>
                    Update Vibe
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
};
