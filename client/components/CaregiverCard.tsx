'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Star, MapPin } from 'lucide-react';

interface CaregiverCardProps {
  caregiver: {
    _id: string;
    userId: {
      _id: string;
      fullName: string;
      profileImage?: string;
    };
    specialization: any[];
    bio: string;
    experienceYears: number;
    availability: boolean;
    rating: number;
    totalReviews: number;
    verificationStatus: string;
    serviceAreas: string[];
  };
}

export const CaregiverCard = ({ caregiver }: CaregiverCardProps) => {
  const user = caregiver.userId;
  const isVerified = caregiver.verificationStatus === 'verified';

  return (
    <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden hover:shadow-2xl hover:shadow-blue-500/5 transition-all duration-500 group relative">
      {isVerified && (
        <div className="absolute top-6 right-6 z-10">
          <div className="bg-green-500 text-white p-1.5 rounded-xl shadow-lg shadow-green-200">
            <ShieldCheck size={16} strokeWidth={3} />
          </div>
        </div>
      )}

      <div className="p-8">
        <div className="flex items-center gap-5 mb-6">
          <div className="h-20 w-20 rounded-[1.8rem] bg-blue-50 flex items-center justify-center text-blue-600 font-black text-2xl border-4 border-white shadow-xl group-hover:scale-105 transition-transform duration-500">
            {user.fullName?.charAt(0)}
          </div>
          <div>
            <h3 className="text-xl font-black text-gray-900 tracking-tight">{user.fullName}</h3>
            <div className="flex items-center gap-3 mt-1">
              <div className="flex items-center text-yellow-500 font-bold text-xs">
                <Star size={14} fill="currentColor" className="mr-1" />
                <span className="text-gray-900">{caregiver.rating || 'New'}</span>
              </div>
              <span className="text-gray-300">•</span>
              <span className="text-[10px] font-black uppercase text-blue-600 tracking-widest bg-blue-50 px-2 py-0.5 rounded-md">
                {caregiver.experienceYears}Y EXP
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-4 mb-8">
          <div className="flex flex-wrap gap-1.5">
            {caregiver.specialization?.map((spec: any) => (
              <span key={spec._id} className="px-3 py-1 bg-gray-50 text-gray-500 text-[9px] font-black uppercase tracking-wider rounded-lg border border-gray-100">
                {spec.name}
              </span>
            ))}
          </div>
          <p className="text-sm text-gray-500 font-medium line-clamp-2 leading-relaxed italic">
            "{caregiver.bio}"
          </p>
          <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
            <MapPin size={12} className="text-red-400" />
            {caregiver.serviceAreas?.[0] || 'Mumbai'} Region
          </div>
        </div>

        <div className="flex items-center justify-between pt-6 border-t border-gray-50">
          <div className="flex flex-col">
            <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Availability</span>
            <span className={`text-xs font-black uppercase ${caregiver.availability ? 'text-green-500' : 'text-orange-500'}`}>
              {caregiver.availability ? 'Available Now' : 'Currently Busy'}
            </span>
          </div>
          <Link 
            href={`/caregivers/${caregiver._id}`}
            className="bg-gray-900 text-white px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-blue-600 transition-all shadow-xl shadow-gray-200"
          >
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
};
