'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { getPatients, createPatient } from '../../../services/patient.service';
import { useAuth } from '../../../store/AuthContext';
import { User, Activity, MapPin, Calendar, Plus, X, AlertCircle } from 'lucide-react';

export default function PatientsPage() {
  const { user } = useAuth();
  const [patients, setPatients] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  
  const [newPatient, setNewPatient] = useState({
    fullName: '',
    age: '',
    gender: 'male',
    medicalNeeds: '',
    address: '',
  });

  const fetchPatients = async () => {
    try {
      const response = await getPatients();
      setPatients(response.data || []);
    } catch (error) {
      console.error("Error fetching patients:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.role === 'family') {
      fetchPatients();
    }
  }, [user]);

  const handleAddPatient = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    if (!newPatient.fullName || !newPatient.age || !newPatient.medicalNeeds || !newPatient.address) {
      setError("Please fill in all required fields.");
      setSubmitting(false);
      return;
    }

    try {
      const ageNum = parseInt(newPatient.age);
      if (isNaN(ageNum)) {
        throw new Error("Age must be a valid number");
      }

      const response = await createPatient({
        ...newPatient,
        age: ageNum
      });
      
      console.log("Success:", response);
      setShowAddModal(false);
      setNewPatient({ fullName: '', age: '', gender: 'male', medicalNeeds: '', address: '' });
      fetchPatients();
    } catch (err: any) {
      console.error("Full Error Object:", err);
      const serverMsg = err.response?.data?.message;
      const status = err.response?.status;
      
      if (status === 403) {
        setError("Access Denied: Only Family accounts can add patients. Are you logged in as a Caregiver?");
      } else if (serverMsg) {
        setError(serverMsg);
      } else {
        setError(err.message || "Failed to add patient profile. Check server connection.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (user?.role !== 'family' && !loading) {
    return (
      <div className="p-20 text-center space-y-4">
        <div className="bg-red-50 text-red-700 p-8 rounded-[2.5rem] border border-red-100 inline-block">
          <AlertCircle size={40} className="mx-auto mb-4" />
          <h2 className="text-xl font-black uppercase tracking-tight">Access Restricted</h2>
          <p className="font-medium mt-2">Only Family accounts can manage patient profiles.</p>
          <p className="text-xs mt-4 opacity-60">Your current role: <span className="font-black uppercase">{user?.role}</span></p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">Family Members</h1>
          <p className="text-gray-500 font-medium mt-1">Manage healthcare profiles for your loved ones.</p>
        </div>
        <button 
          onClick={() => {
            setError('');
            setShowAddModal(true);
          }}
          className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-black hover:bg-blue-700 transition shadow-xl shadow-blue-100 flex items-center gap-2 uppercase tracking-widest text-xs"
        >
          <Plus size={16} /> Add New Profile
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ) : patients.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {patients.map((patient) => (
            <div key={patient._id} className="bg-white border border-gray-100 rounded-[2.5rem] p-8 shadow-sm hover:shadow-xl transition-all group">
              <div className="flex items-center gap-5 mb-8">
                <div className="h-16 w-16 bg-blue-50 text-blue-600 rounded-[1.5rem] flex items-center justify-center text-2xl font-black border-4 border-white shadow-lg">
                  {patient.fullName.charAt(0)}
                </div>
                <div>
                  <h3 className="font-black text-gray-900 text-xl tracking-tight">{patient.fullName}</h3>
                  <div className="flex items-center gap-2 text-gray-400 font-bold text-[10px] uppercase tracking-widest mt-1">
                    <Calendar size={12} className="text-blue-400" />
                    {patient.age} yrs • {patient.gender}
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Activity size={16} className="text-green-500 shrink-0 mt-1" />
                  <p className="text-gray-600 text-sm font-medium leading-relaxed italic line-clamp-2">"{patient.medicalNeeds}"</p>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin size={16} className="text-red-400 shrink-0 mt-1" />
                  <p className="text-gray-900 font-bold text-sm">{patient.address}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-[3rem] border border-dashed border-gray-200 py-32 text-center">
          <div className="h-20 w-20 bg-gray-50 text-gray-300 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">👤</div>
          <h3 className="text-xl font-black text-gray-900 uppercase tracking-tight">No Profiles Yet</h3>
          <p className="text-gray-400 font-medium max-w-xs mx-auto">Create a profile for your family member to start booking professional care.</p>
        </div>
      )}

      {showAddModal && (
        <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-md flex items-center justify-center z-50 p-6 overflow-y-auto">
          <div className="bg-white rounded-[3rem] max-w-xl w-full p-10 shadow-2xl relative animate-in fade-in zoom-in duration-300">
            <button onClick={() => setShowAddModal(false)} className="absolute top-8 right-8 text-gray-400 hover:text-gray-900 transition"><X size={24} /></button>
            <h2 className="text-3xl font-black mb-2 text-gray-900 tracking-tight">New Patient Profile</h2>
            <p className="text-gray-500 font-medium mb-8">Provide medical details for the caregiver.</p>
            
            <form onSubmit={handleAddPatient} className="space-y-6">
              {error && (
                <div className="p-4 bg-red-50 text-red-600 rounded-2xl text-[11px] font-black uppercase tracking-widest border border-red-100">
                  ⚠️ {error}
                </div>
              )}
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-2">Full Name</label>
                <input className="w-full bg-gray-50 p-4 rounded-2xl border-2 border-transparent focus:border-blue-500 outline-none font-bold" value={newPatient.fullName} onChange={e => setNewPatient({...newPatient, fullName: e.target.value})} required />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-2">Age</label>
                  <input type="number" className="w-full bg-gray-50 p-4 rounded-2xl border-2 border-transparent focus:border-blue-500 outline-none font-bold" value={newPatient.age} onChange={e => setNewPatient({...newPatient, age: e.target.value})} required />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-2">Gender</label>
                  <select className="w-full bg-gray-50 p-4 rounded-2xl border-2 border-transparent focus:border-blue-500 outline-none font-bold appearance-none" value={newPatient.gender} onChange={e => setNewPatient({...newPatient, gender: e.target.value})}>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-2">Medical Conditions</label>
                <textarea className="w-full bg-gray-50 p-4 rounded-2xl border-2 border-transparent focus:border-blue-500 outline-none font-bold h-24 resize-none" value={newPatient.medicalNeeds} onChange={e => setNewPatient({...newPatient, medicalNeeds: e.target.value})} required />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-2">Home Address</label>
                <input className="w-full bg-gray-50 p-4 rounded-2xl border-2 border-transparent focus:border-blue-500 outline-none font-bold" value={newPatient.address} onChange={e => setNewPatient({...newPatient, address: e.target.value})} required />
              </div>
              <button type="submit" disabled={submitting} className="w-full bg-blue-600 text-white rounded-[1.5rem] font-black py-5 shadow-xl shadow-blue-100 hover:bg-blue-700 transition disabled:bg-gray-200 uppercase text-xs tracking-widest">
                {submitting ? 'Creating...' : 'Save Member Profile'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
