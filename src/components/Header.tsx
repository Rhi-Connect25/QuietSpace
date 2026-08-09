import React from 'react';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onOpenTuneModal: () => void;
  onOpenAddModal: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  searchQuery,
  onSearchChange,
  onOpenTuneModal,
  onOpenAddModal,
  activeTab,
  setActiveTab,
}) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-4 py-3 max-w-5xl mx-auto shadow-md bg-[#fef7ff]/85 backdrop-blur-md rounded-b-[2rem] border-b border-[#f2e8f2]/60 transition-all duration-300 ease-in-out">
      {/* Search Button / Input */}
      <div className="relative flex items-center flex-1 max-w-md mr-2">
        <button
          onClick={onOpenTuneModal}
          className="w-11 h-11 flex items-center justify-center rounded-full bg-[#fbf2fb] text-[#e040a0] transition-all duration-300 ease-in-out active:scale-95 hover:bg-[#f2e8f2] focus:outline-none focus:ring-2 focus:ring-[#e040a0]"
          title="Search focus spots"
        >
          <span className="material-symbols-outlined font-bold text-[22px]">search</span>
        </button>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search Kolkata & Barasat spots..."
          className="w-full pl-3 pr-3 py-2 bg-transparent text-[#2e1a28] placeholder-[#604868]/70 font-headline font-bold text-base focus:outline-none border-none truncate"
        />
        {searchQuery && (
          <button
            onClick={() => onSearchChange('')}
            className="text-[#604868] hover:text-[#e040a0] p-1 text-sm rounded-full"
          >
            ✕
          </button>
        )}
      </div>

      {/* Desktop Navigation Links */}
      <nav className="hidden md:flex items-center gap-1 mx-2">
        <button
          onClick={() => setActiveTab('map')}
          className={`px-4 py-2 rounded-full font-medium transition-colors flex items-center gap-1.5 text-sm ${
            activeTab === 'map'
              ? 'bg-[#eedcff] text-[#7c52aa] font-bold shadow-sm'
              : 'text-[#604868] hover:bg-[#f2e8f2]'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">map</span>
          Map
        </button>
        <button
          onClick={() => setActiveTab('list')}
          className={`px-4 py-2 rounded-full font-medium transition-colors flex items-center gap-1.5 text-sm ${
            activeTab === 'list'
              ? 'bg-[#eedcff] text-[#7c52aa] font-bold shadow-sm'
              : 'text-[#604868] hover:bg-[#f2e8f2]'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">format_list_bulleted</span>
          List
        </button>
        <button
          onClick={() => setActiveTab('saved')}
          className={`px-4 py-2 rounded-full font-medium transition-colors flex items-center gap-1.5 text-sm ${
            activeTab === 'saved'
              ? 'bg-[#eedcff] text-[#7c52aa] font-bold shadow-sm'
              : 'text-[#604868] hover:bg-[#f2e8f2]'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">bookmark</span>
          Saved
        </button>
        <button
          onClick={() => setActiveTab('profile')}
          className={`px-4 py-2 rounded-full font-medium transition-colors flex items-center gap-1.5 text-sm ${
            activeTab === 'profile'
              ? 'bg-[#eedcff] text-[#7c52aa] font-bold shadow-sm'
              : 'text-[#604868] hover:bg-[#f2e8f2]'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">person</span>
          Profile
        </button>
      </nav>

      {/* Action Buttons: Tune Filter & Add Spot */}
      <div className="flex items-center gap-2">
        <button
          onClick={onOpenAddModal}
          className="hidden sm:flex items-center gap-1 px-3 py-2 rounded-full bg-[#ffd6ee] text-[#e040a0] hover:bg-[#f080c0] hover:text-white font-bold text-xs bouncy-hover candy-shadow-primary transition-all"
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
          Add Spot
        </button>
        <button
          onClick={onOpenTuneModal}
          className="w-11 h-11 flex items-center justify-center rounded-full bg-[#fbf2fb] text-[#e040a0] transition-all duration-300 ease-in-out active:scale-95 hover:bg-[#f2e8f2] focus:outline-none focus:ring-2 focus:ring-[#e040a0]"
          title="Tune filters"
        >
          <span className="material-symbols-outlined font-bold text-[22px]">tune</span>
        </button>
      </div>
    </header>
  );
};
