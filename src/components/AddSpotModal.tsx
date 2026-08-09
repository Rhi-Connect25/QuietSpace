import React, { useState } from 'react';
import { FocusSpot, CategoryType } from '../types';

interface AddSpotModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddSpot: (newSpot: Omit<FocusSpot, 'id' | 'rating' | 'reviewCount' | 'isSaved'>) => void;
  onShowToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
}

export const AddSpotModal: React.FC<AddSpotModalProps> = ({
  isOpen,
  onClose,
  onAddSpot,
  onShowToast,
}) => {
  const [name, setName] = useState('');
  const [category, setCategory] = useState<CategoryType | ''>('');
  const [location, setLocation] = useState('');
  const [highOutlets, setHighOutlets] = useState(true);
  const [fastWifi, setFastWifi] = useState(true);
  const [ergonomicSeating, setErgonomicSeating] = useState(false);
  const [selectedPhotoUrl, setSelectedPhotoUrl] = useState(
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAcxGS2FlJkAYjcWZTi4qi6Lh39TfXAEUuSHPGNQ5MU1JeDPnAi7DJ2m1a1BkUeRvEuyJLWjjfN5iMCQ0IRwF_gsfFu8v-gnzx7AY4Y2xM_Nv9kKIf7fFeHI4Bv7iORKTVDJjxmLNENEROaU3X5QmhP9X6m1fhCrHCJqa2UIPZfjvt4q6QdKOFsKRnSldqmVFmmGuO7kDa16DRYNpUk9tG6aUh6rfCYoaOnt7rofa_2Nx2wrrxxVqMm'
  );

  if (!isOpen) return null;

  const samplePhotos = [
    {
      label: 'Warm Cafe',
      url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAcxGS2FlJkAYjcWZTi4qi6Lh39TfXAEUuSHPGNQ5MU1JeDPnAi7DJ2m1a1BkUeRvEuyJLWjjfN5iMCQ0IRwF_gsfFu8v-gnzx7AY4Y2xM_Nv9kKIf7fFeHI4Bv7iORKTVDJjxmLNENEROaU3X5QmhP9X6m1fhCrHCJqa2UIPZfjvt4q6QdKOFsKRnSldqmVFmmGuO7kDa16DRYNpUk9tG6aUh6rfCYoaOnt7rofa_2Nx2wrrxxVqMm',
    },
    {
      label: 'Bright Library',
      url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuArnAXmaPTq44HOe6a8Mo0NT_gvTS1fAwYObNa5tDJbSPY6q9UBUtQiu56Izhlj_hViYAWCGVAaqdK2LVYXwsRvpxXUY4E33HZ63eqNAxTGz25qDx8pKLW69zhMx-QiLyCYFIAaeXSBsSeWk2zmbfflb1P9Fh2bXX6oIfnCCdkwC8iZKQGX0nLQatcZYZB1aZj0BTJsLlFFBuQMSlh2yi6DFTZqNwgghM0DrPgbYGp5THn1Wl8wyemi',
    },
    {
      label: 'Vibrant Hub',
      url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBuh0NXHyBVhF6gu5z3GIQUOTBQYlWdel9BSISk6MhhbO0ju3qVK8cmlTT2HlhGsrKt9lOrxPwwIe44Pm7DiPOjz25PHFGwp7TUM_bmcy3xMWuoDQrr1kAo4MJGN-t_4YiPOPwdeFvF942y-albZKxF57tnV4rP95K4rfUXv0V-4AfKxRt233PGGW4Sfh_pUULBB3vFww4QhiXjGTVJwlHoBvcDtmhFsuSEIxFNmRr0k-GxNcn2wYfY',
    },
  ];

  const handleUseMyLocation = () => {
    setLocation('Champadali More, Barasat, Kolkata 700124, WB');
    onShowToast('Location set to GPS: Champadali More, Barasat!', 'info');
  };

  const handleCustomFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setSelectedPhotoUrl(event.target.result as string);
          onShowToast('Photo uploaded successfully!', 'success');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      onShowToast('Please enter a venue name!', 'error');
      return;
    }
    if (!category) {
      onShowToast('Please select a category!', 'error');
      return;
    }

    const tags: string[] = [];
    if (highOutlets) tags.push('Outlets High');
    if (fastWifi) tags.push('Fast WiFi');
    if (ergonomicSeating) tags.push('Ergonomic Seating');
    tags.push('Community Spot');

    onAddSpot({
      name,
      category,
      distance: '0.3 mi',
      noiseDb: 38,
      noiseLevel: 'Silent',
      wifiMbps: fastWifi ? 220 : 80,
      outlets: highOutlets ? 'Many' : 'Limited',
      imageUrl: selectedPhotoUrl,
      address: location || 'Kolkata & Barasat Area, WB',
      neighborhood: 'Kolkata & Barasat Metro Area',
      coordinates: { x: 50, y: 50, lat: 37.785, lng: -122.401 },
      tags,
      seatAvailability: 'Half Full',
      recentQuickTip: 'Newly added quiet spot! Great coffee and lots of desk space.',
      lastUpdated: 'Just now',
      hasHighOutletDensity: highOutlets,
      hasFastWifi: fastWifi,
      hasErgonomicSeating: ergonomicSeating,
    });

    onClose();
    setName('');
    setCategory('');
    setLocation('');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/40 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-fade-in">
      <div className="bg-[#fef7ff] text-[#2e1a28] rounded-[2.5rem] max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#f2e8f2] relative pb-8">
        {/* Sticky Top Bar */}
        <header className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[#fef7ff]/90 backdrop-blur-md border-b border-[#f2e8f2]">
          <button
            onClick={onClose}
            className="w-11 h-11 flex items-center justify-center rounded-full bg-[#f2e8f2] text-[#e040a0] bouncy-hover hover:bg-[#ffd6ee]"
          >
            <span className="material-symbols-outlined font-bold">close</span>
          </button>
          <h1 className="text-xl font-bold font-headline text-[#e040a0]">Add a New Spot</h1>
          <div className="w-11 h-11" />
        </header>

        <div className="px-6 pt-6 space-y-8">
          {/* Welcome / Intent Section */}
          <section className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[#ffd6ee] text-[#e040a0] mb-3 candy-shadow-primary bouncy-hover">
              <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                add_location_alt
              </span>
            </div>
            <h2 className="text-2xl font-extrabold font-headline text-[#2e1a28]">
              Found a great focus spot?
            </h2>
            <p className="text-sm font-medium text-[#604868] mt-1">
              Share the details with the community.
            </p>
          </section>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Details Bento Card */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#f2e8f2] space-y-5 relative overflow-hidden">
              <div className="absolute -right-6 -top-6 w-24 h-24 bg-[#eedcff] rounded-full opacity-40 pointer-events-none" />
              <h3 className="text-lg font-bold font-headline text-[#7c52aa] flex items-center gap-2 relative z-10">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                  info
                </span>
                Basic Details
              </h3>

              <div className="space-y-4 relative z-10">
                {/* Venue Name */}
                <div>
                  <label className="block text-xs font-bold text-[#604868] mb-1.5 ml-2" htmlFor="venueName">
                    Venue Name
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-[#907898]">
                      <span className="material-symbols-outlined text-lg">storefront</span>
                    </span>
                    <input
                      id="venueName"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. The Roastery Coffee..."
                      className="w-full pl-12 pr-4 py-3.5 bg-[#fbf2fb] border-none rounded-full focus:ring-2 focus:ring-[#e040a0] text-[#2e1a28] font-body text-sm shadow-inner"
                      required
                    />
                  </div>
                </div>

                {/* Category Dropdown */}
                <div>
                  <label className="block text-xs font-bold text-[#604868] mb-1.5 ml-2" htmlFor="category">
                    Category
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-[#907898] pointer-events-none">
                      <span className="material-symbols-outlined text-lg">category</span>
                    </span>
                    <select
                      id="category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value as CategoryType)}
                      className="w-full pl-12 pr-10 py-3.5 bg-[#fbf2fb] border-none rounded-full focus:ring-2 focus:ring-[#e040a0] text-[#2e1a28] font-body text-sm appearance-none shadow-inner cursor-pointer"
                      required
                    >
                      <option value="" disabled>
                        Select a category...
                      </option>
                      <option value="Cafe">Café</option>
                      <option value="Library">Library</option>
                      <option value="Coworking Space">Coworking Space</option>
                      <option value="Public Park">Public Park</option>
                    </select>
                    <span className="absolute inset-y-0 right-0 flex items-center pr-4 text-[#907898] pointer-events-none">
                      <span className="material-symbols-outlined">expand_more</span>
                    </span>
                  </div>
                </div>

                {/* Location */}
                <div>
                  <label className="block text-xs font-bold text-[#604868] mb-1.5 ml-2" htmlFor="location">
                    Location
                  </label>
                  <div className="relative flex items-center">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-[#907898]">
                      <span className="material-symbols-outlined text-lg">location_on</span>
                    </span>
                    <input
                      id="location"
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="Search address or drop pin..."
                      className="w-full pl-12 pr-14 py-3.5 bg-[#fbf2fb] border-none rounded-full focus:ring-2 focus:ring-[#e040a0] text-[#2e1a28] font-body text-sm shadow-inner"
                    />
                    <button
                      type="button"
                      onClick={handleUseMyLocation}
                      className="absolute right-2 w-9 h-9 rounded-full bg-[#7c52aa] text-white flex items-center justify-center candy-shadow-secondary hover:scale-110 transition-transform"
                      title="Use my current GPS location"
                    >
                      <span className="material-symbols-outlined text-sm">my_location</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Productivity Vibes Card */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#f2e8f2] space-y-5 relative overflow-hidden">
              <div className="absolute -left-8 -bottom-8 w-32 h-32 bg-[#c8eaff] rounded-full opacity-50 pointer-events-none" />
              <h3 className="text-lg font-bold font-headline text-[#0096cc] flex items-center gap-2 relative z-10">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                  check_circle
                </span>
                Productivity Vibes
              </h3>

              <div className="space-y-3 relative z-10">
                {/* Toggle 1: Outlets */}
                <div className="flex items-center justify-between p-3.5 bg-[#fbf2fb] rounded-2xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#c8eaff] text-[#0096cc] flex items-center justify-center font-bold">
                      <span className="material-symbols-outlined">electrical_services</span>
                    </div>
                    <div>
                      <p className="font-bold text-sm text-[#2e1a28]">High Outlet Density</p>
                      <p className="text-xs text-[#604868]">Easy to plug in anywhere</p>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={highOutlets}
                    onChange={(e) => setHighOutlets(e.target.checked)}
                    className="w-6 h-6 accent-[#e040a0] rounded-full cursor-pointer"
                  />
                </div>

                {/* Toggle 2: Fast Wi-Fi */}
                <div className="flex items-center justify-between p-3.5 bg-[#fbf2fb] rounded-2xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#c8eaff] text-[#0096cc] flex items-center justify-center font-bold">
                      <span className="material-symbols-outlined">wifi</span>
                    </div>
                    <div>
                      <p className="font-bold text-sm text-[#2e1a28]">Fast Wi-Fi</p>
                      <p className="text-xs text-[#604868]">Reliable connection</p>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={fastWifi}
                    onChange={(e) => setFastWifi(e.target.checked)}
                    className="w-6 h-6 accent-[#e040a0] rounded-full cursor-pointer"
                  />
                </div>

                {/* Toggle 3: Ergonomic Seating */}
                <div className="flex items-center justify-between p-3.5 bg-[#fbf2fb] rounded-2xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#c8eaff] text-[#0096cc] flex items-center justify-center font-bold">
                      <span className="material-symbols-outlined">chair_alt</span>
                    </div>
                    <div>
                      <p className="font-bold text-sm text-[#2e1a28]">Ergonomic Seating</p>
                      <p className="text-xs text-[#604868]">Comfortable for long hours</p>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={ergonomicSeating}
                    onChange={(e) => setErgonomicSeating(e.target.checked)}
                    className="w-6 h-6 accent-[#e040a0] rounded-full cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Photo Upload Area */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#f2e8f2] space-y-4">
              <h3 className="text-lg font-bold font-headline text-[#e040a0] flex items-center gap-2">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                  add_a_photo
                </span>
                Add a Photo
              </h3>

              {/* Sample Photo Selector */}
              <div className="flex gap-3 overflow-x-auto pb-2">
                {samplePhotos.map((sample, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedPhotoUrl(sample.url)}
                    className={`relative rounded-xl overflow-hidden w-24 h-16 shrink-0 border-2 transition-all ${
                      selectedPhotoUrl === sample.url
                        ? 'border-[#e040a0] ring-2 ring-[#e040a0]/50 scale-105'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={sample.url} alt={sample.label} className="w-full h-full object-cover" />
                    <span className="absolute bottom-0 inset-x-0 bg-black/60 text-white text-[9px] font-bold text-center py-0.5">
                      {sample.label}
                    </span>
                  </button>
                ))}
              </div>

              {/* Drag Drop or Custom Upload */}
              <label className="border-2 border-dashed border-[#f080c0] rounded-3xl p-6 flex flex-col items-center justify-center text-center bg-[#ffd6ee]/10 cursor-pointer hover:bg-[#ffd6ee]/30 transition-colors group">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleCustomFileUpload}
                  className="hidden"
                />
                <div className="w-14 h-14 rounded-full bg-[#ffd6ee] text-[#e040a0] flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-2xl">photo_camera</span>
                </div>
                <p className="font-bold text-[#e040a0] text-sm">Upload Photo or Drop File</p>
                <p className="text-xs text-[#604868] mt-0.5">Show the vibe (max 5MB)</p>
              </label>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-4 px-8 bg-[#e040a0] text-white rounded-full font-bold text-lg candy-shadow-primary bouncy-hover flex items-center justify-center gap-2 hover:opacity-95 transition-opacity"
              >
                <span className="material-symbols-outlined">send</span>
                Share with the Community
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
