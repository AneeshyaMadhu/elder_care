'use client';

import { UserCircle2, Lock, Bell, Key, Palette, LogOut } from 'lucide-react';

const settingsSections = [
  { title: 'Personal information', description: 'Update your name, email, and contact details.', icon: UserCircle2 },
  { title: 'Security', description: 'Change password and enable extra account protection.', icon: Lock },
  { title: 'Notifications', description: 'Manage care alerts, reminders, and promotional messages.', icon: Bell },
  { title: 'Privacy', description: 'Control what data you share with caregivers and providers.', icon: Key },
  { title: 'Appearance', description: 'Switch themes and customize your dashboard layout.', icon: Palette },
];

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-4xl font-black text-gray-900">Settings</h1>
          <p className="text-gray-500 mt-2 max-w-2xl">Tweak your account preferences and control notifications from your care network.</p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-3xl bg-gray-900 px-6 py-3 text-xs font-black uppercase tracking-[0.18em] text-white shadow-lg shadow-gray-200 hover:bg-gray-800 transition">
          <LogOut size={16} /> Sign out
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {settingsSections.map((section) => {
          const Icon = section.icon;
          return (
            <div key={section.title} className="rounded-[2rem] border border-gray-100 bg-white p-8 shadow-sm hover:shadow-md transition">
              <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-slate-50 text-slate-700 mb-4">
                <Icon size={22} />
              </div>
              <h2 className="text-xl font-black text-gray-900">{section.title}</h2>
              <p className="mt-3 text-sm text-gray-500">{section.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
