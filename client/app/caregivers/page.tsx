'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Navbar from '../../components/Navbar';
import { CaregiverCard } from '../../components/CaregiverCard';
import { useSearchParams } from 'next/navigation';
import { getAllCaregivers } from '@/services/caregiver.service';

interface Caregiver {
  _id: string;
  userId: {
    _id: string;
    fullName: string;
    email: string;
    phone: string;
    role: string;
    isVerified: boolean;
    profileImage?: string;
  };
  specialization: any[];
  experienceYears: number;
  qualifications: string[];
  bio: string;
  availability: boolean;
  serviceAreas: string[];
  verificationStatus: string;
  rating: number;
  totalReviews: number;
}

function CaregiversList() {
  const [caregivers, setCaregivers] = useState<Caregiver[]>([]);
  const [loading, setLoading] = useState(true);
  const searchParams = useSearchParams();
  const serviceId = searchParams.get('serviceId');
  const [city, setCity] = useState('');

  useEffect(() => {
    const fetchCaregivers = async () => {
      setLoading(true);
      try {
        const params: any = {};
        if (serviceId) params.serviceId = serviceId;
        if (city && city !== 'All Locations') params.city = city;
        
        const response = await getAllCaregivers(params);
        setCaregivers(response.data || []);
      } catch (error) {
        console.error("Error fetching caregivers:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCaregivers();
  }, [serviceId, city]);

  return (
    <>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">Verified Caregivers</h1>
            <p className="text-gray-500 font-medium">Professional healthcare experts ready to assist your family.</p>
          </div>
          
          <div className="mt-4 md:mt-0 flex gap-4">
            <select 
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="bg-white border border-gray-200 rounded-xl px-4 py-2 text-sm font-bold focus:ring-2 focus:ring-blue-500 outline-none shadow-sm"
            >
              <option>All Locations</option>
              <option>Mumbai</option>
              <option>Pune</option>
              <option>Delhi</option>
              <option>Bangalore</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : caregivers.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {caregivers.map((caregiver) => (
              <CaregiverCard key={caregiver._id} caregiver={caregiver as any} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-[2.5rem] border border-gray-100 shadow-sm">
            <div className="text-5xl mb-4">🩺</div>
            <h3 className="text-xl font-black text-gray-900 uppercase tracking-tight">No caregivers found</h3>
            <p className="text-gray-500 font-medium">We couldn't find any verified caregivers matching your criteria.</p>
          </div>
        )}
    </>
  );
}

export default function CaregiversPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Suspense fallback={<div>Loading caregivers...</div>}>
          <CaregiversList />
        </Suspense>
      </main>
    </div>
  );
}
