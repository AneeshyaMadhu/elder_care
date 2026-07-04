'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/store/AuthContext';
import { getMyBookings } from '@/services/booking.service';
import { getPatients } from '@/services/patient.service';

import { 
  Bell,
  Calendar, 
  Clock, 
  CheckCircle2, 
  TrendingUp, 
  Star, 
  MessageSquare, 
  Users, 
  Wallet,
  ShieldCheck,
  ChevronRight,
  MoreVertical,
  Pill,
  Activity,
  FileText,
  MapPin,
  Heart,
  AlertTriangle
} from 'lucide-react';

export default function DashboardOverview() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [serverError, setServerError] = useState(false);
  const [data, setData] = useState<any>({
    bookings: [],
    patients: [],
    stats: { active: 0, completed: 0, totalPatients: 0, revenue: 0 }
  });

  useEffect(() => {
    const loadDashboard = async () => {
      if (!user) return;
      try {
        const [bookingsRes, patientsRes] = await Promise.all([
          getMyBookings().catch(() => ({ data: [] })),
          user.role === 'family' ? getPatients().catch(() => ({ data: [] })) : Promise.resolve({ data: [] })
        ]);

        const bookings = bookingsRes?.data || [];
        const patients = patientsRes?.data || [];

        setData({
          bookings,
          patients,
          stats: {
            active: bookings.filter((b: any) => b.status === 'accepted' || b.status === 'pending').length,
            completed: bookings.filter((b: any) => b.status === 'completed').length,
            totalPatients: user.role === 'family' ? patients.length : new Set(bookings.map((b: any) => b.patientId?._id)).size,
            revenue: bookings.reduce((sum: number, b: any) => b.status === 'completed' ? sum + (b.totalAmount || 0) : sum, 0)
          }
        });
        setServerError(false);
      } catch (err) {
        console.error("Dashboard Load Error:", err);
        setServerError(true);
      } finally {
        setLoading(false);
      }
    };
    loadDashboard();
  }, [user]);

  if (loading) return (
    <div className="flex justify-center items-center h-[60vh]">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  );

  if (serverError) return (
    <div className="flex flex-col items-center justify-center h-[60vh] space-y-4">
       <AlertTriangle size={48} className="text-orange-500" />
       <h2 className="text-2xl font-black text-gray-900">Connection Error</h2>
       <p className="text-gray-500 max-w-xs text-center font-medium">We couldn't reach the server. Please check your internet or if the backend is running.</p>
       <button onClick={() => window.location.reload()} className="bg-blue-600 text-white px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-700 transition">Retry</button>
    </div>
  );

  const isCaregiver = user?.role === 'caregiver';

  if (isCaregiver) {
    const todayStr = new Date().toDateString();
    const todaysTasks = data.bookings.filter((b: any) => 
      new Date(b.schedule?.startDate).toDateString() === todayStr && b.status === 'accepted'
    ).slice(0, 3);

    return (
      <div className="space-y-8 animate-in fade-in duration-500 pb-10">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight flex flex-wrap items-center gap-3">
              Welcome back, {user?.fullName}
              <span className="bg-purple-100 text-purple-600 text-[10px] font-black uppercase px-2 py-1 rounded-lg flex items-center gap-1">
                <ShieldCheck size={12} /> Verified Caregiver
              </span>
            </h1>
            <p className="text-gray-500 font-medium mt-1">Providing quality care with <Heart size={14} className="inline text-red-500 fill-red-500" /></p>
          </div>
          <div className="flex items-center gap-4">
            <button className="h-10 w-10 bg-white border border-gray-100 rounded-xl flex items-center justify-center shadow-sm text-gray-400 hover:text-purple-600 transition-colors">
              <Bell size={20} />
            </button>
            <div className="h-10 w-10 bg-purple-600 rounded-xl flex items-center justify-center text-white font-black uppercase shadow-lg shadow-purple-200">
              {user?.fullName?.charAt(0)}
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: "Today's Bookings", val: todaysTasks.length, icon: Calendar, color: "text-purple-600", bg: "bg-purple-50" },
            { label: "Pending Requests", val: data.bookings.filter((b:any) => b.status === 'pending').length, icon: Clock, color: "text-blue-600", bg: "bg-blue-50" },
            { label: "Completed", val: data.stats.completed, icon: CheckCircle2, color: "text-green-600", bg: "bg-green-50" },
            { label: "Total Earnings", val: `₹${data.stats.revenue.toLocaleString()}`, icon: Wallet, color: "text-indigo-600", bg: "bg-indigo-50" },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div key={i} className="bg-white p-6 rounded-[2rem] border border-gray-50 shadow-sm group hover:shadow-md transition-all">
                <div className={`${stat.bg} ${stat.color} w-12 h-12 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon size={24} />
                </div>
                <p className="text-gray-400 text-[10px] font-black uppercase tracking-[0.2em]">{stat.label}</p>
                <p className="text-2xl font-black text-gray-900 mt-1">{stat.val}</p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-black text-gray-900">Today's Schedule</h2>
              <Link href="/dashboard/schedule" className="text-purple-600 text-xs font-black uppercase tracking-wider">View all</Link>
            </div>
            <div className="space-y-4">
              {todaysTasks.length > 0 ? (
                todaysTasks.map((item: any, i: number) => (
                  <div key={i} className="bg-white p-6 rounded-3xl border border-gray-50 shadow-sm flex items-center justify-between group hover:border-purple-100 transition-colors">
                    <div className="flex items-center gap-6">
                      <div className="text-center min-w-[80px]">
                        <p className="text-[10px] font-black text-gray-900">{item.schedule?.timeslot?.split('(')[0] || '09:00 AM'}</p>
                      </div>
                      <div className="h-10 w-1 rounded-full bg-gray-100 group-hover:bg-purple-200" />
                      <div>
                        <h4 className="font-bold text-gray-900">{item.patientId?.fullName || 'Patient Name'}</h4>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{item.serviceId?.name}</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-black uppercase px-3 py-1.5 rounded-xl border bg-green-50 text-green-600 border-green-100">
                      Confirmed
                    </span>
                  </div>
                ))
              ) : (
                <div className="bg-gray-50 p-10 rounded-3xl text-center text-gray-400 font-bold border border-dashed border-gray-200">
                  No appointments scheduled for today.
                </div>
              )}
              <Link href="/dashboard/schedule" className="block w-full text-center py-4 bg-purple-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] shadow-lg shadow-purple-100 hover:bg-purple-700 transition">
                View Full Schedule
              </Link>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-xl font-black text-gray-900">Earnings Overview</h2>
            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-50 shadow-sm">
              <h3 className="text-3xl font-black text-gray-900">₹{data.stats.revenue.toLocaleString()}</h3>
              <div className="flex items-center gap-2 mt-4 text-green-600">
                <div className="bg-green-50 p-1 rounded-lg"><TrendingUp size={14} /></div>
                <span className="text-[10px] font-black">18% from last month</span>
              </div>
              <div className="h-40 flex items-end gap-2 px-2 mt-6">
                {[40, 70, 45, 90, 65, 80, 100].map((h, i) => (
                  <div key={i} className="flex-1 bg-purple-50 rounded-t-lg relative">
                    <div className="absolute bottom-0 left-0 right-0 bg-purple-600 rounded-t-lg transition-all duration-700" style={{ height: `${h}%` }} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- FAMILY / PATIENT VIEW ---
  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-10">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight flex flex-wrap items-center gap-3">
            Hello, {user?.fullName} 👋
          </h1>
          <p className="text-gray-500 font-medium mt-1">We are here to care for you <Heart size={14} className="inline text-green-600 fill-green-600" /></p>
        </div>
        <div className="flex items-center gap-4">
          <button className="h-10 w-10 bg-white border border-gray-100 rounded-xl flex items-center justify-center shadow-sm text-gray-400 hover:text-green-600 transition-colors">
            <Bell size={20} />
          </button>
          <div className="h-10 w-10 bg-green-600 rounded-xl flex items-center justify-center text-white font-black uppercase shadow-lg shadow-green-200">
            {user?.fullName?.charAt(0)}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Active Care", val: data.stats.active, icon: Calendar, color: "text-green-600", bg: "bg-green-50" },
          { label: "Care Plan", val: "1", icon: FileText, color: "text-blue-600", bg: "bg-blue-50" },
          { label: "Medications", val: "3", icon: Pill, color: "text-orange-600", bg: "bg-orange-50" },
          { label: "Health Score", val: "85%", icon: Activity, color: "text-red-500", bg: "bg-red-50" },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="bg-white p-6 rounded-[2rem] border border-gray-50 shadow-sm group hover:shadow-md transition-all">
              <div className={`${stat.bg} ${stat.color} w-12 h-12 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <Icon size={24} />
              </div>
              <p className="text-gray-400 text-[10px] font-black uppercase tracking-[0.2em]">{stat.label}</p>
              <p className="text-2xl font-black text-gray-900 mt-1">{stat.val}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-black text-gray-900">Recent Assignments</h2>
          <div className="space-y-4">
            {data.bookings.length > 0 ? (
              data.bookings.slice(0, 3).map((b: any) => (
                <div key={b._id} className="bg-white p-6 rounded-3xl border border-gray-50 shadow-sm flex items-center justify-between">
                   <div className="flex items-center gap-4">
                      <div className="h-12 w-12 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center font-black">
                        {b.caregiverId?.userId?.fullName?.charAt(0) || 'C'}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900">{b.caregiverId?.userId?.fullName || 'Assigning...'}</h4>
                        <p className="text-[10px] text-gray-400 font-bold uppercase">{b.serviceId?.name}</p>
                      </div>
                   </div>
                   <span className={`text-[10px] px-3 py-1.5 rounded-xl font-black uppercase border ${b.status === 'accepted' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                    {b.status}
                   </span>
                </div>
              ))
            ) : (
              <div className="bg-gray-50 p-10 rounded-3xl text-center text-gray-400 font-bold border border-dashed">
                No care history found yet.
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-xl font-black text-gray-900">Care Progress</h2>
          <div className="bg-white p-8 rounded-[3rem] border border-gray-50 shadow-sm text-center">
             <div className="relative w-40 h-40 mx-auto mb-6 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="80" cy="80" r="70" fill="transparent" stroke="#f0fdf4" strokeWidth="12" />
                  <circle cx="80" cy="80" r="70" fill="transparent" stroke="#22c55e" strokeWidth="12" strokeDasharray="440" strokeDashoffset="110" strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-black text-gray-900">75%</span>
                </div>
             </div>
             <h3 className="text-lg font-black text-gray-900">Weekly Goal</h3>
             <p className="text-xs font-bold text-gray-400 mt-2">Almost there! 2 sessions left.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
