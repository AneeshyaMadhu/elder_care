'use client';

import { Phone, MapPin, ShieldAlert, Hospital, Link2 } from 'lucide-react';

const emergencyContacts = [
  { label: 'Hospital emergency line', value: '+91 98765 43210', icon: Hospital },
  { label: 'Nearest ambulance', value: '+91 91234 56789', icon: Phone },
  { label: 'Primary care coordinator', value: 'Asha Patel', icon: ShieldAlert },
];

export default function EmergencyPage() {
  return (
    <div className="space-y-8">
      <div className="rounded-[3rem] border border-red-100 bg-red-50 p-8 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-4xl font-black text-red-900">Emergency Support</h1>
            <p className="text-red-700 mt-2 max-w-2xl">Quick access to emergency hospitals, ambulance numbers and urgent care contacts.</p>
          </div>
          <button className="inline-flex items-center gap-2 rounded-3xl bg-white px-6 py-3 text-xs font-black uppercase tracking-[0.18em] text-red-700 shadow-sm border border-red-200 hover:bg-red-50 transition">
            <Link2 size={16} /> Emergency protocol
          </button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {emergencyContacts.map((contact) => {
          const Icon = contact.icon;
          return (
            <div key={contact.label} className="rounded-[2rem] border border-gray-100 bg-white p-8 shadow-sm">
              <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-red-100 text-red-700 mb-4">
                <Icon size={22} />
              </div>
              <p className="text-sm uppercase tracking-[0.2em] text-gray-400">{contact.label}</p>
              <p className="mt-3 text-lg font-black text-gray-900">{contact.value}</p>
            </div>
          );
        })}
      </div>

      <div className="rounded-[3rem] border border-gray-100 bg-white p-8 shadow-sm">
        <h2 className="text-2xl font-black text-gray-900">Emergency plan</h2>
        <p className="mt-3 text-sm text-gray-500">Follow these steps if a medical emergency occurs.</p>
        <ol className="mt-6 space-y-4 text-sm text-gray-600">
          <li>1. Call the nearest ambulance immediately.</li>
          <li>2. Notify the primary care coordinator or family contact.</li>
          <li>3. Keep the patient calm and follow first aid instructions until help arrives.</li>
        </ol>
      </div>
    </div>
  );
}
