'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/store/AuthContext';
import { getMyBookings, updateBookingStatus } from '@/services/booking.service';
import Link from 'next/link';

// Using a namespace import to prevent "ReferenceError: Icon is not defined" in Next.js 16/Turbopack
import * as Lucide from 'lucide-react';

export default function SchedulePage() {
  const { user, loading: authLoading } = useAuth();
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'today' | 'upcoming' | 'past'>('today');
  const [connectionError, setConnectionError] = useState(false);

  const fetchSchedule = async () => {
    try {
      setConnectionError(false);
      const response = await getMyBookings();
      if (response && response.success) {
        setBookings(response.data || []);
      }
    } catch (error) {
      console.error("Schedule Load Error:", error);
      setConnectionError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authLoading) return;

    if (user) {
      setLoading(true);
      fetchSchedule();
    } else {
      setBookings([]);
      setLoading(false);
      setConnectionError(false);
    }
  }, [user, authLoading]);

  const handleComplete = async (id: string) => {
    if (!window.confirm("Mark this care session as completed?")) return;
    try {
      const res = await updateBookingStatus(id, 'completed');
      if (res && res.success) {
        await fetchSchedule();
      }
    } catch (error) {
      alert("Error: Could not update status. Please ensure the server is running.");
    }
  };

  const todayDate = new Date();
  const todayStr = todayDate.toDateString();
  
  const filteredBookings = (bookings || []).filter(b => {
    if (!b.schedule?.startDate) return false;
    const bDate = new Date(b.schedule.startDate).toDateString();
    const isFuture = new Date(b.schedule.startDate) > todayDate && bDate !== todayStr;
    
    if (filter === 'today') {
        return bDate === todayStr && b.status !== 'completed' && b.status !== 'cancelled';
    }
    if (filter === 'upcoming') {
        return isFuture && bDate !== todayStr && b.status !== 'completed';
    }
    if (filter === 'past') {
        return b.status === 'completed' || (!isFuture && bDate !== todayStr);
    }
    return true;
  });

  if (loading) {
    return (
      <div className="flex justify-center items-center py-40">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  if (connectionError) {
    return (
      <div className="max-w-2xl mx-auto my-20 p-12 bg-white rounded-[3rem] border-2 border-red-50 text-center shadow-xl shadow-red-50">
        <Lucide.AlertCircle size={48} className="text-red-500 mx-auto mb-4" />
        <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tight">Network Error</h2>
        <p className="text-gray-500 mt-2 font-medium">We couldn't connect to the server. Please ensure the backend is running.</p>
        <button onClick={fetchSchedule} className="mt-6 bg-purple-600 text-white px-10 py-4 rounded-2xl font-black uppercase text-xs tracking-widest shadow-lg shadow-purple-200">Retry Connection</button>
      </div>
    );
  }

  return (
    <div className="space-y-10 pb-20 animate-in fade-in duration-700">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">Care Agenda</h1>
          <p className="text-gray-500 font-medium mt-2 max-w-md">Your roadmap for daily patient visits, medical sessions, and treatment plans.</p>
        </div>
        
        <div className="flex bg-gray-100 p-1.5 rounded-2xl w-fit shadow-inner">
          {(['today', 'upcoming', 'past'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                filter === t 
                ? 'bg-white text-purple-600 shadow-md transform scale-105' 
                : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Mini Calendar Strip */}
      <div className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-sm flex items-center justify-between overflow-hidden">
        <div className="flex items-center gap-6 overflow-x-auto no-scrollbar">
           <button className="h-10 w-10 shrink-0 rounded-xl hover:bg-gray-50 flex items-center justify-center text-gray-300"><Lucide.ChevronLeft size={24}/></button>
           <div className="flex gap-4">
              {[...Array(7)].map((_, i) => {
                const d = new Date();
                d.setDate(d.getDate() + i - 1);
                const isToday = d.toDateString() === todayStr;
                return (
                  <div key={i} className={`flex flex-col items-center justify-center min-w-[65px] h-24 rounded-[1.8rem] border-2 transition-all ${isToday ? 'bg-purple-600 border-purple-600 text-white shadow-xl shadow-purple-200 ring-4 ring-purple-50' : 'bg-white border-gray-50 text-gray-400 hover:border-purple-100'}`}>
                    <span className="text-[10px] font-black uppercase mb-1">{d.toLocaleDateString(undefined, {weekday: 'short'})}</span>
                    <span className="text-xl font-black">{d.getDate()}</span>
                  </div>
                )
              })}
           </div>
           <button className="h-10 w-10 shrink-0 rounded-xl hover:bg-gray-50 flex items-center justify-center text-gray-300"><Lucide.ChevronRight size={24}/></button>
        </div>
        <div className="hidden lg:block">
            <button className="bg-purple-50 text-purple-600 px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center gap-3 border border-purple-100 hover:bg-purple-100 transition-all">
            <Lucide.Calendar size={18} /> Detailed Calendar
            </button>
        </div>
      </div>

      {/* Timeline Section */}
      <div className="space-y-8 relative before:absolute before:left-8 before:top-4 before:bottom-4 before:w-1 before:bg-gray-50">
        {filteredBookings.length > 0 ? (
          filteredBookings.map((b) => (
            <div key={b._id} className="relative pl-24 group">
              {/* Timeline Indicator */}
              <div className={`absolute left-[26px] top-10 h-5 w-5 rounded-full border-[5px] border-white z-10 transition-all group-hover:scale-125 shadow-sm ${
                b.status === 'accepted' ? 'bg-purple-500' : b.status === 'completed' ? 'bg-green-500' : 'bg-orange-500'
              }`} />
              
              <div className="bg-white p-8 rounded-[3.5rem] border border-gray-50 shadow-sm flex flex-col xl:flex-row items-center justify-between gap-8 group-hover:border-purple-200 transition-all hover:shadow-xl hover:shadow-purple-50/20">
                <div className="flex flex-col md:flex-row items-center gap-8 flex-1 w-full">
                  {/* Time Block */}
                  <div className="text-center min-w-[120px] bg-gray-50 px-5 py-4 rounded-3xl border border-gray-100">
                    <p className="text-xl font-black text-gray-900 uppercase">{b.schedule?.timeslot?.split('(')[0]?.trim() || 'Session'}</p>
                    <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mt-1">Start Time</p>
                  </div>
                  
                  <div className="flex items-center gap-6">
                    <div className="h-16 w-16 bg-purple-50 text-purple-600 rounded-[1.5rem] flex items-center justify-center font-black text-2xl border-4 border-white shadow-sm transition-transform group-hover:rotate-6 uppercase">
                      {b.patientId?.fullName?.charAt(0) || 'P'}
                    </div>
                    <div className="flex-grow">
                      <div className="flex items-center gap-3">
                        <h3 className="text-2xl font-black text-gray-900 tracking-tight">{b.patientId?.fullName || 'Patient Name'}</h3>
                        <span className="bg-blue-50 text-blue-600 text-[9px] font-black uppercase px-2 py-1 rounded-lg border border-blue-100">
                            {b.serviceId?.name || 'General Care'}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-4 mt-2 text-gray-400 font-bold text-xs">
                        <span className="flex items-center gap-1.5"><Lucide.MapPin size={14} className="text-red-400"/> {b.patientId?.address || 'Address provided in details'}</span>
                        <span className="flex items-center gap-1.5"><Lucide.Clock size={14} className="text-blue-400"/> {b.schedule?.timeslot?.includes('(') ? b.schedule.timeslot.split('(')[1].replace(')', '') : 'Scheduled Visit'}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions Section */}
                <div className="flex items-center gap-4 w-full xl:w-auto justify-end">
                  <div className="flex gap-2">
                    <button className="h-14 w-14 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 hover:text-purple-600 hover:bg-purple-50 transition-all border border-transparent hover:border-purple-100">
                        <Lucide.Phone size={20} />
                    </button>
                    <button className="h-14 w-14 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 hover:text-purple-600 transition-all border border-transparent hover:border-purple-100">
                        <Lucide.User size={20} />
                    </button>
                  </div>
                  
                  {b.status === 'accepted' && (
                    <button 
                      onClick={() => handleComplete(b._id)}
                      className="bg-purple-600 text-white px-10 py-4 rounded-[1.8rem] font-black text-xs uppercase tracking-[0.15em] hover:bg-purple-700 transition-all shadow-xl shadow-purple-100 active:scale-95"
                    >
                      Complete visit
                    </button>
                  )}
                  
                  {b.status === 'completed' && (
                    <div className="flex items-center gap-3 text-green-600 font-black text-xs uppercase bg-green-50 px-8 py-4 rounded-[1.8rem] border-2 border-green-100">
                      <Lucide.CheckCircle2 size={18} /> Finished
                    </div>
                  )}

                  <button className="h-14 w-14 bg-white border-2 border-gray-50 rounded-2xl flex items-center justify-center text-gray-200 hover:text-gray-600 transition-all">
                    <Lucide.MoreHorizontal size={24} />
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-white rounded-[4rem] border-2 border-dashed border-gray-100 py-32 text-center ml-24 flex flex-col items-center">
            <div className="h-24 w-24 bg-gray-50 text-gray-200 rounded-full flex items-center justify-center mb-8">
              <Lucide.Calendar size={40} />
            </div>
            <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tight">Your agenda is clear</h3>
            <p className="text-gray-400 font-medium max-w-xs mt-2">No tasks found for "{filter}". Enjoy your break or check other days.</p>
          </div>
        )}
      </div>

      {/* Emergency Section */}
      <div className="bg-red-50 p-10 rounded-[3.5rem] border border-red-100 flex flex-col md:flex-row items-center justify-between gap-6 ml-24">
         <div className="flex items-center gap-6">
            <div className="h-16 w-16 bg-red-600 text-white rounded-[1.5rem] flex items-center justify-center shadow-xl shadow-red-200 animate-pulse">
               <Lucide.AlertCircle size={32} />
            </div>
            <div>
               <h4 className="text-xl font-black text-red-900 uppercase tracking-tight">Clinical Emergency?</h4>
               <p className="text-red-700/70 font-bold text-sm">Access the priority hospital directory and ambulance contacts immediately.</p>
            </div>
         </div>
         <Link href="/dashboard/hospitals" className="bg-red-600 text-white px-10 py-4 rounded-[1.5rem] font-black text-xs uppercase tracking-widest hover:bg-red-700 transition shadow-lg shadow-red-100">
            Emergency contacts
         </Link>
      </div>
    </div>
  );
}
