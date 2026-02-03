"use client";

import { useState } from "react";
import Sidebar from "@/app/Siderbar/page";
import { Auth0Provider } from "@auth0/nextjs-auth0/client";

interface Setting {
  id: number;
  label: string;
  description: string;
  enabled: boolean;
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<Setting[]>([
    {
      id: 1,
      label: "Email Notifications",
      description: "Receive email notifications for important updates",
      enabled: true,
    },
    {
      id: 2,
      label: "SMS Alerts",
      description: "Get SMS alerts for critical events",
      enabled: false,
    },
    {
      id: 3,
      label: "Push Notifications",
      description: "Receive push notifications on your device",
      enabled: false,
    },
  ]);

  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const toggleSetting = (id: number) => {
    setSettings((prev) =>
      prev.map((setting) =>
        setting.id === id ? { ...setting, enabled: !setting.enabled } : setting
      )
    );
  };

  const handleSaveChanges = (section: string) => {
    setNotification({ message: `${section} saved successfully!`, type: 'success' });
    setTimeout(() => setNotification(null), 3000); // Auto-dismiss after 3 seconds
  };

  return (
    <div className="main flex h-screen">
      <Auth0Provider>
        <Sidebar />
      </Auth0Provider>

      <div className="dashboard w-4/5 bg-gray-100 text-gray-800 overflow-y-auto">
        {/* Notification Toast */}
        {notification && (
          <div className={`fixed top-4 right-4 px-6 py-4 rounded-lg shadow-lg text-white font-semibold z-50 animate-slide-in ${
            notification.type === 'success' ? 'bg-green-500' : 'bg-red-500'
          }`}>
            {notification.message}
          </div>
        )}

        <div className="w-full p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
            <p className="text-gray-600 mt-1">Manage your preferences and notifications</p>
          </div>

          {/* Settings Card */}
          <div className="bg-white rounded-2xl shadow-lg p-8 max-w-2xl">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900">Notification Settings</h2>
              <p className="text-gray-600 text-sm mt-2">
                Control how you receive updates and notifications
              </p>
            </div>

            {/* Settings List */}
            <div className="space-y-6">
              {settings.map((setting) => (
                <div
                  key={setting.id}
                  className="flex items-center justify-between py-4 border-b border-gray-200 last:border-b-0"
                >
                  {/* Left - Label and Description */}
                  <div className="flex-1 pr-6">
                    <p className="text-lg font-semibold text-gray-900">{setting.label}</p>
                    <p className="text-sm text-gray-600 mt-1">{setting.description}</p>
                  </div>

                  {/* Right - Toggle Switch */}
                  <div className="flex-shrink-0">
                    <button
                      onClick={() => toggleSetting(setting.id)}
                      className={`relative inline-flex h-8 w-16 items-center rounded-full transition-colors ${
                        setting.enabled ? "bg-orange-500" : "bg-gray-300"
                      }`}
                    >
                      <span
                        className={`inline-block h-6 w-6 transform rounded-full bg-white shadow-lg transition-transform ${
                          setting.enabled ? "translate-x-9" : "translate-x-1"
                        }`}
                      />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Save Button */}
            <div className="mt-8 flex gap-4">
              <button 
                onClick={() => handleSaveChanges('Notification Settings')}
                className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition duration-300">
                Save Changes
              </button>
              <button className="px-6 py-3 bg-gray-200 text-gray-900 font-semibold rounded-lg hover:bg-gray-300 transition duration-300">
                Cancel
              </button>
            </div>
          </div>

          {/* Additional Settings Section */}
          <div className="bg-white rounded-2xl shadow-lg p-8 max-w-2xl mt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Privacy Settings</h2>

            <div className="space-y-6">
              <div className="flex items-center justify-between py-4 border-b border-gray-200">
                <div className="flex-1 pr-6">
                  <p className="text-lg font-semibold text-gray-900">Data Privacy</p>
                  <p className="text-sm text-gray-600 mt-1">
                    Control your personal data visibility
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <button className="relative inline-flex h-8 w-16 items-center rounded-full bg-gray-300 transition-colors">
                    <span className="inline-block h-6 w-6 transform rounded-full bg-white shadow-lg translate-x-1" />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between py-4 border-b border-gray-200">
                <div className="flex-1 pr-6">
                  <p className="text-lg font-semibold text-gray-900">Two-Factor Authentication</p>
                  <p className="text-sm text-gray-600 mt-1">
                    Add extra security to your account
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <button className="relative inline-flex h-8 w-16 items-center rounded-full bg-gray-300 transition-colors">
                    <span className="inline-block h-6 w-6 transform rounded-full bg-white shadow-lg translate-x-1" />
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-8 flex gap-4">
              <button 
                onClick={() => handleSaveChanges('Privacy Settings')}
                className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition duration-300">
                Save Changes
              </button>
              <button className="px-6 py-3 bg-gray-200 text-gray-900 font-semibold rounded-lg hover:bg-gray-300 transition duration-300">
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
