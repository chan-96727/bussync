import React, { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';

interface WelcomeScreenProps {
  onContinue: (language: string) => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onContinue }) => {
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'हिन्दी' },
    { code: 'mr', name: 'मराठी' }
  ];

  const handleContinue = () => {
    localStorage.setItem('busync_language', selectedLanguage);
    onContinue(selectedLanguage);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
        {/* Logo and Title */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Bus<span className="text-blue-600">Sync</span>
          </h1>
          <p className="text-gray-600">Real-time bus tracking for your city</p>
        </div>

        {/* Illustration */}
        <div className="mb-8">
          <svg 
            width="200" 
            height="120" 
            viewBox="0 0 200 120" 
            className="mx-auto"
          >
            {/* Bus */}
            <rect x="40" y="40" width="80" height="40" rx="8" fill="#f9b234" />
            <rect x="45" y="45" width="15" height="12" rx="2" fill="#fff" opacity="0.9" />
            <rect x="65" y="45" width="15" height="12" rx="2" fill="#fff" opacity="0.9" />
            <rect x="85" y="45" width="15" height="12" rx="2" fill="#fff" opacity="0.9" />
            <rect x="105" y="45" width="10" height="12" rx="2" fill="#fff" opacity="0.9" />
            <circle cx="55" cy="85" r="8" fill="#333" />
            <circle cx="105" cy="85" r="8" fill="#333" />
            <circle cx="55" cy="85" r="4" fill="#666" />
            <circle cx="105" cy="85" r="4" fill="#666" />
            
            {/* People */}
            <circle cx="25" cy="65" r="6" fill="#6a4cdb" />
            <rect x="22" y="70" width="6" height="15" rx="3" fill="#6a4cdb" />
            <circle cx="140" cy="65" r="6" fill="#f76c2f" />
            <rect x="137" y="70" width="6" height="15" rx="3" fill="#f76c2f" />
            
            {/* Movement lines */}
            <path d="M 30 75 Q 35 70 40 75" stroke="#28c76f" strokeWidth="2" fill="none" opacity="0.7" />
            <path d="M 120 75 Q 125 70 130 75" stroke="#28c76f" strokeWidth="2" fill="none" opacity="0.7" />
          </svg>
        </div>

        {/* Language Selector */}
        <div className="mb-8">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Choose your language
          </label>
          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-left flex items-center justify-between hover:bg-gray-100 transition-colors duration-200"
            >
              <span className="font-medium">
                {languages.find(lang => lang.code === selectedLanguage)?.name}
              </span>
              <ChevronDown className={`h-5 w-5 text-gray-400 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {isDropdownOpen && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-10">
                {languages.map(language => (
                  <button
                    key={language.code}
                    onClick={() => {
                      setSelectedLanguage(language.code);
                      setIsDropdownOpen(false);
                    }}
                    className={`w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors duration-200 first:rounded-t-xl last:rounded-b-xl ${
                      selectedLanguage === language.code ? 'bg-blue-50 text-blue-600 font-medium' : ''
                    }`}
                  >
                    {language.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Continue Button */}
        <button
          onClick={handleContinue}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-105"
        >
          Continue
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};