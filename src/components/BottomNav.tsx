import React from 'react';

interface BottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenAddModal: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  setActiveTab,
  onOpenAddModal,
}) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 flex justify-around items-center px-4 py-2 bg-[#fef7ff] shadow-[0_-4px_24px_rgba(224,64,160,0.12)] rounded-t-[2rem] border-t border-[#f2e8f2]">
      {/* Map */}
      <button
        onClick={() => setActiveTab('map')}
        className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-full transition-all duration-200 active:scale-95 ${
          activeTab === 'map'
            ? 'bg-[#eedcff] text-[#7c52aa] scale-105 px-4 shadow-sm'
            : 'text-[#604868] hover:opacity-80'
        }`}
      >
        <span
          className="material-symbols-outlined text-[22px]"
          style={{ fontVariationSettings: activeTab === 'map' ? "'FILL' 1" : "'FILL' 0" }}
        >
          map
        </span>
        <span className={`text-[11px] mt-0.5 ${activeTab === 'map' ? 'font-bold' : 'font-medium'}`}>
          Map
        </span>
      </button>

      {/* List */}
      <button
        onClick={() => setActiveTab('list')}
        className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-full transition-all duration-200 active:scale-95 ${
          activeTab === 'list'
            ? 'bg-[#eedcff] text-[#7c52aa] scale-105 px-4 shadow-sm'
            : 'text-[#604868] hover:opacity-80'
        }`}
      >
        <span
          className="material-symbols-outlined text-[22px]"
          style={{ fontVariationSettings: activeTab === 'list' ? "'FILL' 1" : "'FILL' 0" }}
        >
          format_list_bulleted
        </span>
        <span className={`text-[11px] mt-0.5 ${activeTab === 'list' ? 'font-bold' : 'font-medium'}`}>
          List
        </span>
      </button>

      {/* Add Spot Floating Action Button */}
      <div className="relative -top-4">
        <button
          onClick={onOpenAddModal}
          className="flex items-center justify-center bg-[#e040a0] text-white rounded-full w-12 h-12 candy-shadow-primary hover:scale-110 active:scale-95 transition-transform duration-200 border-4 border-[#fef7ff]"
          title="Add a New Spot"
        >
          <span className="material-symbols-outlined text-2xl font-bold">add</span>
        </button>
      </div>

      {/* Saved */}
      <button
        onClick={() => setActiveTab('saved')}
        className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-full transition-all duration-200 active:scale-95 ${
          activeTab === 'saved'
            ? 'bg-[#eedcff] text-[#7c52aa] scale-105 px-4 shadow-sm'
            : 'text-[#604868] hover:opacity-80'
        }`}
      >
        <span
          className="material-symbols-outlined text-[22px]"
          style={{ fontVariationSettings: activeTab === 'saved' ? "'FILL' 1" : "'FILL' 0" }}
        >
          bookmark
        </span>
        <span className={`text-[11px] mt-0.5 ${activeTab === 'saved' ? 'font-bold' : 'font-medium'}`}>
          Saved
        </span>
      </button>

      {/* Profile */}
      <button
        onClick={() => setActiveTab('profile')}
        className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-full transition-all duration-200 active:scale-95 ${
          activeTab === 'profile'
            ? 'bg-[#eedcff] text-[#7c52aa] scale-105 px-4 shadow-sm'
            : 'text-[#604868] hover:opacity-80'
        }`}
      >
        <span
          className="material-symbols-outlined text-[22px]"
          style={{ fontVariationSettings: activeTab === 'profile' ? "'FILL' 1" : "'FILL' 0" }}
        >
          person
        </span>
        <span className={`text-[11px] mt-0.5 ${activeTab === 'profile' ? 'font-bold' : 'font-medium'}`}>
          Profile
        </span>
      </button>
    </nav>
  );
};
