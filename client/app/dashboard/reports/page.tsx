'use client';

import { TrendingUp, FilePieChart, Download, Clock } from 'lucide-react';

const reports = [
  { title: 'Weekly health summary', date: 'Jul 1, 2026', status: 'Ready to download' },
  { title: 'Caregiver performance', date: 'Jun 26, 2026', status: 'Review available' },
  { title: 'Medication adherence', date: 'Jun 22, 2026', status: 'Pending' },
];

export default function ReportsPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-4xl font-black text-gray-900">Reports</h1>
          <p className="text-gray-500 mt-2 max-w-2xl">Access summary reports for health metrics, care quality, and medication adherence.</p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-3xl bg-blue-600 px-6 py-3 text-xs font-black uppercase tracking-[0.18em] text-white shadow-lg shadow-blue-100 hover:bg-blue-700 transition">
          <Download size={16} /> Download All
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {[
          { label: 'Total reports', value: '12', icon: FilePieChart },
          { label: 'Recent update', value: '2 hours ago', icon: Clock },
          { label: 'Health trend', value: 'Stable', icon: TrendingUp },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="rounded-[2rem] border border-gray-100 bg-white p-8 shadow-sm">
              <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-blue-50 text-blue-600 mb-4">
                <Icon size={22} />
              </div>
              <p className="text-sm uppercase tracking-[0.2em] text-gray-400">{stat.label}</p>
              <p className="mt-3 text-3xl font-black text-gray-900">{stat.value}</p>
            </div>
          );
        })}
      </div>

      <div className="rounded-[3rem] border border-gray-100 bg-white p-8 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-black text-gray-900">Latest reports</h2>
            <p className="text-sm text-gray-500">Quick view of the latest care insights and action items.</p>
          </div>
          <span className="rounded-full bg-purple-50 px-4 py-2 text-sm font-black uppercase tracking-[0.18em] text-purple-700">3 new</span>
        </div>

        <div className="mt-8 space-y-4">
          {reports.map((report) => (
            <div key={report.title} className="flex flex-col gap-3 rounded-3xl border border-gray-100 bg-gray-50 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-black text-gray-900">{report.title}</p>
                <p className="text-sm text-gray-500">{report.date}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-white px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-gray-500 border border-gray-200">{report.status}</span>
                <button className="rounded-3xl bg-blue-600 px-5 py-2 text-xs font-black uppercase tracking-[0.2em] text-white hover:bg-blue-700 transition">
                  View
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
