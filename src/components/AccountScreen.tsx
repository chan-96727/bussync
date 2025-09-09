import React, { useState } from 'react';
import { 
  Camera, 
  Bell, 
  Star, 
  CreditCard, 
  Ticket, 
  HelpCircle, 
  Share2, 
  LogOut,
  ChevronRight,
  X
} from 'lucide-react';
import { UserProfile } from '../types';

interface AccountScreenProps {
  profile: UserProfile;
  onProfileUpdate: (profile: UserProfile) => void;
  onLogout: () => void;
}

export const AccountScreen: React.FC<AccountScreenProps> = ({ 
  profile, 
  onProfileUpdate, 
  onLogout 
}) => {
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [rating, setRating] = useState(0);

  const handleNotificationToggle = () => {
    onProfileUpdate({
      ...profile,
      notifications: !profile.notifications
    });
    
    // Show toast notification
    const toast = document.createElement('div');
    toast.className = 'fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50';
    toast.textContent = `Notifications ${!profile.notifications ? 'enabled' : 'disabled'}`;
    document.body.appendChild(toast);
    setTimeout(() => document.body.removeChild(toast), 2000);
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        onProfileUpdate({
          ...profile,
          profileImage: e.target?.result as string
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleShare = () => {
    // Client-side share simulation
    if (navigator.share) {
      navigator.share({
        title: 'BusSync - Real-time Bus Tracking',
        text: 'Check out this amazing bus tracking app!',
        url: window.location.href
      });
    } else {
      // Fallback for browsers without Web Share API
      navigator.clipboard.writeText(window.location.href);
      const toast = document.createElement('div');
      toast.className = 'fixed top-4 right-4 bg-blue-500 text-white px-4 py-2 rounded-lg shadow-lg z-50';
      toast.textContent = 'Link copied to clipboard!';
      document.body.appendChild(toast);
      setTimeout(() => document.body.removeChild(toast), 2000);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    onLogout();
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Account</h2>
      
      {/* Profile Section */}
      <div className="flex items-center gap-4 mb-8 p-4 bg-gray-50 rounded-xl">
        <div className="relative">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center overflow-hidden">
            {profile.profileImage ? (
              <img 
                src={profile.profileImage} 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            ) : (
              <User className="h-8 w-8 text-blue-600" />
            )}
          </div>
          <label className="absolute -bottom-1 -right-1 bg-blue-600 text-white p-1 rounded-full cursor-pointer hover:bg-blue-700 transition-colors duration-200">
            <Camera className="h-3 w-3" />
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
          </label>
        </div>
        <div>
          <h3 className="font-semibold text-gray-800">{profile.name || 'Bus Traveler'}</h3>
          <p className="text-sm text-gray-600">Regular commuter</p>
        </div>
      </div>

      {/* Options List */}
      <div className="space-y-2">
        {/* Notifications */}
        <div className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl transition-colors duration-200">
          <div className="flex items-center gap-3">
            <Bell className="h-5 w-5 text-gray-600" />
            <span className="font-medium text-gray-800">Notifications</span>
          </div>
          <button
            onClick={handleNotificationToggle}
            className={`w-12 h-6 rounded-full transition-colors duration-200 ${
              profile.notifications ? 'bg-green-500' : 'bg-gray-300'
            }`}
            aria-label="Toggle notifications"
          >
            <div className={`w-5 h-5 bg-white rounded-full shadow-sm transition-transform duration-200 ${
              profile.notifications ? 'translate-x-6' : 'translate-x-0.5'
            }`} />
          </button>
        </div>

        {/* My Tickets */}
        <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl transition-colors duration-200">
          <div className="flex items-center gap-3">
            <Ticket className="h-5 w-5 text-gray-600" />
            <span className="font-medium text-gray-800">My Tickets</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="bg-blue-100 text-blue-600 text-xs font-medium px-2 py-1 rounded-full">3</span>
            <ChevronRight className="h-4 w-4 text-gray-400" />
          </div>
        </button>

        {/* My Passes */}
        <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl transition-colors duration-200">
          <div className="flex items-center gap-3">
            <CreditCard className="h-5 w-5 text-gray-600" />
            <span className="font-medium text-gray-800">My Passes</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="bg-green-100 text-green-600 text-xs font-medium px-2 py-1 rounded-full">1</span>
            <ChevronRight className="h-4 w-4 text-gray-400" />
          </div>
        </button>

        {/* Help */}
        <button 
          onClick={() => setShowHelpModal(true)}
          className="w-full flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl transition-colors duration-200"
        >
          <div className="flex items-center gap-3">
            <HelpCircle className="h-5 w-5 text-gray-600" />
            <span className="font-medium text-gray-800">Help</span>
          </div>
          <ChevronRight className="h-4 w-4 text-gray-400" />
        </button>

        {/* Share App */}
        <button 
          onClick={handleShare}
          className="w-full flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl transition-colors duration-200"
        >
          <div className="flex items-center gap-3">
            <Share2 className="h-5 w-5 text-gray-600" />
            <span className="font-medium text-gray-800">Share App</span>
          </div>
          <ChevronRight className="h-4 w-4 text-gray-400" />
        </button>

        {/* Rate Us */}
        <button 
          onClick={() => setShowRatingModal(true)}
          className="w-full flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl transition-colors duration-200"
        >
          <div className="flex items-center gap-3">
            <Star className="h-5 w-5 text-gray-600" />
            <span className="font-medium text-gray-800">Rate Us</span>
          </div>
          <ChevronRight className="h-4 w-4 text-gray-400" />
        </button>

        {/* Logout */}
        <button 
          onClick={handleLogout}
          className="w-full flex items-center justify-between p-4 hover:bg-red-50 rounded-xl transition-colors duration-200 text-red-600"
        >
          <div className="flex items-center gap-3">
            <LogOut className="h-5 w-5" />
            <span className="font-medium">Log Out</span>
          </div>
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Help Modal */}
      {showHelpModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-800">Help & Support</h3>
              <button
                onClick={() => setShowHelpModal(false)}
                className="p-1 hover:bg-gray-100 rounded-full"
              >
                <X className="h-5 w-5 text-gray-500" />
              </button>
            </div>
            <div className="space-y-4 text-sm text-gray-600">
              <p><strong>How to track a bus:</strong> Search for your route, then tap on any bus card to start tracking.</p>
              <p><strong>Notifications:</strong> Enable notifications in settings to get alerts when your bus is nearby.</p>
              <p><strong>AI Assistant:</strong> Ask questions about routes, timings, or any travel queries.</p>
              <p><strong>Need help?</strong> Contact support at help@bussync.app</p>
            </div>
          </div>
        </div>
      )}

      {/* Rating Modal */}
      {showRatingModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full text-center">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-800">Rate BusSync</h3>
              <button
                onClick={() => setShowRatingModal(false)}
                className="p-1 hover:bg-gray-100 rounded-full"
              >
                <X className="h-5 w-5 text-gray-500" />
              </button>
            </div>
            <p className="text-gray-600 mb-6">How would you rate your experience?</p>
            <div className="flex justify-center gap-2 mb-6">
              {[1, 2, 3, 4, 5].map(star => (
                <button
                  key={star}
                  onClick={() => setRating(star)}
                  className="p-1"
                >
                  <Star 
                    className={`h-8 w-8 ${
                      star <= rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                    }`} 
                  />
                </button>
              ))}
            </div>
            <button
              onClick={() => {
                setShowRatingModal(false);
                const toast = document.createElement('div');
                toast.className = 'fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50';
                toast.textContent = 'Thank you for your feedback!';
                document.body.appendChild(toast);
                setTimeout(() => document.body.removeChild(toast), 2000);
              }}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-xl transition-colors duration-200"
            >
              Submit Rating
            </button>
          </div>
        </div>
      )}
    </div>
  );
};