export type CategoryType = 'Cafe' | 'Library' | 'Coworking Space' | 'Public Park';

export type NoiseLevelType = 'Silent' | 'Moderate' | 'Loud';

export type SeatAvailabilityType = 'Empty' | 'Half Full' | 'Full';

export interface FocusSpot {
  id: string;
  name: string;
  category: CategoryType;
  rating: number;
  reviewCount: number;
  distance: string; // e.g. '0.2 mi'
  noiseDb: number; // e.g. 42
  noiseLevel: NoiseLevelType;
  wifiMbps: number; // e.g. 250
  outlets: 'Many' | 'Limited' | 'None';
  isSaved: boolean;
  imageUrl: string;
  address: string;
  neighborhood: string;
  coordinates: { x: number; y: number; lat: number; lng: number }; // x,y percentage for visual map
  tags: string[];
  seatAvailability: SeatAvailabilityType;
  recentQuickTip?: string;
  lastUpdated?: string;
  hasHighOutletDensity?: boolean;
  hasFastWifi?: boolean;
  hasErgonomicSeating?: boolean;
}

export interface UserActivity {
  id: string;
  spotId: string;
  spotName: string;
  timeAgo: string;
  tag: string;
  imageUrl: string;
  type: 'check-in' | 'review' | 'vibe-update';
}

export interface UserProfile {
  name: string;
  title: string;
  memberSince: string;
  checkIns: number;
  contributions: number;
  reviews: number;
  avatarUrl: string;
  activityHistory: UserActivity[];
  notificationPreferences: {
    quietSpotsNearby: boolean;
    vibeAlerts: boolean;
    communityActivity: boolean;
  };
}

export interface FilterState {
  searchQuery: string;
  category: 'All' | CategoryType;
  quietOnly: boolean;
  fastWifiOnly: boolean;
  highOutletsOnly: boolean;
}
