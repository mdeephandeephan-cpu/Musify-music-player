import React, { useState, useContext } from "react";
import { MyGarage } from "../../Context/AuthContext";
import { signOut } from "firebase/auth";
import { _Auth } from "../../Backend/Firebase";
import toast from "react-hot-toast";
import { NavLink } from "react-router-dom";

const Settings = () => {
  const { authuser } = useContext(MyGarage);
  
  // Settings state
  const [settings, setSettings] = useState({
    // Audio Settings
    defaultVolume: 80,
    autoPlay: true,
    repeatMode: 'off', // 'off', 'one', 'all'
    shuffleMode: false,
    crossfade: false,
    normalizeVolume: true,
    
    // Interface Settings
    theme: 'dark', // 'light', 'dark', 'auto'
    language: 'en',
    showVisualizer: true,
    showLyrics: true,
    compactMode: false,
    
    // Privacy Settings
    allowAnalytics: true,
    shareListeningActivity: false,
    showOnlineStatus: true,
    
    // Notifications
    playbackNotifications: true,
    newMusicNotifications: true,
    emailUpdates: false,
    
    // Storage & Cache
    cacheSize: '500MB',
    offlineMode: false,
    autoDownload: false,
  });

  const [activeSection, setActiveSection] = useState('audio');

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
    toast.success('Setting updated');
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast.success('Logged out successfully');
    } catch (error) {
      toast.error('Error logging out');
    }
  };

  const resetSettings = () => {
    setSettings({
      defaultVolume: 80,
      autoPlay: true,
      repeatMode: 'off',
      shuffleMode: false,
      crossfade: false,
      normalizeVolume: true,
      theme: 'dark',
      language: 'en',
      showVisualizer: true,
      showLyrics: true,
      compactMode: false,
      allowAnalytics: true,
      shareListeningActivity: false,
      showOnlineStatus: true,
      playbackNotifications: true,
      newMusicNotifications: true,
      emailUpdates: false,
      cacheSize: '500MB',
      offlineMode: false,
      autoDownload: false,
    });
    toast.success('Settings reset to default');
  };

  const sections = [
    { id: 'audio', name: 'Audio & Playback', icon: '🎵' },
    { id: 'interface', name: 'Interface', icon: '🎨' },
    { id: 'privacy', name: 'Privacy', icon: '🔐' },
    { id: 'notifications', name: 'Notifications', icon: '🔔' },
    { id: 'storage', name: 'Storage & Cache', icon: '💾' },
    { id: 'account', name: 'Account', icon: '👤' },
  ];

  const ToggleSwitch = ({ checked, onChange, label }) => (
    <div className="flex items-center justify-between">
      <span className="text-slate-700 dark:text-slate-300">{label}</span>
      <button
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 dark:focus:ring-offset-slate-800 ${
          checked ? 'bg-purple-600' : 'bg-slate-300 dark:bg-slate-600'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${
            checked ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  );

  const SliderInput = ({ value, onChange, label, min = 0, max = 100, step = 1, unit = '' }) => (
    <div className="space-y-2">
      <div className="flex justify-between">
        <span className="text-slate-700 dark:text-slate-300">{label}</span>
        <span className="text-slate-600 dark:text-slate-400 font-medium">{value}{unit}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value))}
        className="w-full h-2 bg-slate-200 dark:bg-slate-600 rounded-full appearance-none cursor-pointer slider"
        style={{
          background: `linear-gradient(to right, #8b5cf6 0%, #8b5cf6 ${(value - min) / (max - min) * 100}%, #cbd5e1 ${(value - min) / (max - min) * 100}%, #cbd5e1 100%)`
        }}
      />
    </div>
  );

  const SelectInput = ({ value, onChange, label, options }) => (
    <div className="space-y-2">
      <label className="block text-slate-700 dark:text-slate-300">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
      >
        {options.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );

  const renderAudioSettings = () => (
    <div className="space-y-6">
      <SliderInput
        value={settings.defaultVolume}
        onChange={(value) => handleSettingChange('defaultVolume', value)}
        label="Default Volume"
        unit="%"
      />
      
      <ToggleSwitch
        checked={settings.autoPlay}
        onChange={(value) => handleSettingChange('autoPlay', value)}
        label="Auto-play next track"
      />
      
      <SelectInput
        value={settings.repeatMode}
        onChange={(value) => handleSettingChange('repeatMode', value)}
        label="Repeat Mode"
        options={[
          { value: 'off', label: 'Off' },
          { value: 'one', label: 'Repeat One' },
          { value: 'all', label: 'Repeat All' }
        ]}
      />
      
      <ToggleSwitch
        checked={settings.shuffleMode}
        onChange={(value) => handleSettingChange('shuffleMode', value)}
        label="Shuffle by default"
      />
      
      <ToggleSwitch
        checked={settings.crossfade}
        onChange={(value) => handleSettingChange('crossfade', value)}
        label="Crossfade between tracks"
      />
      
      <ToggleSwitch
        checked={settings.normalizeVolume}
        onChange={(value) => handleSettingChange('normalizeVolume', value)}
        label="Normalize volume levels"
      />
    </div>
  );

  const renderInterfaceSettings = () => (
    <div className="space-y-6">
      <SelectInput
        value={settings.theme}
        onChange={(value) => handleSettingChange('theme', value)}
        label="Theme"
        options={[
          { value: 'light', label: 'Light' },
          { value: 'dark', label: 'Dark' },
          { value: 'auto', label: 'Auto (System)' }
        ]}
      />
      
      <SelectInput
        value={settings.language}
        onChange={(value) => handleSettingChange('language', value)}
        label="Language"
        options={[
          { value: 'en', label: 'English' },
          { value: 'es', label: 'Spanish' },
          { value: 'fr', label: 'French' },
          { value: 'de', label: 'German' },
          { value: 'it', label: 'Italian' }
        ]}
      />
      
      <ToggleSwitch
        checked={settings.showVisualizer}
        onChange={(value) => handleSettingChange('showVisualizer', value)}
        label="Show audio visualizer"
      />
      
      <ToggleSwitch
        checked={settings.showLyrics}
        onChange={(value) => handleSettingChange('showLyrics', value)}
        label="Display lyrics when available"
      />
      
      <ToggleSwitch
        checked={settings.compactMode}
        onChange={(value) => handleSettingChange('compactMode', value)}
        label="Compact interface mode"
      />
    </div>
  );

  const renderPrivacySettings = () => (
    <div className="space-y-6">
      <ToggleSwitch
        checked={settings.allowAnalytics}
        onChange={(value) => handleSettingChange('allowAnalytics', value)}
        label="Allow analytics data collection"
      />
      
      <ToggleSwitch
        checked={settings.shareListeningActivity}
        onChange={(value) => handleSettingChange('shareListeningActivity', value)}
        label="Share listening activity"
      />
      
      <ToggleSwitch
        checked={settings.showOnlineStatus}
        onChange={(value) => handleSettingChange('showOnlineStatus', value)}
        label="Show online status to others"
      />
    </div>
  );

  const renderNotificationSettings = () => (
    <div className="space-y-6">
      <ToggleSwitch
        checked={settings.playbackNotifications}
        onChange={(value) => handleSettingChange('playbackNotifications', value)}
        label="Playback notifications"
      />
      
      <ToggleSwitch
        checked={settings.newMusicNotifications}
        onChange={(value) => handleSettingChange('newMusicNotifications', value)}
        label="New music recommendations"
      />
      
      <ToggleSwitch
        checked={settings.emailUpdates}
        onChange={(value) => handleSettingChange('emailUpdates', value)}
        label="Email updates and newsletters"
      />
    </div>
  );

  const renderStorageSettings = () => (
    <div className="space-y-6">
      <SelectInput
        value={settings.cacheSize}
        onChange={(value) => handleSettingChange('cacheSize', value)}
        label="Cache Size Limit"
        options={[
          { value: '100MB', label: '100 MB' },
          { value: '500MB', label: '500 MB' },
          { value: '1GB', label: '1 GB' },
          { value: '2GB', label: '2 GB' },
          { value: '5GB', label: '5 GB' }
        ]}
      />
      
      <ToggleSwitch
        checked={settings.offlineMode}
        onChange={(value) => handleSettingChange('offlineMode', value)}
        label="Enable offline mode"
      />
      
      <ToggleSwitch
        checked={settings.autoDownload}
        onChange={(value) => handleSettingChange('autoDownload', value)}
        label="Auto-download liked songs"
      />
      
      <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-xl p-4">
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0">
            <svg className="w-5 h-5 text-yellow-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <p className="text-sm text-yellow-800 dark:text-yellow-200">
              <strong>Current cache usage:</strong> 234 MB of {settings.cacheSize}
            </p>
          </div>
        </div>
      </div>
      
      <button className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-xl transition-colors duration-200">
        Clear Cache
      </button>
    </div>
  );

  const renderAccountSettings = () => (
    <div className="space-y-6">
      {authuser && (
        <div className="bg-slate-50 dark:bg-slate-700 rounded-xl p-6">
          <div className="flex items-center space-x-4">
            <img
              src={authuser.photoURL || '/default-avatar.png'}
              alt="Profile"
              className="w-16 h-16 rounded-full object-cover border-2 border-purple-200 dark:border-purple-600"
            />
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white">
                {authuser.displayName || 'User'}
              </h3>
              <p className="text-slate-600 dark:text-slate-400">
                {authuser.email}
              </p>
            </div>
          </div>
        </div>
      )}
      
      <div className="space-y-4">
        <NavLink
          to="/ProfileContainer/MyAccount"
          className="w-full bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-900 dark:text-white font-medium py-3 px-4 rounded-xl transition-colors duration-200 flex items-center justify-center"
        >
          View Profile
        </NavLink>
        
        <NavLink
          to="/ProfileContainer/AddProfile"
          className="w-full bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-900 dark:text-white font-medium py-3 px-4 rounded-xl transition-colors duration-200 flex items-center justify-center"
        >
          Edit Profile
        </NavLink>
        
        <NavLink
          to="/UploadPhoto"
          className="w-full bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-900 dark:text-white font-medium py-3 px-4 rounded-xl transition-colors duration-200 flex items-center justify-center"
        >
          Change Photo
        </NavLink>
      </div>
      
      <div className="border-t border-slate-200 dark:border-slate-600 pt-6">
        <button
          onClick={handleLogout}
          className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-3 px-4 rounded-xl transition-colors duration-200"
        >
          Sign Out
        </button>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case 'audio': return renderAudioSettings();
      case 'interface': return renderInterfaceSettings();
      case 'privacy': return renderPrivacySettings();
      case 'notifications': return renderNotificationSettings();
      case 'storage': return renderStorageSettings();
      case 'account': return renderAccountSettings();
      default: return renderAudioSettings();
    }
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent mb-4">
            Settings
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-lg">
            Customize your music experience
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="w-full lg:w-80">
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 p-6">
              <nav className="space-y-2">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-left transition-colors duration-200 ${
                      activeSection === section.id
                        ? 'bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    <span className="text-xl">{section.icon}</span>
                    <span className="font-medium">{section.name}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 p-8">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                  {sections.find(s => s.id === activeSection)?.name}
                </h2>
                
                {activeSection !== 'account' && (
                  <button
                    onClick={resetSettings}
                    className="text-slate-600 dark:text-slate-300 hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors duration-200"
                  >
                    Reset to Default
                  </button>
                )}
              </div>
              
              {renderContent()}
            </div>
          </div>
        </div>
      </div>

      {/* Custom Slider Styles */}
      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 16px;
          height: 16px;
          background: #8b5cf6;
          border-radius: 50%;
          cursor: pointer;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
          transition: all 0.2s ease;
        }
        
        .slider::-webkit-slider-thumb:hover {
          background: #7c3aed;
          transform: scale(1.1);
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
        }
        
        .slider::-moz-range-thumb {
          width: 16px;
          height: 16px;
          background: #8b5cf6;
          border-radius: 50%;
          border: none;
          cursor: pointer;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
          transition: all 0.2s ease;
        }
        
        .slider::-moz-range-thumb:hover {
          background: #7c3aed;
          transform: scale(1.1);
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
        }
      `}</style>
    </section>
  );
};

export default Settings;