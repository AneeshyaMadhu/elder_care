'use client';

import { Bell, CheckCircle2, AlertTriangle, CalendarDays } from 'lucide-react';

const notifications = [
  { title: 'Appointment reminder', detail: 'Your caregiver visit starts at 10:00 AM today.', type: 'info' },
  { title: 'Medication due', detail: 'Vitamin D supplement is due at 12:00 PM.', type: 'warning' },
  { title: 'Report ready', detail: 'Your latest weekly summary report is available.', type: 'success' },
];

export default function NotificationsPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-4xl font-black text-gray-900">Notifications</h1>
          <p className="text-gray-500 mt-2 max-w-2xl">Recent alerts and reminders from your care team and system updates.</p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-3xl bg-blue-600 px-6 py-3 text-xs font-black uppercase tracking-[0.18em] text-white shadow-lg shadow-blue-100 hover:bg-blue-700 transition">
          <Bell size={16} /> Mark all read
        </button>
      </div>

      <div className="rounded-[3rem] border border-gray-100 bg-white p-8 shadow-sm">
        <div className="space-y-4">
          {notifications.map((note) => (
            <div key={note.title} className="flex flex-col gap-4 rounded-3xl border border-gray-100 bg-gray-50 p-6 sm:flex-row sm:justify-between sm:items-center">
              <div className="flex items-center gap-4">
                <span className={`flex h-12 w-12 items-center justify-center rounded-3xl ${note.type === 'success' ? 'bg-green-50 text-green-600' : note.type === 'warning' ? 'bg-orange-50 text-orange-600' : 'bg-blue-50 text-blue-600'}`}>
                  {note.type === 'success' ? <CheckCircle2 size={20} /> : note.type === 'warning' ? <AlertTriangle size={20} /> : <CalendarDays size={20} />}
                </span>
                <div>
                  <p className="text-lg font-black text-gray-900">{note.title}</p>
                  <p className="text-sm text-gray-500">{note.detail}</p>
                </div>
              </div>
              <span className="rounded-full bg-white px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-gray-500 border border-gray-200">{note.type}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
