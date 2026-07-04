'use client';

import React, { useState, useEffect } from 'react';
import { 
  HeartPulse, 
  Thermometer, 
  Droplets, 
  Activity, 
  Plus, 
  Clock, 
  CheckCircle2, 
  History, 
  Info,
  User,
  ShieldAlert,
  Calendar,
  ClipboardList,
  ChevronRight,
  Pill,
  TrendingUp,
  Search,
  LayoutGrid,
  List,
  Filter
} from 'lucide-react';
import { useAuth } from '@/store/AuthContext';
import { getPatients } from '@/services/patient.service';
import { getPatientCareLogs, createCareLog } from '@/services/careLog.service';
import { getMyBookings } from '@/services/booking.service';

export default function CarePlanPage() {
  const { user } = useAuth();
  const [patients, setPatients] = useState<any[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<any>(null);
  const [careLogs, setCareLogs] = useState<any[]>([]);
  const [careTeam, setCareTeam] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [showLogModal, setShowLogModal] = useState(false);
  
  // Form State for new log
  const [newLog, setNewLog] = useState({
    vitals: { bloodPressure: '', temperature: '', pulse: '', sugarLevel: '' },
    activities: '',
    notes: '',
    mood: 'neutral'
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [patientsRes, bookingsRes] = await Promise.all([
          getPatients(),
          getMyBookings()
        ]);
        
        const patientList = patientsRes?.data || [];
        setPatients(patientList);
        
        const bookings = bookingsRes?.data || [];
        const uniqueCaregivers = Array.from(new Set(bookings.map((b: any) => b.caregiverId?._id)))
          .map(id => bookings.find((b: any) => b.caregiverId?._id === id)?.caregiverId)
          .filter(c => c);
        setCareTeam(uniqueCaregivers);
        
        if (patientList.length > 0) {
          const firstPatient = patientList[0];
          setSelectedPatient(firstPatient);
          const logsRes = await getPatientCareLogs(firstPatient._id);
          setCareLogs(logsRes?.data || []);
        }
      } catch (error) {
        console.error("Error fetching care plan data:", error);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchData();
    }
  }, [user]);

  const handleAddLog = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatient) return;
    
    try {
      // In a real app, we'd need a bookingId. For now, we'll mock or find the latest booking.
      const logsRes = await createCareLog({
        patientId: selectedPatient._id,
        bookingId: "65e123456789012345678901", // Mock ID if not available
        caregiverId: user?._id,
        vitals: newLog.vitals,
        activities: newLog.activities.split(',').map(a => a.trim()),
        notes: newLog.notes,
        mood: newLog.mood
      });
      
      if (logsRes.success) {
        const updatedLogs = await getPatientCareLogs(selectedPatient._id);
        setCareLogs(updatedLogs?.data || []);
        setShowLogModal(false);
        setNewLog({
          vitals: { bloodPressure: '', temperature: '', pulse: '', sugarLevel: '' },
          activities: '',
          notes: '',
          mood: 'neutral'
        });
      }
    } catch (err) {
      console.error("Failed to add log", err);
    }
  };

  const latestLog = careLogs.length > 0 ? careLogs[0] : null;
  const isCaregiver = user?.role === 'caregiver';

  if (loading) return (
    <div className="flex justify-center items-center h-[60vh]">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
    </div>
  );

  return (
    <div className="space-y-6 pb-20 animate-in fade-in duration-700">
      
      {/* Top Banner & Patient Selection */}
      <div className="bg-white rounded-[2.5rem] p-6 shadow-sm border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div className="h-16 w-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-green-100">
             <ClipboardList size={32} />
          </div>
          <div>
            <h1 className="text-2xl font-black text-gray-900 tracking-tight">Care Management Plan</h1>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">
              Active Monitoring: <span className="text-green-600">{selectedPatient?.fullName || 'No Patient Selected'}</span>
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <select 
              className="pl-10 pr-4 py-3 bg-gray-50 border-none rounded-2xl font-bold text-sm text-gray-700 focus:ring-2 focus:ring-green-500 w-full md:w-64 appearance-none cursor-pointer"
              value={selectedPatient?._id}
              onChange={async (e) => {
                const p = patients.find(p => p._id === e.target.value);
                setSelectedPatient(p);
                const logs = await getPatientCareLogs(p._id);
                setCareLogs(logs?.data || []);
              }}
            >
              {patients.map(p => <option key={p._id} value={p._id}>{p.fullName}</option>)}
              {patients.length === 0 && <option>No patients found</option>}
            </select>
          </div>
          
          <button 
            onClick={() => setShowLogModal(true)}
            className="bg-green-600 text-white p-3 rounded-2xl shadow-lg shadow-green-100 hover:bg-green-700 transition"
          >
            <Plus size={20} />
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Sidebar Left: Quick Info */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* Patient Card */}
          <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 text-center">
            <div className="relative inline-block mb-4">
              <div className="w-24 h-24 bg-gray-100 rounded-[2rem] flex items-center justify-center text-3xl font-black text-gray-400 border-4 border-white shadow-md">
                {selectedPatient?.fullName.charAt(0)}
              </div>
              <div className="absolute -bottom-1 -right-1 h-8 w-8 bg-green-500 rounded-xl border-4 border-white flex items-center justify-center text-white">
                <CheckCircle2 size={16} />
              </div>
            </div>
            <h3 className="text-lg font-black text-gray-900">{selectedPatient?.fullName}</h3>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-6">Patient ID: #{selectedPatient?._id.slice(-6)}</p>
            
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="bg-gray-50 p-3 rounded-2xl">
                <p className="text-[8px] font-black text-gray-400 uppercase">Age</p>
                <p className="text-sm font-black text-gray-700">{selectedPatient?.age} Yrs</p>
              </div>
              <div className="bg-gray-50 p-3 rounded-2xl">
                <p className="text-[8px] font-black text-gray-400 uppercase">Gender</p>
                <p className="text-sm font-black text-gray-700 capitalize">{selectedPatient?.gender}</p>
              </div>
            </div>

            <button className="w-full py-3 bg-gray-50 text-gray-600 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-gray-100 transition">
              View Full Profile
            </button>
          </div>

          {/* Emergency Card */}
          <div className="bg-red-50 rounded-[2rem] p-6 border border-red-100">
             <div className="flex items-center gap-3 mb-4">
                <ShieldAlert size={20} className="text-red-500" />
                <h4 className="text-sm font-black text-red-600 uppercase tracking-widest">Emergency</h4>
             </div>
             <p className="text-xs font-bold text-red-900 mb-1">{selectedPatient?.emergencyContact?.name}</p>
             <p className="text-[10px] font-medium text-red-700 mb-4">{selectedPatient?.emergencyContact?.relationship}</p>
             <a href={`tel:${selectedPatient?.emergencyContact?.phone}`} className="block w-full py-3 bg-red-500 text-white rounded-xl text-xs font-black text-center shadow-lg shadow-red-100">
               {selectedPatient?.emergencyContact?.phone}
             </a>
          </div>

          {/* Care Team */}
          <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100">
             <h4 className="text-sm font-black text-gray-900 uppercase tracking-widest mb-4">Active Care Team</h4>
             <div className="space-y-4">
                {careTeam.map((member: any) => (
                  <div key={member._id} className="flex items-center justify-between group cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 bg-purple-50 rounded-xl flex items-center justify-center text-purple-600 text-xs font-black">
                        {member.userId?.fullName?.charAt(0) || 'C'}
                      </div>
                      <div>
                        <p className="text-xs font-black text-gray-800 group-hover:text-purple-600 transition">{member.userId?.fullName || 'Caregiver'}</p>
                        <p className="text-[9px] font-bold text-gray-400 uppercase">Registered Nurse</p>
                      </div>
                    </div>
                    <ChevronRight size={14} className="text-gray-300" />
                  </div>
                ))}
                {careTeam.length === 0 && <p className="text-[10px] text-gray-400 font-bold italic">No caregivers assigned yet.</p>}
             </div>
          </div>
        </div>

        {/* Center Content: Vitals & History */}
        <div className="lg:col-span-9 space-y-6">
          
          {/* Navigation Tabs */}
          <div className="flex items-center gap-2 bg-white p-1.5 rounded-2xl shadow-sm border border-gray-100 w-fit">
            {[
              { id: 'overview', label: 'Overview', icon: LayoutGrid },
              { id: 'vitals', label: 'Vital History', icon: HeartPulse },
              { id: 'routine', label: 'Daily Routine', icon: Clock },
              { id: 'meds', label: 'Medications', icon: Pill },
            ].map(tab => (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-black transition-all ${activeTab === tab.id ? 'bg-green-600 text-white shadow-md shadow-green-100' : 'text-gray-400 hover:text-gray-600'}`}
              >
                <tab.icon size={14} />
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === 'overview' && (
            <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
              
              {/* Vitals Summary */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Blood Pressure', val: latestLog?.vitals?.bloodPressure || '--/--', unit: 'mmHg', icon: HeartPulse, color: 'text-rose-500', bg: 'bg-rose-50', trend: '+2%' },
                  { label: 'Glucose Level', val: latestLog?.vitals?.sugarLevel || '--', unit: 'mg/dL', icon: Droplets, color: 'text-cyan-500', bg: 'bg-cyan-50', trend: '-5%' },
                  { label: 'Body Temp', val: latestLog?.vitals?.temperature || '--', unit: '°F', icon: Thermometer, color: 'text-amber-500', bg: 'bg-amber-50', trend: 'Stable' },
                  { label: 'Pulse Rate', val: latestLog?.vitals?.pulse || '--', unit: 'bpm', icon: Activity, color: 'text-emerald-500', bg: 'bg-emerald-50', trend: '+1%' },
                ].map((v, i) => (
                  <div key={i} className="bg-white p-6 rounded-[2rem] border border-gray-50 shadow-sm hover:shadow-md transition-all group">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`${v.bg} ${v.color} w-12 h-12 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                        <v.icon size={24} />
                      </div>
                      <span className={`text-[10px] font-black px-2 py-1 rounded-lg bg-gray-50 ${v.trend.includes('+') ? 'text-rose-500' : v.trend.includes('-') ? 'text-green-500' : 'text-gray-400'}`}>
                        {v.trend}
                      </span>
                    </div>
                    <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest">{v.label}</p>
                    <div className="flex items-baseline gap-1 mt-1">
                      <span className="text-2xl font-black text-gray-900">{v.val}</span>
                      <span className="text-xs font-bold text-gray-400 uppercase">{v.unit}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* Daily Check-ins / Activity Timeline */}
                <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100">
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-lg font-black text-gray-900 tracking-tight">Recent Activity Log</h3>
                    <History size={18} className="text-gray-300" />
                  </div>
                  
                  <div className="space-y-8 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-50">
                    {careLogs.length > 0 ? careLogs.slice(0, 4).map((log, idx) => (
                      <div key={log._id} className="relative pl-10">
                        <div className={`absolute left-0 top-1 h-6 w-6 rounded-lg border-4 border-white shadow-sm z-10 ${idx === 0 ? 'bg-green-500' : 'bg-gray-200'}`} />
                        <div className="flex items-center justify-between mb-1">
                           <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{new Date(log.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • {new Date(log.createdAt).toLocaleDateString()}</span>
                           <div className="flex items-center gap-1">
                             <TrendingUp size={12} className={log.mood === 'happy' ? 'text-green-500' : 'text-gray-400'} />
                             <span className="text-[9px] font-black uppercase text-gray-400">{log.mood}</span>
                           </div>
                        </div>
                        <h4 className="text-sm font-bold text-gray-800">{log.activities.join(', ')}</h4>
                        <p className="text-[11px] text-gray-500 mt-2 italic leading-relaxed font-medium">"{log.notes}"</p>
                      </div>
                    )) : (
                      <div className="text-center py-12">
                         <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-300">
                            <Filter size={24} />
                         </div>
                         <p className="text-sm font-bold text-gray-400">No logs found for this period.</p>
                      </div>
                    )}
                  </div>
                  
                  <button className="w-full mt-8 py-4 bg-gray-50 text-gray-500 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-gray-100 transition">
                    View Comprehensive Report
                  </button>
                </div>

                {/* Health Condition & Notes */}
                <div className="space-y-6">
                   <div className="bg-green-600 rounded-[2.5rem] p-8 text-white shadow-xl shadow-green-100 overflow-hidden relative">
                      <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-6">
                           <div className="h-10 w-10 bg-white/20 rounded-xl flex items-center justify-center">
                              <ShieldAlert size={20} />
                           </div>
                           <h3 className="text-lg font-black tracking-tight uppercase">Medical Condition</h3>
                        </div>
                        <p className="text-sm font-bold bg-white/10 p-4 rounded-2xl border border-white/20 mb-6">
                          {selectedPatient?.medicalNeeds}
                        </p>
                        <div className="space-y-3">
                           <p className="text-[9px] font-black uppercase text-green-200 tracking-widest">Ongoing History</p>
                           <div className="flex flex-wrap gap-2">
                              {selectedPatient?.medicalHistory?.map((h: string, i: number) => (
                                <span key={i} className="px-3 py-1 bg-white/10 rounded-lg text-[10px] font-bold border border-white/10">{h}</span>
                              ))}
                           </div>
                        </div>
                      </div>
                      <div className="absolute -right-8 -bottom-8 w-48 h-48 bg-white/5 rounded-full blur-3xl" />
                   </div>

                   <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100">
                      <div className="flex items-center gap-3 mb-6">
                         <div className="h-10 w-10 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
                            <Info size={20} />
                         </div>
                         <h3 className="text-lg font-black text-gray-900 tracking-tight">Care Guidelines</h3>
                      </div>
                      <ul className="space-y-4">
                         {[
                           'Monitor hydration intake (min 2L/day)',
                           'Check blood pressure after morning walk',
                           'Ensure sitting posture is supported',
                           'Report any sudden fatigue immediately'
                         ].map((item, i) => (
                           <li key={i} className="flex gap-3 text-xs font-bold text-gray-500">
                              <div className="h-1.5 w-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                              {item}
                           </li>
                         ))}
                      </ul>
                   </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'routine' && (
            <div className="bg-white rounded-[3rem] p-10 shadow-sm border border-gray-100 animate-in slide-in-from-bottom-4 duration-500">
               <div className="flex items-center justify-between mb-10">
                  <div>
                    <h2 className="text-2xl font-black text-gray-900 tracking-tight">Daily Schedule</h2>
                    <p className="text-gray-400 text-sm font-bold uppercase tracking-widest mt-1">Scheduled Care Activities</p>
                  </div>
                  <Calendar size={24} className="text-green-600" />
               </div>
               
               <div className="space-y-6">
                  {[
                    { time: '07:00 AM', task: 'Morning Vitals & Medication', status: 'completed' },
                    { time: '08:30 AM', task: 'Healthy Breakfast & Hydration', status: 'completed' },
                    { time: '10:30 AM', task: 'Light Mobility / Stretch', status: 'pending' },
                    { time: '01:00 PM', task: 'Nutritional Lunch', status: 'pending' },
                    { time: '04:00 PM', task: 'Evening Walk & Vital Check', status: 'pending' },
                    { time: '08:00 PM', task: 'Dinner & Final Meds', status: 'pending' },
                  ].map((item, i) => (
                    <div key={i} className={`flex items-center gap-6 p-6 rounded-[2rem] border transition-all ${item.status === 'completed' ? 'bg-gray-50 border-transparent opacity-60' : 'bg-white border-gray-100 shadow-sm hover:border-green-200'}`}>
                       <span className="text-xs font-black text-gray-400 min-w-[80px]">{item.time}</span>
                       <div className={`h-8 w-8 rounded-xl flex items-center justify-center ${item.status === 'completed' ? 'bg-green-500 text-white' : 'bg-gray-50 text-gray-300'}`}>
                          <CheckCircle2 size={16} />
                       </div>
                       <div className="flex-grow">
                          <p className={`font-black ${item.status === 'completed' ? 'text-gray-500 line-through' : 'text-gray-900'}`}>{item.task}</p>
                       </div>
                       {item.status === 'pending' && isCaregiver && (
                         <button className="text-[10px] font-black uppercase text-green-600 hover:text-green-700">Mark Done</button>
                       )}
                    </div>
                  ))}
               </div>
            </div>
          )}
          
          {/* Add more tab content for vitals charts and meds if needed */}
          {(activeTab === 'vitals' || activeTab === 'meds') && (
            <div className="bg-white rounded-[3rem] p-20 shadow-sm border border-gray-100 text-center animate-in fade-in">
               <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300">
                  <LayoutGrid size={32} />
               </div>
               <h3 className="text-xl font-black text-gray-900 uppercase">Module Under Enhancement</h3>
               <p className="text-gray-400 font-bold mt-2">We are refining the detailed history view for you.</p>
               <button onClick={() => setActiveTab('overview')} className="mt-8 text-green-600 text-xs font-black uppercase tracking-widest hover:underline">Return to Overview</button>
            </div>
          )}
        </div>
      </div>

      {/* MODAL: Add Health Log */}
      {showLogModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-[3rem] w-full max-w-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="p-8 border-b border-gray-50 flex items-center justify-between bg-gray-50/50">
              <div>
                <h3 className="text-xl font-black text-gray-900 tracking-tight">Record Daily Health Log</h3>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Patient: {selectedPatient?.fullName}</p>
              </div>
              <button onClick={() => setShowLogModal(false)} className="text-gray-400 hover:text-gray-900 transition-colors text-2xl font-black">&times;</button>
            </div>
            
            <form onSubmit={handleAddLog} className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest block mb-2">Blood Pressure (e.g. 120/80)</label>
                  <input 
                    type="text" required
                    className="w-full bg-gray-50 border-2 border-transparent rounded-2xl p-4 focus:border-green-500 outline-none font-bold text-sm"
                    value={newLog.vitals.bloodPressure}
                    onChange={(e) => setNewLog({...newLog, vitals: {...newLog.vitals, bloodPressure: e.target.value}})}
                  />
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest block mb-2">Temperature (°F)</label>
                  <input 
                    type="text" required
                    className="w-full bg-gray-50 border-2 border-transparent rounded-2xl p-4 focus:border-green-500 outline-none font-bold text-sm"
                    value={newLog.vitals.temperature}
                    onChange={(e) => setNewLog({...newLog, vitals: {...newLog.vitals, temperature: e.target.value}})}
                  />
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest block mb-2">Pulse Rate (bpm)</label>
                  <input 
                    type="text" required
                    className="w-full bg-gray-50 border-2 border-transparent rounded-2xl p-4 focus:border-green-500 outline-none font-bold text-sm"
                    value={newLog.vitals.pulse}
                    onChange={(e) => setNewLog({...newLog, vitals: {...newLog.vitals, pulse: e.target.value}})}
                  />
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest block mb-2">Sugar Level (mg/dL)</label>
                  <input 
                    type="text" required
                    className="w-full bg-gray-50 border-2 border-transparent rounded-2xl p-4 focus:border-green-500 outline-none font-bold text-sm"
                    value={newLog.vitals.sugarLevel}
                    onChange={(e) => setNewLog({...newLog, vitals: {...newLog.vitals, sugarLevel: e.target.value}})}
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest block mb-2">Activities (comma separated)</label>
                <input 
                  type="text" placeholder="Walking, Stretching, Breading exercises..."
                  className="w-full bg-gray-50 border-2 border-transparent rounded-2xl p-4 focus:border-green-500 outline-none font-bold text-sm"
                  value={newLog.activities}
                  onChange={(e) => setNewLog({...newLog, activities: e.target.value})}
                />
              </div>

              <div>
                <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest block mb-2">Mood / Mental State</label>
                <select 
                  className="w-full bg-gray-50 border-2 border-transparent rounded-2xl p-4 focus:border-green-500 outline-none font-bold text-sm appearance-none"
                  value={newLog.mood}
                  onChange={(e) => setNewLog({...newLog, mood: e.target.value})}
                >
                  <option value="happy">Happy / Energetic</option>
                  <option value="neutral">Neutral / Normal</option>
                  <option value="resting">Resting / Quiet</option>
                  <option value="sad">Sad / Low</option>
                  <option value="agitated">Agitated / Restless</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest block mb-2">Observation Notes</label>
                <textarea 
                  rows={3}
                  className="w-full bg-gray-50 border-2 border-transparent rounded-2xl p-4 focus:border-green-500 outline-none font-bold text-sm"
                  placeholder="Describe patient's condition, appetite, or any concerns..."
                  value={newLog.notes}
                  onChange={(e) => setNewLog({...newLog, notes: e.target.value})}
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button 
                  type="button"
                  onClick={() => setShowLogModal(false)}
                  className="flex-1 py-4 bg-gray-100 text-gray-500 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-gray-200 transition"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-2 px-12 py-4 bg-green-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-green-100 hover:bg-green-700 transition"
                >
                  Save Daily Log
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
