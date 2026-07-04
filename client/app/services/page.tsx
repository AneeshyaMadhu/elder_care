'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import Link from 'next/link';

interface Service {
  _id: string;
  name: string;
  description: string;
  price: number;
  duration: string;
  requiredQualification: string;
  isActive: boolean;
}

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const mockServices: Service[] = [
      {
        _id: '1',
        name: 'Nursing Care',
        description: 'Post-operative care, wound dressing, catheter care, and vital signs monitoring by qualified nurses.',
        price: 1500,
        duration: 'per visit',
        requiredQualification: 'B.Sc Nursing / GNM',
        isActive: true,
      },
      {
        _id: '2',
        name: 'Elderly Attendant',
        description: 'Non-medical assistance for daily living activities like bathing, grooming, feeding, and companionship.',
        price: 800,
        duration: 'per day (12 hrs)',
        requiredQualification: 'Trained Caregiver',
        isActive: true,
      },
      {
        _id: '3',
        name: 'Physiotherapy',
        description: 'Home sessions for stroke recovery, orthopedic rehab, and mobility improvement for seniors.',
        price: 1000,
        duration: 'per session',
        requiredQualification: 'BPT / MPT',
        isActive: true,
      },
      {
        _id: '4',
        name: 'Dementia Care',
        description: "Specialized care for patients with Alzheimer's and Dementia, focusing on safety and cognitive support.",
        price: 1200,
        duration: 'per day',
        requiredQualification: 'Specialized Training',
        isActive: true,
      }
    ];

    setTimeout(() => {
      setServices(mockServices);
      setLoading(false);
    }, 500);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We provide professional and compassionate home healthcare services designed specifically for the needs of elderly individuals.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div key={service._id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition duration-300 flex flex-col">
                <div className="h-48 bg-blue-100 flex items-center justify-center">
                  <span className="text-5xl">🩺</span>
                </div>
                <div className="p-6 flex-grow">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{service.name}</h3>
                  <p className="text-gray-600 mb-4 text-sm line-clamp-3">
                    {service.description}
                  </p>
                  <div className="flex items-center text-sm text-gray-500 mb-2">
                    <span className="font-semibold text-blue-600">Qualification:</span>
                    <span className="ml-2">{service.requiredQualification}</span>
                  </div>
                  <div className="text-2xl font-bold text-gray-900">
                    ₹{service.price} <span className="text-sm font-normal text-gray-500">{service.duration}</span>
                  </div>
                </div>
                <div className="p-6 bg-gray-50 border-t border-gray-100">
                  <Link 
                    href={`/caregivers?serviceId=${service._id}`}
                    className="block text-center bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
                  >
                    Find Caregivers
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
