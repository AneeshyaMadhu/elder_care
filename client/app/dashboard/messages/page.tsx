'use client';

import { MessageSquare, User, Clock, CheckCircle2 } from 'lucide-react';

const threads = [
  { sender: 'Caregiver Asha', preview: 'I have updated the care notes for tomorrow.', time: '09:15 AM', unread: true },
  { sender: 'Dr. Mehta', preview: 'Please confirm the medication adjustment.', time: 'Yesterday', unread: false },
  { sender: 'Family', preview: 'How did the appointment go today?', time: 'Jun 30', unread: false },
];

export default function MessagesPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-4xl font-black text-gray-900">Messages</h1>
          <p className="text-gray-500 mt-2 max-w-2xl">A quick inbox for care team updates and patient support conversations.</p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-3xl bg-purple-600 px-6 py-3 text-xs font-black uppercase tracking-[0.18em] text-white shadow-lg shadow-purple-100 hover:bg-purple-700 transition">
          <MessageSquare size={16} /> New message
        </button>
      </div>

      <div className="rounded-[3rem] border border-gray-100 bg-white p-8 shadow-sm">
        <div className="grid gap-4">
          {threads.map((thread) => (
            <div key={thread.sender} className="flex flex-col gap-3 rounded-3xl border border-gray-100 bg-gray-50 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-indigo-50 text-indigo-600">
                  <User size={20} />
                </div>
                <div>
                  <p className="text-lg font-black text-gray-900">{thread.sender}</p>
                  <p className="text-sm text-gray-500">{thread.preview}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-500">
                <Clock size={14} /> {thread.time}
                {thread.unread ? (
                  <span className="rounded-full bg-purple-600 px-3 py-1 text-white text-[10px] font-black uppercase tracking-[0.2em]">New</span>
                ) : (
                  <CheckCircle2 size={14} className="text-green-600" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
