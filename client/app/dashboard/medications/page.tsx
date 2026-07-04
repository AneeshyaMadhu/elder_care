'use client';

import { Pill, Clock3, PlusCircle, CheckCircle2 } from 'lucide-react';

const medications = [
  { name: 'Blood pressure tablet', dose: '10 mg', time: '08:00 AM', status: 'Taken' },
  { name: 'Vitamin D supplement', dose: '1000 IU', time: '12:00 PM', status: 'Due' },
  { name: 'Pain relief gel', dose: 'Apply topically', time: '08:00 PM', status: 'Pending' },
];

export default function MedicationsPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-4xl font-black text-gray-900">Medications</h1>
          <p className="text-gray-500 mt-2 max-w-2xl">Manage your current prescriptions, dose times, and daily reminders.</p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-3xl bg-green-600 px-6 py-3 text-xs font-black uppercase tracking-[0.18em] text-white shadow-lg shadow-green-100 hover:bg-green-700 transition">
          <PlusCircle size={16} /> Add Medication
        </button>
      </div>

      <div className="rounded-[3rem] border border-gray-100 bg-white p-8 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-black text-gray-900">Today&apos;s schedule</h2>
            <p className="text-sm text-gray-500">Keep track of medicines that need to be taken today.</p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-4 py-2 text-sm font-black uppercase tracking-[0.18em] text-indigo-700">
            <Clock3 size={16} /> 3 reminders
          </div>
        </div>

        <div className="mt-8 grid gap-4">
          {medications.map((item) => (
            <div key={item.name} className="flex flex-col gap-4 rounded-3xl border border-gray-100 bg-gray-50 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-lg font-black text-gray-900">{item.name}</p>
                <p className="mt-1 text-sm text-gray-500">{item.dose} • {item.time}</p>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-white ${item.status === 'Taken' ? 'bg-green-600' : item.status === 'Due' ? 'bg-orange-600' : 'bg-gray-500'}">
                <CheckCircle2 size={14} /> {item.status}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
