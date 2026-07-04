'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '../store/AuthContext';
import { 
  LayoutDashboard, 
  UserCircle, 
  CalendarCheck, 
  CalendarDays, 
  Users, 
  Wallet, 
  Star, 
  MessageSquare, 
  Bell as LucideBell, 
  Settings, 
  ClipboardList, 
  FileText, 
  Pill, 
  AlertCircle,
  Moon,
  LogOut
} from 'lucide-react';

const Sidebar = () => {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const familyNavigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'My Profile', href: '/dashboard/profile', icon: UserCircle },
    { name: 'My Bookings', href: '/dashboard/bookings', icon: CalendarCheck },
    { name: 'My Care Plan', href: '/dashboard/care-plan', icon: ClipboardList },
    { name: 'Reports', href: '/dashboard/reports', icon: FileText },
    { name: 'Medications', href: '/dashboard/medications', icon: Pill },
    { name: 'Messages', href: '/dashboard/messages', icon: MessageSquare, badge: 2 },
    { name: 'Notifications', href: '/dashboard/notifications', icon: LucideBell, badge: 4 },
    { name: 'Emergency', href: '/dashboard/emergency', icon: AlertCircle, color: 'text-red-500' },
    { name: 'Settings', href: '/dashboard/settings', icon: Settings },
  ] as Array<{ name: string; href: string; icon: typeof LayoutDashboard; badge?: number; color?: string }>;

  const caregiverNavigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'My Profile', href: '/dashboard/profile', icon: UserCircle },
    { name: 'My Bookings', href: '/dashboard/bookings', icon: CalendarCheck },
    { name: 'Schedule', href: '/dashboard/schedule', icon: CalendarDays },
    { name: 'Patients', href: '/dashboard/patients', icon: Users },
    { name: 'Earnings', href: '/dashboard/earnings', icon: Wallet },
    { name: 'Reviews', href: '/dashboard/reviews', icon: Star },
    { name: 'Messages', href: '/dashboard/messages', icon: MessageSquare, badge: 3 },
    { name: 'Notifications', href: '/dashboard/notifications', icon: LucideBell, badge: 5 },
    { name: 'Settings', href: '/dashboard/settings', icon: Settings },
  ] as Array<{ name: string; href: string; icon: typeof LayoutDashboard; badge?: number; color?: string }>;

  const navigation = user?.role === 'caregiver' ? caregiverNavigation : familyNavigation;
  const isCaregiver = user?.role === 'caregiver';

  return (
    <aside className="w-72 bg-white hidden lg:flex flex-col border-r border-gray-100 h-screen sticky top-0 overflow-y-auto">
      {/* Brand Logo */}
      <div className="p-8 flex items-center gap-3">
        <div className={`h-10 w-10 rounded-xl flex items-center justify-center text-white shadow-lg ${isCaregiver ? 'bg-purple-600 shadow-purple-200' : 'bg-green-600 shadow-green-200'}`}>
          <LayoutDashboard size={24} />
        </div>
        <div>
          <span className="text-xl font-black text-gray-900 tracking-tight">ElderCare</span>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] -mt-1">Care with Compassion</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-grow px-4 space-y-1">
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-bold transition-all group ${
                isActive
                  ? isCaregiver 
                    ? 'bg-purple-50 text-purple-600' 
                    : 'bg-green-50 text-green-600'
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon size={20} className={item.color || (isActive ? '' : 'text-gray-400 group-hover:text-gray-900')} />
                <span>{item.name}</span>
              </div>
              {item.badge && (
                <span className={`h-5 w-5 rounded-full flex items-center justify-center text-[10px] text-white font-black ${isCaregiver ? 'bg-purple-500' : 'bg-red-500'}`}>
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}

        {/* Explicit Logout Option below menu */}
        <button 
          onClick={logout}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-2xl text-sm font-bold text-red-500 hover:bg-red-50 transition-all group mt-4"
        >
          <LogOut size={20} className="text-red-400 group-hover:text-red-600" />
          <span>Logout</span>
        </button>
      </nav>

      {/* Sidebar Footer */}
      <div className="p-6 border-t border-gray-50 space-y-4">
        {/* Help Section (For Patient) */}
        {!isCaregiver && (
          <div className="bg-green-50/50 p-4 rounded-3xl border border-green-100/50 mb-2">
            <div className="flex items-center gap-3 mb-2">
              <div className="h-8 w-8 bg-white rounded-xl flex items-center justify-center shadow-sm">
                 <LucideBell size={16} className="text-green-600" />
              </div>
              <p className="text-xs font-black text-gray-700">Need Help?</p>
            </div>
            <p className="text-[10px] font-bold text-green-700">1800-123-4567</p>
          </div>
        )}

        <button className="flex items-center gap-3 w-full px-4 py-2 text-[11px] font-black uppercase tracking-widest text-gray-400 hover:text-gray-900 transition-colors">
          <Moon size={18} className="text-gray-300" />
          <span>Dark Mode</span>
        </button>

        {/* User Profile */}
        <div className="flex items-center justify-between bg-gray-50 p-3 rounded-2xl group cursor-pointer hover:bg-gray-100 transition-colors">
          <div className="flex items-center gap-3">
            <div className={`h-10 w-10 rounded-xl flex items-center justify-center text-white font-black overflow-hidden ${isCaregiver ? 'bg-purple-600' : 'bg-green-600'}`}>
               {user?.fullName?.charAt(0) || 'U'}
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-black text-gray-900 truncate">{user?.fullName}</p>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider capitalize">{user?.role}</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
