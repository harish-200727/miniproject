import React, { useState } from 'react';
import { 
  Heart, ShieldAlert, Sparkles, AlertTriangle, HelpCircle, 
  Database, Info, Smartphone, Users, GraduationCap, CheckCircle
} from 'lucide-react';
import { Donor, BloodBank, EmergencyRequest, BloodCamp } from './types';
import { INITIAL_DONORS, INITIAL_BLOOD_BANKS, INITIAL_CAMPS, INITIAL_REQUESTS } from './data';
import MobileEmulator from './components/MobileEmulator';
import AdminPanel from './components/AdminPanel';

export default function App() {
  // Shared Live Application Database/State
  const [donors, setDonors] = useState<Donor[]>(INITIAL_DONORS);
  const [requests, setRequests] = useState<EmergencyRequest[]>(INITIAL_REQUESTS);
  const [bloodBanks, setBloodBanks] = useState<BloodBank[]>(INITIAL_BLOOD_BANKS);
  const [camps, setCamps] = useState<BloodCamp[]>(INITIAL_CAMPS);

  // Add new donor (registered from the phone)
  const handleAddDonor = (newDonor: Donor) => {
    setDonors(prev => [newDonor, ...prev]);
  };

  // Add new emergency request (SOS broadcasted by hospital)
  const handleAddNewRequest = (newReq: EmergencyRequest) => {
    setRequests(prev => [newReq, ...prev]);
  };

  // Update request status (Pending -> Fulfilled / Cancelled)
  const handleUpdateRequestStatus = (id: string, status: 'Active' | 'Fulfilled' | 'Cancelled') => {
    setRequests(prev => prev.map(req => {
      if (req.id === id) {
        return { ...req, status };
      }
      return req;
    }));
  };

  // Respond to request (donor clicking "Accept SOS" inside phone)
  const handleAcceptRequest = (requestId: string) => {
    setRequests(prev => prev.map(req => {
      if (req.id === requestId) {
        return { 
          ...req, 
          responsesCount: req.responsesCount + 1,
          notifiedDonorsCount: Math.max(0, req.notifiedDonorsCount - 1)
        };
      }
      return req;
    }));
  };

  // Log new donation history (Hospital QR scanner registers a donation)
  const handleUpdateDonorHistory = (donorId: string, donationDate: string) => {
    setDonors(prev => prev.map(d => {
      if (d.id === donorId) {
        const nextDonationCount = d.totalDonations + 1;
        
        // Calculate new badges list
        const badges: string[] = [];
        if (nextDonationCount >= 1) badges.push('🩸 First Donation');
        if (nextDonationCount >= 5) badges.push('🏅 5 Donations');
        if (nextDonationCount >= 10) badges.push('🏆 Life Saver');

        return {
          ...d,
          lastDonationDate: donationDate,
          totalDonations: nextDonationCount,
          status: 'Recent Donor', // Marked recent donor (unavailable for 3 months)
          badges
        };
      }
      return d;
    }));
  };

  // RSVP / Join upcoming camps
  const handleUpdateCampRegisteredCount = (campId: string, delta: number) => {
    setCamps(prev => prev.map(c => {
      if (c.id === campId) {
        return {
          ...c,
          registeredCount: c.registeredCount + delta,
          hasJoined: delta > 0
        };
      }
      return c;
    }));
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-rose-500 selection:text-white pb-12" id="app-root">
      
      {/* Top Banner / Hero Segment */}
      <header className="bg-slate-950 border-b border-slate-800/80 sticky top-0 z-40" id="global-header">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-rose-600 rounded-2xl shadow-lg shadow-rose-900/20 animate-pulse">
              <Heart className="w-6 h-6 text-white fill-white" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-lg font-black tracking-tight uppercase text-white">Emergency Blood Donor System</h1>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-950 text-rose-300 border border-rose-500/30">
                  FINAL YEAR PROJECT PROTOTYPE
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">Real-time Avadi & Villivakkam SOS Alerts, QR Verification & AI Forecasting Dashboard</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 flex-wrap">
            <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-semibold bg-emerald-950/40 px-3 py-1.5 rounded-xl border border-emerald-500/20">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping"></span>
              Live Synchronization Enabled
            </div>
            <div className="text-[11px] text-slate-400 font-medium hidden sm:block bg-slate-800/50 px-3 py-1.5 rounded-xl border border-slate-700/40">
              Local Time: <strong>2026-07-14</strong> (Chennai Zone)
            </div>
          </div>

        </div>
      </header>

      {/* Intro Tutorial Alert Bar */}
      <div className="max-w-7xl mx-auto px-4 mt-6 sm:px-6 lg:px-8">
        <div className="bg-slate-850 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row items-start gap-3.5">
          <div className="p-2 bg-indigo-500/10 text-indigo-400 rounded-xl">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">How to Present / Interact with this Project:</h4>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              This prototype is built with a **Dual-Persona Closed-Loop Architecture**. On the left, you can interact with the **Donor Mobile Application** inside the phone emulator. On the right, you can operate the **Hospital SOS Coordination Panel**.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-3">
              <div className="bg-slate-900/50 p-2.5 rounded-xl border border-slate-800/60">
                <span className="block text-[10px] font-bold text-rose-400 uppercase">Step 1: Broadcast SOS</span>
                <p className="text-[11px] text-slate-500 mt-0.5">Select &quot;O- Needed&quot; and Avadi zone in the Hospital Panel, then click Broadcast SOS.</p>
              </div>
              <div className="bg-slate-900/50 p-2.5 rounded-xl border border-slate-800/60">
                <span className="block text-[10px] font-bold text-indigo-400 uppercase">Step 2: Accept Alert</span>
                <p className="text-[11px] text-slate-500 mt-0.5">Look at the Donor Phone on the left! Click &quot;Accept SOS&quot; on the simulated push notification card.</p>
              </div>
              <div className="bg-slate-900/50 p-2.5 rounded-xl border border-slate-800/60">
                <span className="block text-[10px] font-bold text-emerald-400 uppercase">Step 3: Scan QR & Log</span>
                <p className="text-[11px] text-slate-500 mt-0.5">Go to the &quot;Verify QR&quot; tab on the hospital side, select that donor, and click Log Donation to reward badges.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 mt-6 sm:px-6 lg:px-8" id="master-panel-layout">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: Donor Mobile App Simulator */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center space-y-3" id="donor-emulator-section">
            <div className="flex items-center gap-1.5 text-xs text-slate-400 font-bold uppercase tracking-wider bg-slate-800/40 px-3 py-1 rounded-full border border-slate-700/30">
              <Smartphone className="w-3.5 h-3.5 text-slate-400" /> Persona A: Donor Mobile Device
            </div>
            
            <MobileEmulator 
              donors={donors}
              requests={requests}
              camps={camps}
              onAcceptRequest={handleAcceptRequest}
              onAddDonor={handleAddDonor}
              onUpdateCampRegisteredCount={handleUpdateCampRegisteredCount}
            />
          </div>

          {/* RIGHT: Hospital Portal & Coordinator Dashboard */}
          <div className="lg:col-span-7 flex flex-col space-y-3" id="admin-hub-section">
            <div className="flex items-center gap-1.5 text-xs text-slate-400 font-bold uppercase tracking-wider bg-slate-800/40 px-3 py-1 rounded-full border border-slate-700/30 self-start">
              <Database className="w-3.5 h-3.5 text-slate-400" /> Persona B: Hospital & Coordinator Panel
            </div>

            <AdminPanel 
              requests={requests}
              donors={donors}
              bloodBanks={bloodBanks}
              onAddNewRequest={handleAddNewRequest}
              onUpdateRequestStatus={handleUpdateRequestStatus}
              onUpdateDonorHistory={handleUpdateDonorHistory}
            />
          </div>

        </div>
      </main>

    </div>
  );
}
