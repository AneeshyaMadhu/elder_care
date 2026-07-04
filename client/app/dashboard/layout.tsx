'use client';

import React, { useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { useAuth } from '../../store/AuthContext';
import Link from 'next/link';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && !user) {
      router.replace('/login');
    }
  }, [loading, user, router]);

  const isCaregiver = user?.role === 'caregiver';

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar - Desktop */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      <div className="flex-grow flex flex-col h-screen overflow-y-auto">
        {/* Dashboard Header */}
        <header className="bg-white border-b border-gray-100 px-4 sm:px-8 py-4 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => router.back()}
              className="p-2 text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-xl transition-all"
              title="Go Back"
            >
              <ArrowLeft size={20} />
            </button>
            
            <div className="h-6 w-px bg-gray-200 mx-1 hidden sm:block" />
            
            <Link href="/dashboard" className="lg:hidden flex items-center gap-2">
              <div className={`h-8 w-8 rounded-lg flex items-center justify-center text-white font-black text-xs ${isCaregiver ? 'bg-purple-600' : 'bg-green-600'}`}>
                EC
              </div>
              <span className="font-black text-gray-900 tracking-tight text-sm">ElderCare</span>
            </Link>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Logout removed from header as requested */}
            <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest hidden sm:block">
              Dashboard / {isCaregiver ? 'Caregiver' : 'Patient'}
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-grow p-4 sm:p-8">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
