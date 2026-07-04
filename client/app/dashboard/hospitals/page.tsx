'use client';

import React, { useState, useEffect } from 'react';
import { Search, MapPin, Phone, Hospital as HospitalIcon } from 'lucide-react';

export default function HospitalsPage() {
  const [hospitals, setHospitals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchHospitals = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/hospitals?search=${searchTerm}`);
        const result = await res.json();
        setHospitals(result.data || []);
      } catch (err) {
        console.error("Failed to fetch hospitals");
      } finally {
        setLoading(false);
      }
    };

    const delayDebounceFn = setTimeout(() => {
      fetchHospitals();
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">Hospital Directory</h1>
          <p className="text-gray-500 font-medium mt-1">Find nearby medical facilities and emergency services.</p>
        </div>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
        <input 
          type="text" 
          placeholder="Search by hospital name, specialty, or location..." 
          className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {hospitals.map((h) => (
            <div key={h._id} className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all group">
              <div className="flex justify-between items-start mb-4">
                <div className="h-12 w-12 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center group-hover:bg-red-600 group-hover:text-white transition-colors">
                  <HospitalIcon size={24} />
                </div>
                {h.category && (
                  <span className="text-[10px] font-black uppercase bg-gray-100 px-3 py-1 rounded-full text-gray-500">
                    {h.category}
                  </span>
                )}
              </div>
              
              <h3 className="font-bold text-gray-900 text-lg mb-2 line-clamp-1">{h.name}</h3>
              
              <div className="space-y-3">
                <div className="flex items-start gap-2 text-sm text-gray-500">
                  <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-blue-500" />
                  <span className="line-clamp-2">{h.address || h.location}</span>
                </div>
                
                {h.contact && (
                  <div className="flex items-center gap-2 text-sm text-gray-900 font-bold">
                    <Phone className="h-4 w-4 text-green-500" />
                    {h.contact}
                  </div>
                )}
              </div>

              {h.specialties?.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1">
                  {h.specialties.slice(0, 3).map((s: string) => (
                    <span key={s} className="text-[9px] font-bold bg-blue-50 text-blue-600 px-2 py-0.5 rounded-md uppercase">
                      {s}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
