'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/store/AuthContext';
import { getMyBookings, updateBookingStatus } from '@/services/booking.service';
import { Star, MessageSquare, Clock, ShieldCheck, CheckCircle2, XCircle, Phone, AlertTriangle, Hospital, MapPin } from 'lucide-react';

export default function BookingsPage() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const fetchBookings = async () => {
    try {
      const response = await getMyBookings();
      setBookings(response.data || []);
    } catch (error) {
      console.error("Error fetching bookings:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchBookings();
    }
  }, [user]);

  const handleStatusUpdate = async (id: string, status: string) => {
    const verb = status === 'accepted' ? 'accept' : status === 'rejected' ? 'reject' : 'update';
    if (!window.confirm(`Are you sure you want to ${verb} this booking?`)) return;
    
    setActionLoading(id);
    try {
      await updateBookingStatus(id, status);
      await fetchBookings();
    } catch (error) {
      console.error("Error updating status:", error);
      alert("Failed to update booking status");
    } finally {
      setActionLoading(null);
    }
  };

  const getStatusStyles = (status: string) => {
    switch (status) {
      case 'accepted': return 'bg-green-50 text-green-700 border-green-100 ring-green-500/10';
      case 'pending': return 'bg-orange-50 text-orange-700 border-orange-100 ring-orange-500/10';
      case 'rejected': return 'bg-red-50 text-red-700 border-red-100 ring-red-500/10';
      case 'completed': return 'bg-blue-50 text-blue-700 border-blue-100 ring-blue-500/10';
      case 'cancelled': return 'bg-gray-50 text-gray-500 border-gray-100 ring-gray-500/10';
      default: return 'bg-gray-50 text-gray-500 border-gray-100';
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-40">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const isCaregiver = user?.role === 'caregiver';

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">
            {isCaregiver ? 'Service Requests' : 'Care History'}
          </h1>
          <p className="text-gray-500 font-medium mt-2 max-w-lg">
            {isCaregiver 
              ? 'Accept or manage your assignments. Emergency hospital info is attached for safety.' 
              : 'Monitor the care services provided. Preferred hospitals are shared with caregivers for emergencies.'}
          </p>
        </div>
        {!isCaregiver && (
          <Link 
            href="/services"
            className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-black hover:bg-blue-700 transition shadow-xl shadow-blue-100 w-full md:w-fit text-center uppercase tracking-widest text-xs"
          >
            + New Appointment
          </Link>
        )}
      </div>

      <div className="grid grid-cols-1 gap-8">
        {bookings.length > 0 && bookings.map((b) => (
          <div key={b._id} className="bg-white rounded-[3rem] border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-all group">
            <div className="flex flex-col">
              <div className="flex flex-col md:flex-row">
                {/* Patient/Caregiver Section */}
                <div className="p-8 md:w-1/3 border-b md:border-b-0 md:border-r border-gray-50">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="h-14 w-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center font-black text-xl border-2 border-white shadow-sm group-hover:scale-110 transition-transform">
                      {(isCaregiver ? (b.patientId?.fullName || 'P') : (b.caregiverId?.userId?.fullName || 'C')).charAt(0)}
                    </div>
                    <div>
                      <div className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em] mb-1">
                        {isCaregiver ? 'Patient Name' : 'Caregiver Info'}
                      </div>
                      <div className="font-black text-gray-900 text-lg">
                        {isCaregiver ? b.patientId?.fullName : b.caregiverId?.userId?.fullName}
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-sm text-gray-600 font-bold">
                      <Clock size={16} className="text-blue-500" />
                      {new Date(b.schedule?.startDate).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}
                    </div>
                    {isCaregiver && (
                       <div className="flex items-start gap-3 text-xs text-gray-500 font-medium">
                        <MapPin size={14} className="mt-0.5 text-red-400" />
                        {b.patientId?.address}
                      </div>
                    )}
                  </div>
                </div>

                {/* Service & Payment Section */}
                <div className="p-8 md:w-1/3 flex flex-col justify-center border-b md:border-b-0 md:border-r border-gray-50">
                  <div className="mb-4">
                    <div className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em] mb-2">Service Provided</div>
                    <span className="text-blue-600 font-black text-xs uppercase tracking-wider bg-blue-50 px-4 py-2 rounded-xl border border-blue-100 inline-block">
                      {b.serviceId?.name}
                    </span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-black text-gray-900">₹{b.totalAmount}</span>
                    <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-md ${b.paymentStatus === 'paid' ? 'text-green-600 bg-green-50' : 'text-orange-600 bg-orange-50'}`}>
                      {b.paymentStatus}
                    </span>
                  </div>
                </div>

                {/* Status & Actions Section */}
                <div className="p-8 md:w-1/3 bg-gray-50/50 flex flex-col items-center md:items-end justify-center gap-4">
                  <div className={`px-4 py-2 rounded-2xl text-[11px] font-black uppercase border-2 shadow-sm ring-1 flex items-center gap-2 ${getStatusStyles(b.status)}`}>
                    {b.status === 'accepted' && <CheckCircle2 size={14} />}
                    {b.status === 'pending' && <Clock size={14} />}
                    {b.status === 'rejected' && <XCircle size={14} />}
                    {b.status}
                  </div>

                  <div className="flex flex-wrap justify-end gap-3 mt-4">
                    {isCaregiver && b.status === 'pending' && (
                      <>
                        <button 
                          onClick={() => handleStatusUpdate(b._id, 'accepted')} 
                          disabled={!!actionLoading}
                          className="bg-green-600 text-white text-[10px] font-black uppercase px-6 py-3 rounded-xl shadow-lg shadow-green-100 hover:bg-green-700 transition"
                        >
                          {actionLoading === b._id ? '...' : 'Accept Task'}
                        </button>
                        <button 
                          onClick={() => handleStatusUpdate(b._id, 'rejected')} 
                          disabled={!!actionLoading}
                          className="bg-white text-red-500 border-2 border-red-100 text-[10px] font-black uppercase px-6 py-3 rounded-xl hover:bg-red-50 transition"
                        >
                          Reject
                        </button>
                      </>
                    )}
                    {isCaregiver && b.status === 'accepted' && (
                      <button 
                        onClick={() => handleStatusUpdate(b._id, 'completed')} 
                        disabled={!!actionLoading}
                        className="bg-blue-600 text-white font-black text-[10px] uppercase px-8 py-3 rounded-xl hover:bg-blue-700 transition shadow-lg shadow-blue-100"
                      >
                        {actionLoading === b._id ? 'Updating...' : 'Mark Completed'}
                      </button>
                    )}
                    {!isCaregiver && b.status === 'pending' && (
                      <button 
                        onClick={() => handleStatusUpdate(b._id, 'cancelled')} 
                        disabled={!!actionLoading}
                        className="text-red-400 font-black text-[10px] uppercase hover:text-red-600 transition bg-white border border-red-100 px-6 py-3 rounded-xl"
                      >
                        Cancel Request
                      </button>
                    )}
                    {!isCaregiver && b.status === 'completed' && (
                      <button 
                        className="flex items-center gap-2 text-blue-600 font-black text-[10px] uppercase bg-white border-2 border-blue-50 px-6 py-3 rounded-xl hover:bg-blue-50 transition"
                      >
                        <MessageSquare size={14} /> Leave Review
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* EMERGENCY SECTION - Active hospital data integration */}
              {b.preferredHospitalId && (
                <div className="bg-red-50 p-6 border-t border-red-100 flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 bg-red-600 text-white rounded-xl flex items-center justify-center animate-pulse shadow-lg shadow-red-200">
                      <AlertTriangle size={20} />
                    </div>
                    <div>
                      <div className="text-[10px] font-black uppercase text-red-600 tracking-widest">Emergency Hospital Assigned</div>
                      <div className="font-bold text-gray-900">{b.preferredHospitalId.name}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6">
                    <div className="text-center">
                      <div className="text-[9px] font-black uppercase text-gray-400">Ambulance/Emergency</div>
                      <div className="font-black text-red-600 text-lg flex items-center gap-1">
                        <Phone size={14} /> {b.preferredHospitalId.emergencyNum || b.preferredHospitalId.contact}
                      </div>
                    </div>
                    <a 
                      href={`tel:${b.preferredHospitalId.emergencyNum || b.preferredHospitalId.contact}`}
                      className="bg-red-600 text-white px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-red-700 transition shadow-xl shadow-red-100"
                    >
                      Call Now
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
        {bookings.length === 0 && (
          <div className="bg-white rounded-[3rem] border border-dashed border-gray-200 py-32 text-center">
            <div className="h-20 w-20 bg-gray-50 text-gray-300 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">📭</div>
            <h3 className="text-xl font-black text-gray-900 uppercase tracking-tight">No history found</h3>
            <p className="text-gray-400 font-medium">Your care assignments and bookings will appear here.</p>
          </div>
        )}
      </div>
    </div>
  );
}
