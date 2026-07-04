'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import { getCaregiverById } from '@/services/caregiver.service';
import { getPatients } from '@/services/patient.service';
import { createBooking } from '@/services/booking.service';
import { getAllHospitals } from '@/services/hospital.service';
import { MapPin, Calendar, Clock, Star, ShieldCheck, CheckCircle2, AlertCircle } from 'lucide-react';

export default function CaregiverDetailPage() {
  const params = useParams();
  const id = typeof params?.id === 'string' ? params.id : '';
  const router = useRouter();
  
  const [caregiver, setCaregiver] = useState<any>(null);
  const [patients, setPatients] = useState<any[]>([]);
  const [hospitals, setHospitals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [bookingData, setBookingData] = useState({
    patientId: '',
    serviceId: '',
    startDate: '',
    timeslot: 'Morning (8 AM - 12 PM)',
    preferredHospitalId: '',
  });

  const [bookingLoading, setBookingLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!id) return;

    const fetchData = async () => {
      try {
        const [caregiverRes, patientsRes, hospitalsRes] = await Promise.all([
          getCaregiverById(id),
          getPatients(),
          getAllHospitals()
        ]);

        setCaregiver(caregiverRes.data);
        const patientsList = patientsRes.data || [];
        setPatients(patientsList);
        setHospitals(hospitalsRes.data || []);
        
        if (patientsList.length > 0) {
          setBookingData(prev => ({ ...prev, patientId: patientsList[0]._id }));
        }
        
        if (caregiverRes.data?.specialization?.length > 0) {
          setBookingData(prev => ({ ...prev, serviceId: caregiverRes.data.specialization[0]._id }));
        }
      } catch (err: any) {
        console.error("Fetch error:", err);
        setError('Failed to load details.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingData.patientId || !bookingData.serviceId || !bookingData.startDate) {
      setError('Please fill all mandatory fields');
      return;
    }

    setBookingLoading(true);
    setError('');
    
    try {
      const selectedService = caregiver.specialization.find((s: any) => s._id === bookingData.serviceId);
      
      await createBooking({
        caregiverId: caregiver._id,
        patientId: bookingData.patientId,
        serviceId: bookingData.serviceId,
        preferredHospitalId: bookingData.preferredHospitalId,
        schedule: {
          startDate: new Date(bookingData.startDate),
          endDate: new Date(bookingData.startDate),
          timeslot: bookingData.timeslot
        },
        totalAmount: selectedService?.price || 0
      });

      setSuccess(true);
      setTimeout(() => router.push('/dashboard/bookings'), 2000);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Booking failed. Please try again.');
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <div className="flex-grow flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-8 md:p-12 rounded-[3rem] border border-gray-100 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8">
                {caregiver.verificationStatus === 'verified' && (
                  <div className="flex items-center gap-2 bg-green-50 text-green-600 px-4 py-2 rounded-2xl border border-green-100 font-black text-[10px] uppercase tracking-widest">
                    <ShieldCheck size={16} />
                    Verified Provider
                  </div>
                )}
              </div>

              <div className="flex flex-col md:flex-row gap-8 items-start md:items-center mb-10">
                <div className="h-32 w-32 bg-blue-50 rounded-[2.5rem] flex items-center justify-center text-4xl font-black text-blue-600 border-4 border-white shadow-xl">
                  {caregiver.userId?.fullName?.charAt(0)}
                </div>
                <div>
                  <h1 className="text-4xl font-black text-gray-900 tracking-tight mb-2">
                    {caregiver.userId?.fullName}
                  </h1>
                  <div className="flex flex-wrap items-center gap-4">
                    <div className="flex items-center text-yellow-500 font-black">
                      <Star size={18} fill="currentColor" />
                      <span className="ml-1 text-gray-900">{caregiver.rating || 'New'}</span>
                      <span className="ml-1 text-gray-400 text-xs font-bold">({caregiver.totalReviews} reviews)</span>
                    </div>
                    <div className="h-1 w-1 bg-gray-300 rounded-full"></div>
                    <div className="text-gray-500 font-bold text-sm uppercase tracking-wider">
                      {caregiver.experienceYears} Years Experience
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xs font-black uppercase text-gray-400 tracking-[0.2em] mb-3">About Expert</h3>
                  <p className="text-gray-600 leading-relaxed font-medium text-lg">
                    {caregiver.bio}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
                  <div>
                    <h3 className="text-xs font-black uppercase text-gray-400 tracking-[0.2em] mb-4">Qualifications</h3>
                    <div className="space-y-3">
                      {caregiver.qualifications?.map((q: string, i: number) => (
                        <div key={i} className="flex items-center gap-3 text-gray-700 font-bold">
                          <CheckCircle2 size={18} className="text-blue-500" />
                          {q}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xs font-black uppercase text-gray-400 tracking-[0.2em] mb-4">Service Areas</h3>
                    <div className="flex flex-wrap gap-2">
                      {caregiver.serviceAreas?.map((area: string) => (
                        <div key={area} className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-xl text-gray-600 font-bold text-sm">
                          <MapPin size={14} className="text-red-400" />
                          {area}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white p-8 rounded-[3rem] border border-blue-100 shadow-2xl shadow-blue-100/50 sticky top-12">
              <h2 className="text-2xl font-black text-gray-900 tracking-tight mb-8">Secure Booking</h2>
              
              {success ? (
                <div className="py-12 text-center space-y-4">
                  <div className="h-20 w-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto text-4xl">✓</div>
                  <h3 className="text-xl font-black text-gray-900">Request Sent!</h3>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-6">
                  {error && (
                    <div className="p-4 bg-red-50 text-red-600 rounded-2xl text-xs font-bold uppercase tracking-wide border border-red-100">
                      {error}
                    </div>
                  )}

                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-1">Select Patient</label>
                    <select 
                      className="w-full p-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-blue-500 outline-none font-bold text-gray-700 appearance-none transition-all"
                      value={bookingData.patientId}
                      onChange={e => setBookingData({...bookingData, patientId: e.target.value})}
                    >
                      {patients.map(p => <option key={p._id} value={p._id}>{p.fullName}</option>)}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-1">Select Service</label>
                    <select 
                      className="w-full p-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-blue-500 outline-none font-bold text-gray-700 appearance-none transition-all"
                      value={bookingData.serviceId}
                      onChange={e => setBookingData({...bookingData, serviceId: e.target.value})}
                    >
                      {caregiver.specialization?.map((s: any) => (
                        <option key={s._id} value={s._id}>{s.name} - ₹{s.price}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-1 flex items-center gap-2">
                      <AlertCircle size={12} className="text-red-500" /> Preferred Emergency Hospital
                    </label>
                    <select 
                      className="w-full p-4 bg-red-50/50 rounded-2xl border-2 border-transparent focus:border-red-500 outline-none font-bold text-gray-700 appearance-none transition-all"
                      value={bookingData.preferredHospitalId}
                      onChange={e => setBookingData({...bookingData, preferredHospitalId: e.target.value})}
                    >
                      <option value="">Select Hospital (Highly Recommended)</option>
                      {hospitals.map(h => (
                        <option key={h._id} value={h._id}>{h.name} ({h.district})</option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-1 flex items-center gap-2">
                        <Calendar size={12} /> Appointment Date
                      </label>
                      <input 
                        type="date" 
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full p-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-blue-500 outline-none font-bold text-gray-700 transition-all"
                        value={bookingData.startDate}
                        onChange={e => setBookingData({...bookingData, startDate: e.target.value})}
                      />
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    disabled={bookingLoading}
                    className="w-full bg-blue-600 text-white py-5 rounded-[2rem] font-black uppercase tracking-widest hover:bg-blue-700 transition shadow-xl shadow-blue-100"
                  >
                    {bookingLoading ? 'Requesting...' : 'Confirm Appointment'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
