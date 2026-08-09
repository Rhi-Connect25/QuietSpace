import React, { useState } from 'react';
import { UserProfile, UserActivity } from '../types';

interface ProfileViewProps {
  userProfile: UserProfile;
  onUpdateProfile: (updated: UserProfile) => void;
  onShowToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
  onSelectSpotById: (spotId: string) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  userProfile,
  onUpdateProfile,
  onShowToast,
  onSelectSpotById,
}) => {
  const [isEditingName, setIsEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(userProfile.name);
  const [titleInput, setTitleInput] = useState(userProfile.title);
  const [showNotificationModal, setShowNotificationModal] = useState(false);
  const [showAccountModal, setShowAccountModal] = useState(false);

  const handleSaveName = () => {
    onUpdateProfile({
      ...userProfile,
      name: nameInput,
      title: titleInput,
    });
    setIsEditingName(false);
    onShowToast('Profile updated successfully!', 'success');
  };

  const handleToggleNotification = (key: keyof UserProfile['notificationPreferences']) => {
    const updatedPrefs = {
      ...userProfile.notificationPreferences,
      [key]: !userProfile.notificationPreferences[key],
    };
    onUpdateProfile({
      ...userProfile,
      notificationPreferences: updatedPrefs,
    });
    onShowToast('Notification preference updated!', 'info');
  };

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to log out of QuietSpace?')) {
      onShowToast('Logged out successfully. Welcome back anytime!', 'info');
    }
  };

  return (
    <main className="pt-24 pb-32 px-4 md:px-8 max-w-5xl mx-auto space-y-8">
      {/* Profile Header Section */}
      <section className="flex flex-col md:flex-row items-center gap-6 md:gap-10 p-6 md:p-10 bg-white rounded-3xl shadow-sm border border-[#f2e8f2] relative overflow-hidden">
        {/* Decorative bg blur */}
        <div className="absolute -top-10 -right-10 w-48 h-48 bg-[#ffd6ee] rounded-full opacity-30 blur-2xl pointer-events-none" />

        {/* Avatar Monogram Badge (Photo Removed) */}
        <div className="relative shrink-0 bouncy-hover cursor-pointer group" onClick={() => setIsEditingName(true)}>
          <div className="w-32 h-32 md:w-36 md:h-36 rounded-full border-4 border-white shadow-lg relative z-10 bg-gradient-to-tr from-[#e040a0] via-[#7c52aa] to-[#0096cc] flex items-center justify-center text-white font-extrabold text-3xl md:text-4xl font-headline tracking-wider">
            {userProfile.avatarUrl ? (
              <img
                src={userProfile.avatarUrl}
                alt={userProfile.name}
                className="w-full h-full object-cover rounded-full"
              />
            ) : (
              <span>
                {userProfile.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')
                  .toUpperCase() || 'RM'}
              </span>
            )}
          </div>
          {/* Edit Badge */}
          <div className="absolute bottom-1 right-1 bg-[#e040a0] text-white p-2 rounded-full shadow-lg transform group-hover:scale-110 transition-transform z-20 flex items-center justify-center">
            <span className="material-symbols-outlined text-sm">edit</span>
          </div>
        </div>

        {/* User Info */}
        <div className="flex-1 text-center md:text-left z-10">
          {isEditingName ? (
            <div className="space-y-3 max-w-md mx-auto md:mx-0">
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                className="w-full px-4 py-2 bg-[#fbf2fb] border border-[#dcc8e0] rounded-xl font-bold text-xl text-[#2e1a28] focus:ring-2 focus:ring-[#e040a0]"
              />
              <input
                type="text"
                value={titleInput}
                onChange={(e) => setTitleInput(e.target.value)}
                className="w-full px-4 py-2 bg-[#fbf2fb] border border-[#dcc8e0] rounded-xl text-sm text-[#604868] focus:ring-2 focus:ring-[#e040a0]"
              />
              <div className="flex gap-2 justify-center md:justify-start">
                <button
                  onClick={handleSaveName}
                  className="px-4 py-1.5 bg-[#e040a0] text-white rounded-full font-bold text-xs candy-shadow-primary"
                >
                  Save Changes
                </button>
                <button
                  onClick={() => setIsEditingName(false)}
                  className="px-4 py-1.5 bg-[#f2e8f2] text-[#604868] rounded-full font-bold text-xs"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
                <h2 className="text-3xl md:text-4xl font-extrabold text-[#2e1a28] font-headline">
                  {userProfile.name}
                </h2>
                <button
                  onClick={() => setIsEditingName(true)}
                  className="text-[#e040a0] hover:text-[#7c52aa] p-1 rounded-full"
                  title="Edit profile"
                >
                  <span className="material-symbols-outlined text-xl">edit_note</span>
                </button>
              </div>
              <p className="text-[#604868] font-medium mb-6 text-sm">{userProfile.title}</p>
            </div>
          )}

          {/* Stats Bento */}
          <div className="flex flex-wrap justify-center md:justify-start gap-3">
            <div className="bg-[#ffd6ee]/40 text-[#3d0028] px-5 py-3 rounded-2xl flex flex-col items-center min-w-[100px] border border-[#ffd6ee]">
              <span className="text-2xl font-bold text-[#e040a0]">{userProfile.checkIns}</span>
              <span className="text-xs font-medium text-[#604868]">Check-ins</span>
            </div>
            <div className="bg-[#eedcff]/40 text-[#2e2040] px-5 py-3 rounded-2xl flex flex-col items-center min-w-[100px] border border-[#eedcff]">
              <span className="text-2xl font-bold text-[#7c52aa]">{userProfile.contributions}</span>
              <span className="text-xs font-medium text-[#604868]">Contributions</span>
            </div>
            <div className="bg-[#c8eaff]/40 text-[#00334d] px-5 py-3 rounded-2xl flex flex-col items-center min-w-[100px] border border-[#c8eaff]">
              <span className="text-2xl font-bold text-[#0096cc]">{userProfile.reviews}</span>
              <span className="text-xs font-medium text-[#604868]">Reviews</span>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid Layout for Content */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Recent Activity (Spans 8 cols on Web) */}
        <section className="col-span-1 md:col-span-8 bg-white rounded-3xl shadow-sm border border-[#f2e8f2] p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold flex items-center gap-2 text-[#2e1a28]">
              <span className="material-symbols-outlined text-[#7c52aa]">history</span>
              Recent Activity
            </h3>
            <button
              onClick={() => onShowToast('Showing all history items!', 'info')}
              className="text-[#e040a0] font-bold text-sm hover:underline"
            >
              View All
            </button>
          </div>

          <div className="space-y-4">
            {userProfile.activityHistory.map((act) => (
              <div
                key={act.id}
                onClick={() => onSelectSpotById(act.spotId)}
                className="group flex items-center gap-4 p-4 rounded-2xl hover:bg-[#fbf2fb] transition-colors cursor-pointer border border-transparent hover:border-[#dcc8e0]/40"
              >
                <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0 shadow-sm group-hover:shadow-md transition-shadow">
                  <img src={act.imageUrl} alt={act.spotName} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-[#2e1a28] group-hover:text-[#e040a0] transition-colors">
                    {act.spotName}
                  </h4>
                  <p className="text-xs text-[#604868] flex items-center gap-1 mt-1 font-medium">
                    <span className="material-symbols-outlined text-[15px]">schedule</span>
                    {act.timeAgo}
                  </p>
                </div>
                <div className="bg-[#eedcff] text-[#2e2040] px-3.5 py-1 rounded-full text-xs font-bold whitespace-nowrap">
                  {act.tag}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Settings & Preferences (Spans 4 cols on Web) */}
        <section className="col-span-1 md:col-span-4 flex flex-col gap-6">
          {/* Notification Preferences Card */}
          <div
            onClick={() => setShowNotificationModal(true)}
            className="bg-white rounded-3xl shadow-sm border border-[#f2e8f2] p-6 bouncy-hover cursor-pointer group"
          >
            <div className="w-12 h-12 bg-[#ffd6ee] rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform text-[#e040a0]">
              <span className="material-symbols-outlined text-2xl">notifications_active</span>
            </div>
            <h3 className="text-lg font-bold text-[#2e1a28] mb-1">Notification Preferences</h3>
            <p className="text-xs text-[#604868] mb-4">Manage alerts for new quiet spots nearby.</p>
            <div className="flex justify-end">
              <span className="material-symbols-outlined text-[#604868] group-hover:text-[#e040a0] transition-colors">
                arrow_forward
              </span>
            </div>
          </div>

          {/* Account Settings Card */}
          <div
            onClick={() => setShowAccountModal(true)}
            className="bg-white rounded-3xl shadow-sm border border-[#f2e8f2] p-6 bouncy-hover cursor-pointer group"
          >
            <div className="w-12 h-12 bg-[#eedcff] rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform text-[#7c52aa]">
              <span className="material-symbols-outlined text-2xl">manage_accounts</span>
            </div>
            <h3 className="text-lg font-bold text-[#2e1a28] mb-1">Account Settings</h3>
            <p className="text-xs text-[#604868] mb-4">Update email, password, and privacy.</p>
            <div className="flex justify-end">
              <span className="material-symbols-outlined text-[#604868] group-hover:text-[#7c52aa] transition-colors">
                arrow_forward
              </span>
            </div>
          </div>

          {/* Log Out Button */}
          <button
            onClick={handleLogout}
            className="w-full py-4 rounded-2xl border-2 border-[#dcc8e0] text-[#604868] font-bold hover:bg-[#ffe8e8] hover:border-[#e53e3e] hover:text-[#e53e3e] transition-all flex items-center justify-center gap-2 mt-auto bouncy-active"
          >
            <span className="material-symbols-outlined">logout</span>
            Log Out
          </button>
        </section>
      </div>

      {/* Notification Modal */}
      {showNotificationModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border border-[#f2e8f2] space-y-6">
            <div className="flex items-center justify-between border-b border-[#f2e8f2] pb-3">
              <h3 className="text-xl font-bold text-[#2e1a28] flex items-center gap-2">
                <span className="material-symbols-outlined text-[#e040a0]">notifications</span>
                Notifications
              </h3>
              <button
                onClick={() => setShowNotificationModal(false)}
                className="w-8 h-8 rounded-full bg-[#f2e8f2] text-[#604868] flex items-center justify-center font-bold"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-[#fbf2fb] rounded-2xl">
                <div>
                  <p className="font-bold text-sm text-[#2e1a28]">Quiet Spots Nearby</p>
                  <p className="text-xs text-[#604868]">Alerts when under 35dB spots open up</p>
                </div>
                <input
                  type="checkbox"
                  checked={userProfile.notificationPreferences.quietSpotsNearby}
                  onChange={() => handleToggleNotification('quietSpotsNearby')}
                  className="w-5 h-5 accent-[#e040a0] rounded cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between p-3 bg-[#fbf2fb] rounded-2xl">
                <div>
                  <p className="font-bold text-sm text-[#2e1a28]">Real-Time Vibe Updates</p>
                  <p className="text-xs text-[#604868]">Get noise/seat level shifts for saved spots</p>
                </div>
                <input
                  type="checkbox"
                  checked={userProfile.notificationPreferences.vibeAlerts}
                  onChange={() => handleToggleNotification('vibeAlerts')}
                  className="w-5 h-5 accent-[#e040a0] rounded cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between p-3 bg-[#fbf2fb] rounded-2xl">
                <div>
                  <p className="font-bold text-sm text-[#2e1a28]">Community Digest</p>
                  <p className="text-xs text-[#604868]">Weekly focus recommendations</p>
                </div>
                <input
                  type="checkbox"
                  checked={userProfile.notificationPreferences.communityActivity}
                  onChange={() => handleToggleNotification('communityActivity')}
                  className="w-5 h-5 accent-[#e040a0] rounded cursor-pointer"
                />
              </div>
            </div>

            <button
              onClick={() => setShowNotificationModal(false)}
              className="w-full py-3 bg-[#e040a0] text-white rounded-full font-bold text-sm candy-shadow-primary"
            >
              Done
            </button>
          </div>
        </div>
      )}

      {/* Account Settings Modal */}
      {showAccountModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border border-[#f2e8f2] space-y-6">
            <div className="flex items-center justify-between border-b border-[#f2e8f2] pb-3">
              <h3 className="text-xl font-bold text-[#2e1a28] flex items-center gap-2">
                <span className="material-symbols-outlined text-[#7c52aa]">manage_accounts</span>
                Account Settings
              </h3>
              <button
                onClick={() => setShowAccountModal(false)}
                className="w-8 h-8 rounded-full bg-[#f2e8f2] text-[#604868] flex items-center justify-center font-bold"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#604868] mb-1">Email Address</label>
                <input
                  type="email"
                  defaultValue="rhitabrita22rm@gmail.com"
                  className="w-full px-4 py-2.5 bg-[#fbf2fb] rounded-xl text-sm font-semibold border-none focus:ring-2 focus:ring-[#e040a0]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#604868] mb-1">Member ID</label>
                <input
                  type="text"
                  disabled
                  value="QS-KOL-2024-9102"
                  className="w-full px-4 py-2.5 bg-[#f2e8f2] rounded-xl text-sm font-semibold text-[#604868] border-none"
                />
              </div>
            </div>

            <button
              onClick={() => {
                setShowAccountModal(false);
                onShowToast('Account settings updated!', 'success');
              }}
              className="w-full py-3 bg-[#7c52aa] text-white rounded-full font-bold text-sm candy-shadow-secondary"
            >
              Save Preferences
            </button>
          </div>
        </div>
      )}
    </main>
  );
};
