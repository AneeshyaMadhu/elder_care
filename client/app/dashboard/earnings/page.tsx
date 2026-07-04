'use client';

import { Wallet, TrendingUp, BarChart3, CalendarDays } from 'lucide-react';

const earningHighlights = [
  { title: 'Total earned', value: '₹24,500', icon: Wallet, color: 'bg-indigo-50 text-indigo-700' },
  { title: 'This month', value: '₹7,400', icon: TrendingUp, color: 'bg-green-50 text-green-700' },
  { title: 'Pending payments', value: '₹1,200', icon: BarChart3, color: 'bg-orange-50 text-orange-700' },
];

const earningsHistory = [
  { period: 'June 2026', amount: '₹7,400' },
  { period: 'May 2026', amount: '₹6,900' },
  { period: 'April 2026', amount: '₹5,800' },
];

export default function EarningsPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-4xl font-black text-gray-900">Earnings</h1>
          <p className="text-gray-500 mt-2 max-w-2xl">Track your earnings, pending payouts, and monthly revenue at a glance.</p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-3xl bg-green-600 px-6 py-3 text-xs font-black uppercase tracking-[0.18em] text-white shadow-lg shadow-green-100 hover:bg-green-700 transition">
          <CalendarDays size={16} /> View Payouts
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {earningHighlights.map((highlight) => {
          const Icon = highlight.icon;
          return (
            <div key={highlight.title} className="rounded-[2rem] border border-gray-100 bg-white p-8 shadow-sm">
              <div className={`flex h-14 w-14 items-center justify-center rounded-3xl ${highlight.color} mb-4`}>
                <Icon size={22} />
              </div>
              <p className="text-sm uppercase tracking-[0.2em] text-gray-400">{highlight.title}</p>
              <p className="mt-3 text-3xl font-black text-gray-900">{highlight.value}</p>
            </div>
          );
        })}
      </div>

      <div className="rounded-[3rem] border border-gray-100 bg-white p-8 shadow-sm">
        <h2 className="text-2xl font-black text-gray-900">Revenue history</h2>
        <div className="mt-8 space-y-4">
          {earningsHistory.map((item) => (
            <div key={item.period} className="flex items-center justify-between rounded-3xl border border-gray-100 bg-gray-50 p-5">
              <p className="font-black text-gray-900">{item.period}</p>
              <p className="text-gray-500">{item.amount}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
