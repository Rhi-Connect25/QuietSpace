import React, { useState, useEffect, useMemo } from 'react';
import { FocusSpot, UserProfile, NoiseLevelType, SeatAvailabilityType, CategoryType } from './types';
import { INITIAL_SPOTS, INITIAL_PROFILE } from './data/initialSpots';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { MapView } from './components/MapView';
import { ListView } from './components/ListView';
import { SavedView } from './components/SavedView';
import { ProfileView } from './components/ProfileView';
import { AddSpotModal } from './components/AddSpotModal';
import { UpdateVibeModal } from './components/UpdateVibeModal';
import { SpotDetailModal } from './components/SpotDetailModal';
import { FilterTuneModal } from './components/FilterTuneModal';
import { Toast } from './components/Toast';

export default function App() {
  // Persistence Keys
  const SPOTS_KEY = 'quietspace_spots_kolkata_v1';
  const PROFILE_KEY = 'quietspace_profile_kolkata_v1';

  // State initialization
  const [spots, setSpots] = useState<FocusSpot[]>(() => {
    try {
      const saved = localStorage.getItem(SPOTS_KEY);
      return saved ? JSON.parse(saved) : INITIAL_SPOTS;
    } catch {
      return INITIAL_SPOTS;
    }
  });

  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem(PROFILE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_PROFILE;
    } catch {
      return INITIAL_PROFILE;
    }
  });

  // Navigation state
  const [activeTab, setActiveTab] = useState<string>('map');

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [quietOnlyFilter, setQuietOnlyFilter] = useState<boolean>(false);
  const [fastWifiFilter, setFastWifiFilter] = useState<boolean>(false);
  const [highOutletsFilter, setHighOutletsFilter] = useState<boolean>(false);
  const [noiseFilter, setNoiseFilter] = useState<string>('All Noise');
  const [powerFilter, setPowerFilter] = useState<string>('All Power');

  // Modals state
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);
  const [isUpdateVibeOpen, setIsUpdateVibeOpen] = useState<boolean>(false);
  const [vibeSpotTarget, setVibeSpotTarget] = useState<FocusSpot | null>(null);

  const [isDetailOpen, setIsDetailOpen] = useState<boolean>(false);
  const [detailSpotTarget, setDetailSpotTarget] = useState<FocusSpot | null>(null);

  const [isTuneModalOpen, setIsTuneModalOpen] = useState<boolean>(false);

  // Toast notification state
  const [toast, setToast] = useState<{ message: string; type?: 'success' | 'info' | 'error' } | null>(null);

  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToast({ message, type });
  };

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(SPOTS_KEY, JSON.stringify(spots));
    } catch (err) {
      console.error('Failed to save spots:', err);
    }
  }, [spots]);

  useEffect(() => {
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(userProfile));
    } catch (err) {
      console.error('Failed to save profile:', err);
    }
  }, [userProfile]);

  // Filtered Spots Logic
  const filteredSpots = useMemo(() => {
    return spots.filter((spot) => {
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = spot.name.toLowerCase().includes(q);
        const matchesCategory = spot.category.toLowerCase().includes(q);
        const matchesAddress = spot.address.toLowerCase().includes(q);
        const matchesNeighborhood = spot.neighborhood.toLowerCase().includes(q);
        const matchesTags = spot.tags.some((t) => t.toLowerCase().includes(q));
        if (!matchesName && !matchesCategory && !matchesAddress && !matchesNeighborhood && !matchesTags) {
          return false;
        }
      }

      // Category
      if (selectedCategory !== 'All' && spot.category !== selectedCategory) {
        return false;
      }

      // Quiet Only Filter
      if (quietOnlyFilter && spot.noiseDb >= 45) {
        return false;
      }

      // Fast Wi-Fi Filter
      if (fastWifiFilter && spot.wifiMbps < 100) {
        return false;
      }

      // High Outlets Filter
      if (highOutletsFilter && spot.outlets !== 'Many') {
        return false;
      }

      // Map Noise Dropdown Filter
      if (noiseFilter === 'Silent' && spot.noiseLevel !== 'Silent') {
        return false;
      }
      if (noiseFilter === 'Moderate' && spot.noiseLevel !== 'Moderate') {
        return false;
      }

      // Map Power Dropdown Filter
      if (powerFilter === 'High Outlets' && spot.outlets !== 'Many') {
        return false;
      }

      return true;
    });
  }, [spots, searchQuery, selectedCategory, quietOnlyFilter, fastWifiFilter, highOutletsFilter, noiseFilter, powerFilter]);

  // Saved spots list
  const savedSpots = useMemo(() => {
    return spots.filter((s) => s.isSaved);
  }, [spots]);

  // Handlers
  const handleToggleSave = (spotId: string) => {
    setSpots((prev) =>
      prev.map((s) => {
        if (s.id === spotId) {
          const nextSaved = !s.isSaved;
          showToast(
            nextSaved ? `Saved ${s.name} to your focus list!` : `Removed ${s.name} from saved spots.`,
            nextSaved ? 'success' : 'info'
          );
          return { ...s, isSaved: nextSaved };
        }
        return s;
      })
    );
  };

  const handleOpenUpdateVibe = (spot: FocusSpot) => {
    setVibeSpotTarget(spot);
    setIsUpdateVibeOpen(true);
  };

  const handleUpdateVibeSubmit = (
    spotId: string,
    noiseDb: number,
    noiseLevel: NoiseLevelType,
    seatAvailability: SeatAvailabilityType,
    quickTip?: string
  ) => {
    setSpots((prev) =>
      prev.map((s) => {
        if (s.id === spotId) {
          return {
            ...s,
            noiseDb,
            noiseLevel,
            seatAvailability,
            recentQuickTip: quickTip || s.recentQuickTip,
            lastUpdated: 'Just now',
          };
        }
        return s;
      })
    );

    // Increment user contributions count
    setUserProfile((prev) => ({
      ...prev,
      contributions: prev.contributions + 1,
    }));
  };

  const handleAddSpot = (newSpotData: Omit<FocusSpot, 'id' | 'rating' | 'reviewCount' | 'isSaved'>) => {
    const newSpot: FocusSpot = {
      ...newSpotData,
      id: `spot-${Date.now()}`,
      rating: 4.9,
      reviewCount: 1,
      isSaved: true,
    };

    setSpots((prev) => [newSpot, ...prev]);

    // Increment contributions
    setUserProfile((prev) => ({
      ...prev,
      contributions: prev.contributions + 1,
    }));

    showToast(`Added ${newSpot.name} to QuietSpace community!`, 'success');
  };

  const handleSelectSpotDetail = (spot: FocusSpot) => {
    setDetailSpotTarget(spot);
    setIsDetailOpen(true);
  };

  const handleCheckIn = (spot: FocusSpot) => {
    setUserProfile((prev) => ({
      ...prev,
      checkIns: prev.checkIns + 1,
      activityHistory: [
        {
          id: `act-${Date.now()}`,
          spotId: spot.id,
          spotName: spot.name,
          timeAgo: 'Just now',
          tag: 'Checked In',
          imageUrl: spot.imageUrl,
          type: 'check-in',
        },
        ...prev.activityHistory,
      ],
    }));

    showToast(`Checked in at ${spot.name}! +1 Check-in recorded.`, 'success');
  };

  const handleSelectSpotById = (spotId: string) => {
    const found = spots.find((s) => s.id === spotId);
    if (found) {
      handleSelectSpotDetail(found);
    }
  };

  return (
    <div className="min-h-screen bg-[#fef7ff] text-[#2e1a28] font-sans relative selection:bg-[#ffd6ee] selection:text-[#3d0028]">
      {/* Toast Notification */}
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      {/* Top Header */}
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenTuneModal={() => setIsTuneModalOpen(true)}
        onOpenAddModal={() => setIsAddModalOpen(true)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main View Router */}
      <main className="w-full transition-all duration-300">
        {activeTab === 'map' && (
          <MapView
            spots={filteredSpots}
            onSelectSpot={handleSelectSpotDetail}
            onToggleSave={handleToggleSave}
            onOpenUpdateVibe={handleOpenUpdateVibe}
            noiseFilter={noiseFilter}
            setNoiseFilter={setNoiseFilter}
            powerFilter={powerFilter}
            setPowerFilter={setPowerFilter}
          />
        )}

        {activeTab === 'list' && (
          <ListView
            spots={filteredSpots}
            onSelectSpot={handleSelectSpotDetail}
            onToggleSave={handleToggleSave}
            onOpenUpdateVibe={handleOpenUpdateVibe}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            quietOnlyFilter={quietOnlyFilter}
            setQuietOnlyFilter={setQuietOnlyFilter}
            fastWifiFilter={fastWifiFilter}
            setFastWifiFilter={setFastWifiFilter}
          />
        )}

        {activeTab === 'saved' && (
          <SavedView
            savedSpots={savedSpots}
            onSelectSpot={handleSelectSpotDetail}
            onToggleSave={handleToggleSave}
            onOpenUpdateVibe={handleOpenUpdateVibe}
          />
        )}

        {activeTab === 'profile' && (
          <ProfileView
            userProfile={userProfile}
            onUpdateProfile={setUserProfile}
            onShowToast={showToast}
            onSelectSpotById={handleSelectSpotById}
          />
        )}
      </main>

      {/* Bottom Nav Bar for Mobile */}
      <BottomNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenAddModal={() => setIsAddModalOpen(true)}
      />

      {/* Modals */}
      <AddSpotModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddSpot={handleAddSpot}
        onShowToast={showToast}
      />

      <UpdateVibeModal
        spot={vibeSpotTarget}
        isOpen={isUpdateVibeOpen}
        onClose={() => {
          setIsUpdateVibeOpen(false);
          setVibeSpotTarget(null);
        }}
        onUpdateVibe={handleUpdateVibeSubmit}
        onShowToast={showToast}
      />

      <SpotDetailModal
        spot={detailSpotTarget}
        isOpen={isDetailOpen}
        onClose={() => {
          setIsDetailOpen(false);
          setDetailSpotTarget(null);
        }}
        onToggleSave={handleToggleSave}
        onOpenUpdateVibe={handleOpenUpdateVibe}
        onCheckIn={handleCheckIn}
      />

      <FilterTuneModal
        isOpen={isTuneModalOpen}
        onClose={() => setIsTuneModalOpen(false)}
        category={selectedCategory as any}
        setCategory={(cat) => setSelectedCategory(cat)}
        quietOnly={quietOnlyFilter}
        setQuietOnly={setQuietOnlyFilter}
        fastWifi={fastWifiFilter}
        setFastWifi={setFastWifiFilter}
        highOutlets={highOutletsFilter}
        setHighOutlets={setHighOutletsFilter}
        onApply={() => showToast('Filters applied!', 'info')}
        onReset={() => {
          setSelectedCategory('All');
          setQuietOnlyFilter(false);
          setFastWifiFilter(false);
          setHighOutletsFilter(false);
          setNoiseFilter('All Noise');
          setPowerFilter('All Power');
          setSearchQuery('');
          showToast('Filters reset to default.', 'info');
        }}
      />
    </div>
  );
}
