import React, { useState } from 'react';
import { 
  Plus, Bell, History, Database, QrCode, FileText, CheckCircle, 
  MapPin, ShieldCheck, TrendingUp, AlertTriangle, Hospital, ShieldAlert,
  Smartphone, UserCheck, RefreshCw, Layers, Award, Sparkles, Check, Trash2, Search
} from 'lucide-react';
import { EmergencyRequest, BloodGroup, Zone, UrgencyLevel, Donor, BloodBank } from '../types';
import { CHENNAI_ZONES, BLOOD_GROUPS, CURRENT_DATE_STR, getDonorBadges } from '../data';
import PredictionChart from './PredictionChart';

interface AdminPanelProps {
  requests: EmergencyRequest[];
  donors: Donor[];
  bloodBanks: BloodBank[];
  onAddNewRequest: (req: EmergencyRequest) => void;
  onUpdateRequestStatus: (id: string, status: 'Active' | 'Fulfilled' | 'Cancelled') => void;
  onUpdateDonorHistory: (donorId: string, donationDate: string) => void;
}

export default function AdminPanel({
  requests,
  donors,
  bloodBanks,
  onAddNewRequest,
  onUpdateRequestStatus,
  onUpdateDonorHistory
}: AdminPanelProps) {
  // Tabs
  const [activeTab, setActiveTab] = useState<'broadcast' | 'verify' | 'analytics' | 'inventory'>('broadcast');

  // New Request Form State
  const [hospitalName, setHospitalName] = useState<string>('Apollo Speciality Hospitals');
  const [contactPhone, setContactPhone] = useState<string>('044-28290200');
  const [reqBloodGroup, setReqBloodGroup] = useState<BloodGroup>('O-');
  const [reqZone, setReqZone] = useState<Zone>('Avadi');
  const [reqUrgency, setReqUrgency] = useState<UrgencyLevel>('Critical');
  const [reqUnits, setReqUnits] = useState<number>(2);
  const [isHospitalVerified, setIsHospitalVerified] = useState<boolean>(true);

  // QR Verification Simulator States
  const [selectedDonorForScan, setSelectedDonorForScan] = useState<string>('DON-002'); // Priya Dharshini as default
  const [scannedDonor, setScannedDonor] = useState<Donor | null>(null);
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [scanSuccess, setScanSuccess] = useState<boolean>(false);
  const [donationLogged, setDonationLogged] = useState<boolean>(false);

  // Blood Inventory Search states
  const [invFilterGroup, setInvFilterGroup] = useState<BloodGroup | 'All'>('All');
  const [invFilterZone, setInvFilterZone] = useState<Zone | 'All'>('All');

  // Pre-verified Hospitals List for presentation
  const PRE_VERIFIED_HOSPITALS = [
    { name: 'Apollo Speciality Hospitals', phone: '044-28290200', zone: 'Mylapore' },
    { name: 'Madras Medical Mission', phone: '044-26565961', zone: 'Anna Nagar' },
    { name: 'SRMC Porur', phone: '044-45928500', zone: 'Avadi' },
    { name: 'MGM Healthcare', phone: '044-45244244', zone: 'Guindy' },
    { name: 'Gleneagles Global Health City', phone: '044-44777000', zone: 'Tambaram' }
  ];

  // Handle hospital select change
  const handleHospitalChange = (name: string) => {
    setHospitalName(name);
    const matched = PRE_VERIFIED_HOSPITALS.find(h => h.name === name);
    if (matched) {
      setContactPhone(matched.phone);
      // Try to match zone if valid
      const zoneMatch = CHENNAI_ZONES.find(z => z === matched.zone);
      if (zoneMatch) setReqZone(zoneMatch);
    }
  };

  // Submit Emergency Request SOS (Broadcast)
  const handleSOSSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Count how many matching eligible donors exist in the selected zone with this blood type
    const matchingDonors = donors.filter(d => 
      d.bloodGroup === reqBloodGroup && 
      d.zone === reqZone && 
      d.status === 'Available'
    );

    const newRequest: EmergencyRequest = {
      id: `REQ-${Date.now().toString().slice(-4)}`,
      hospitalName,
      contactPhone,
      bloodGroup: reqBloodGroup,
      zone: reqZone,
      urgency: reqUrgency,
      unitsRequired: reqUrgency === 'Critical' ? reqUnits + 1 : reqUnits, // critical automatically flags extra units
      requestedAt: new Date().toISOString(),
      status: 'Active',
      responsesCount: 0,
      notifiedDonorsCount: Math.max(1, matchingDonors.length * 3 + 2) // realistic fallback count of reachable contacts
    };

    onAddNewRequest(newRequest);
    alert(`🚨 EMERGENCY SOS BROADCAST SENT SUCCESSFULLY!\n\nAlert dispatched to ${newRequest.notifiedDonorsCount} registered donors in ${reqZone} zone with ${reqBloodGroup} group.`);
  };

  // Simulate scanning QR Code
  const handleQRScan = () => {
    setIsScanning(true);
    setScanSuccess(false);
    setScannedDonor(null);
    setDonationLogged(false);

    setTimeout(() => {
      const matched = donors.find(d => d.id === selectedDonorForScan);
      if (matched) {
        setScannedDonor(matched);
        setScanSuccess(true);
      }
      setIsScanning(false);
    }, 1500);
  };

  // Record a real-time donation
  const handleLogDonation = () => {
    if (!scannedDonor) return;

    // Trigger update in main App state
    onUpdateDonorHistory(scannedDonor.id, CURRENT_DATE_STR);
    
    // Update local verified record view
    const nextDonations = scannedDonor.totalDonations + 1;
    setScannedDonor({
      ...scannedDonor,
      totalDonations: nextDonations,
      lastDonationDate: CURRENT_DATE_STR,
      status: 'Recent Donor',
      badges: getDonorBadges(nextDonations)
    });
    setDonationLogged(true);
  };

  return (
    <div className="flex-1 bg-slate-50 rounded-3xl p-6 border border-slate-200/60 shadow-lg flex flex-col justify-between" id="admin-panel-root">
      
      {/* Top Coordinator Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-5 mb-5 gap-3">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-rose-600 rounded-2xl text-white shadow-md">
            <Hospital className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-black text-slate-800 tracking-tight">Hospital SOS Hub & Coordinator</h2>
              <span className="flex items-center gap-1 text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full border border-emerald-300">
                <ShieldCheck className="w-3 h-3" /> VERIFIED BACKEND
              </span>
            </div>
            <p className="text-xs text-slate-500">Dispatch instant notifications, scan digital IDs, and analyze emergency blood stockpiles.</p>
          </div>
        </div>

        {/* PERSISTENT EMERGENCY PRIORITY INDICATORS */}
        <div className="flex gap-2 text-[10px] bg-white p-2 rounded-xl border border-slate-100 self-start sm:self-center shadow-xs">
          <span className="flex items-center gap-1 font-semibold text-rose-600">🔴 Critical &lt;30m</span>
          <span className="flex items-center gap-1 font-semibold text-orange-600">🟠 Urgent &lt;2h</span>
          <span className="flex items-center gap-1 font-semibold text-emerald-600">🟢 Normal &lt;24h</span>
        </div>
      </div>

      {/* Tabs Row */}
      <div className="flex gap-1.5 border-b border-slate-200/60 pb-3 mb-5 overflow-x-auto">
        <button
          type="button"
          onClick={() => setActiveTab('broadcast')}
          className={`flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer shrink-0 ${
            activeTab === 'broadcast'
              ? 'bg-rose-600 text-white shadow-md'
              : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200'
          }`}
          id="admin-tab-sos"
        >
          <Bell className="w-4 h-4" /> Broadcast SOS Emergency
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('verify')}
          className={`flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer shrink-0 ${
            activeTab === 'verify'
              ? 'bg-rose-600 text-white shadow-md'
              : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200'
          }`}
          id="admin-tab-qr"
        >
          <QrCode className="w-4 h-4" /> Verify QR Donor ID
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('analytics')}
          className={`flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer shrink-0 ${
            activeTab === 'analytics'
              ? 'bg-rose-600 text-white shadow-md'
              : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200'
          }`}
          id="admin-tab-ai"
        >
          <TrendingUp className="w-4 h-4" /> AI Demand Predictor
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('inventory')}
          className={`flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer shrink-0 ${
            activeTab === 'inventory'
              ? 'bg-rose-600 text-white shadow-md'
              : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200'
          }`}
          id="admin-tab-inventory"
        >
          <Layers className="w-4 h-4" /> Blood Bank Inventories
        </button>
      </div>

      {/* VIEWPORT CONTROLLER */}
      <div className="flex-1 min-h-[420px]" id="admin-viewport">
        
        {/* TAB 1: SOS BROADCAST & ACTIVE REQUESTS */}
        {activeTab === 'broadcast' && (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
            
            {/* Left SOS form */}
            <div className="xl:col-span-5 bg-white p-5 rounded-2xl border border-slate-200/60 shadow-xs space-y-4">
              <div className="flex items-center gap-1.5">
                <ShieldAlert className="w-4.5 h-4.5 text-rose-600" />
                <h3 className="font-extrabold text-slate-800 text-sm uppercase">Create Verified SOS Alert</h3>
              </div>

              <form onSubmit={handleSOSSubmit} className="space-y-3.5">
                
                {/* Hospital Selection */}
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">Hospital Name</label>
                    <span className="text-[9px] text-emerald-600 font-extrabold uppercase">✓ Pre-Verified</span>
                  </div>
                  <select
                    value={hospitalName}
                    onChange={(e) => handleHospitalChange(e.target.value)}
                    className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-700 font-medium"
                    id="sos-hospital-select"
                  >
                    {PRE_VERIFIED_HOSPITALS.map((h, i) => (
                      <option key={i} value={h.name}>{h.name}</option>
                    ))}
                  </select>
                </div>

                {/* Grid Inputs */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Blood Group Required</label>
                    <select
                      value={reqBloodGroup}
                      onChange={(e) => setReqBloodGroup(e.target.value as BloodGroup)}
                      className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-700 font-bold"
                      id="sos-bloodgroup-select"
                    >
                      {BLOOD_GROUPS.map(g => (
                        <option key={g} value={g}>{g}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Target Zone (Chennai)</label>
                    <select
                      value={reqZone}
                      onChange={(e) => setReqZone(e.target.value as Zone)}
                      className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-700"
                      id="sos-zone-select"
                    >
                      {CHENNAI_ZONES.map(z => (
                        <option key={z} value={z}>{z}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Urgency Level</label>
                    <select
                      value={reqUrgency}
                      onChange={(e) => setReqUrgency(e.target.value as UrgencyLevel)}
                      className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-700 font-semibold"
                      id="sos-urgency-select"
                    >
                      <option value="Critical">🔴 Critical (within 30 mins)</option>
                      <option value="Urgent">🟠 Urgent (within 2 hours)</option>
                      <option value="Normal">🟢 Normal (within 24 hours)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Required Units</label>
                    <input
                      type="number"
                      min={1}
                      max={15}
                      value={reqUnits}
                      onChange={(e) => setReqUnits(Number(e.target.value))}
                      className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-700 font-bold"
                      id="sos-units-input"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Contact Details</label>
                  <input
                    type="tel"
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-700"
                    placeholder="Enter phone number"
                  />
                </div>

                {/* ONE TAP SOS BUTTON */}
                <button
                  type="submit"
                  className="w-full mt-2 py-3 bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs uppercase tracking-widest rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer animate-pulse hover:animate-none"
                  id="one-tap-sos-btn"
                >
                  <ShieldAlert className="w-4 h-4 fill-white" /> ONE-TAP SOS BROADCAST 🩸
                </button>
              </form>
            </div>

            {/* Right Active Emergency Requests List */}
            <div className="xl:col-span-7 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-slate-800 text-sm uppercase tracking-wider flex items-center gap-1.5">
                  <History className="w-4.5 h-4.5 text-indigo-500" /> Active Emergency Broadcaster logs
                </h3>
                <span className="text-xs text-slate-500">Real-Time Sync active</span>
              </div>

              <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
                {requests.map((req) => (
                  <div key={req.id} className={`bg-white rounded-2xl p-4 border transition-all ${
                    req.status === 'Active' ? 'border-rose-300 shadow-md ring-1 ring-rose-300/30' : 'border-slate-200'
                  }`}>
                    
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="px-2 py-0.5 bg-rose-600 text-white font-extrabold text-[11px] rounded-lg shadow-sm">
                            {req.bloodGroup}
                          </span>
                          <span className={`px-2 py-0.5 text-[9px] font-bold rounded-md border uppercase ${
                            req.urgency === 'Critical' 
                              ? 'bg-rose-50 border-rose-200 text-rose-700' 
                              : req.urgency === 'Urgent'
                              ? 'bg-amber-50 border-amber-200 text-amber-700'
                              : 'bg-emerald-50 border-emerald-200 text-emerald-700'
                          }`}>
                            {req.urgency}
                          </span>
                          <span className="text-[10px] text-slate-400 font-medium">{new Date(req.requestedAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                        </div>
                        <h4 className="font-extrabold text-slate-800 text-sm mt-1.5">{req.hospitalName}</h4>
                        <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" /> Zone: <strong>{req.zone}</strong> | Phone: {req.contactPhone}
                        </p>
                      </div>

                      {/* STATS COUNT */}
                      <div className="text-right flex flex-col items-end gap-1.5">
                        <div className="bg-slate-50 border border-slate-100 p-2 rounded-xl text-center min-w-[85px]">
                          <span className="block text-[9px] text-slate-400 font-bold uppercase">RESPONSES</span>
                          <span className="text-sm font-black text-rose-600 animate-pulse">{req.responsesCount} Accepted</span>
                        </div>
                        <span className="text-[10px] text-slate-400">Notified: {req.notifiedDonorsCount}</span>
                      </div>
                    </div>

                    {/* ACTIONS FOR SOS COORD */}
                    {req.status === 'Active' && (
                      <div className="flex items-center justify-end gap-2 mt-3 pt-3 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() => onUpdateRequestStatus(req.id, 'Cancelled')}
                          className="px-3 py-1.5 text-[10px] font-bold text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-all"
                          id={`cancel-request-btn-${req.id}`}
                        >
                          Cancel Request
                        </button>
                        <button
                          type="button"
                          onClick={() => onUpdateRequestStatus(req.id, 'Fulfilled')}
                          className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[10px] font-bold shadow-xs transition-all flex items-center gap-1 cursor-pointer"
                          id={`fulfill-request-btn-${req.id}`}
                        >
                          <Check className="w-3 h-3" /> Mark Fulfilled
                        </button>
                      </div>
                    )}

                    {req.status !== 'Active' && (
                      <div className="flex items-center justify-end mt-2 text-[10px] text-slate-400 font-bold uppercase gap-1">
                        <CheckCircle className={`w-3.5 h-3.5 ${req.status === 'Fulfilled' ? 'text-emerald-500' : 'text-slate-300'}`} />
                        Status: {req.status}
                      </div>
                    )}

                  </div>
                ))}

                {requests.length === 0 && (
                  <div className="text-center py-10 bg-white border border-slate-200/60 rounded-2xl text-slate-400">
                    No historic request logs available.
                  </div>
                )}
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: QR DONOR VERIFICATION SIMULATOR */}
        {activeTab === 'verify' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="qr-verification-dashboard">
            
            {/* Camera feed Mock on Left */}
            <div className="lg:col-span-5 bg-slate-900 text-white rounded-2xl p-5 border border-slate-800 shadow-xl flex flex-col justify-between gap-5 relative overflow-hidden">
              <div className="absolute top-2 right-2 flex items-center gap-1.5 bg-rose-500/20 px-2.5 py-1 rounded-full text-rose-300 text-[10px] font-bold">
                <Smartphone className="w-3.5 h-3.5 animate-pulse" /> SCANNER ACTIVE
              </div>

              <div>
                <h3 className="font-bold text-sm text-slate-100 uppercase tracking-wider flex items-center gap-1.5">
                  <QrCode className="w-4 h-4 text-rose-500" /> Digital QR Code Scanner
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">Select a digital donor below to scan their ID QR.</p>
              </div>

              {/* SIMULATOR VIEWER SCREEN */}
              <div className="aspect-square bg-slate-950 rounded-xl border border-slate-800 relative flex items-center justify-center overflow-hidden">
                
                {/* Visual Camera Scan Line effect */}
                {isScanning && (
                  <div className="absolute left-0 right-0 h-1 bg-rose-500 animate-[bounce_1.5s_infinite] shadow-md z-20"></div>
                )}

                {isScanning ? (
                  <div className="text-center space-y-2 z-10">
                    <RefreshCw className="w-10 h-10 text-rose-500 animate-spin mx-auto" />
                    <p className="text-xs font-bold text-rose-300">Decrypting QR ID Token...</p>
                  </div>
                ) : scanSuccess && scannedDonor ? (
                  <div className="text-center space-y-2 z-10 p-4">
                    <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/30 animate-bounce">
                      <UserCheck className="w-9 h-9" />
                    </div>
                    <p className="text-sm font-bold text-emerald-400">Donor Verified Successfully!</p>
                    <p className="text-[11px] text-slate-400">Match ID: {scannedDonor.id}</p>
                  </div>
                ) : (
                  <div className="text-center p-6 text-slate-500 space-y-3">
                    <QrCode className="w-16 h-16 text-slate-700 mx-auto" />
                    <p className="text-xs">Point coordinator camera at donor&apos;s digital passport screen.</p>
                  </div>
                )}
              </div>

              {/* Selector for Simulation */}
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800/80 space-y-2">
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Select Donor Device to Scan</label>
                <div className="flex gap-2">
                  <select
                    value={selectedDonorForScan}
                    onChange={(e) => setSelectedDonorForScan(e.target.value)}
                    className="flex-1 text-xs bg-slate-900 text-white border border-slate-700 rounded-lg px-2.5 py-1.5 focus:outline-hidden"
                    id="scanner-donor-select"
                  >
                    {donors.map(d => (
                      <option key={d.id} value={d.id}>{d.name} ({d.bloodGroup} - {d.zone})</option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={handleQRScan}
                    className="px-4 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-xs font-bold transition-all cursor-pointer"
                    id="trigger-qr-scan-btn"
                  >
                    Scan QR
                  </button>
                </div>
              </div>
            </div>

            {/* Right details of Scanned Donor on Scanner Feed */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div className="bg-white border border-slate-200/60 rounded-2xl p-5 shadow-xs h-full flex flex-col justify-between gap-5">
                
                <div>
                  <h3 className="font-bold text-slate-800 text-sm uppercase tracking-wider mb-3">Donor Digital Profile Passport</h3>
                  
                  {scannedDonor ? (
                    <div className="space-y-4" id="scanned-donor-profile">
                      {/* Donor stats */}
                      <div className="flex items-start justify-between bg-slate-50 border border-slate-100 p-4 rounded-2xl">
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-base font-black text-slate-800">{scannedDonor.name}</span>
                            <span className="px-1.5 py-0.5 bg-emerald-100 text-emerald-800 font-extrabold text-[9px] rounded-md border border-emerald-300 uppercase">✓ Verified</span>
                          </div>
                          <p className="text-xs text-slate-500 mt-1">Age: {scannedDonor.age} yrs | Weight: {scannedDonor.weight} kg</p>
                          <p className="text-xs text-slate-500 mt-0.5">Phone: <strong>{scannedDonor.phone}</strong> | Email: {scannedDonor.email}</p>
                          <p className="text-xs text-slate-500 mt-0.5">Location: {scannedDonor.zone}</p>
                        </div>

                        <div className="text-center">
                          <div className="w-14 h-14 bg-rose-50 text-rose-600 font-black text-xl rounded-full flex items-center justify-center border border-rose-200 shadow-inner">
                            {scannedDonor.bloodGroup}
                          </div>
                        </div>
                      </div>

                      {/* Detailed Donor history indicators */}
                      <div className="grid grid-cols-2 gap-3">
                        <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                          <span className="block text-[9px] text-slate-400 font-bold uppercase">AVAILABILITY (3M RULE)</span>
                          <span className={`text-xs font-bold ${scannedDonor.status === 'Available' ? 'text-emerald-600' : 'text-amber-500'}`}>
                            {scannedDonor.status === 'Available' ? '🟢 Eligible (Passed 3m)' : '🟡 Donated within 3m'}
                          </span>
                        </div>
                        <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                          <span className="block text-[9px] text-slate-400 font-bold uppercase">LAST DONATION DATE</span>
                          <span className="text-xs font-bold text-slate-700">{scannedDonor.lastDonationDate || 'Never Donated'}</span>
                        </div>
                      </div>

                      {/* Earned badges tracker */}
                      <div>
                        <span className="block text-[10px] text-slate-400 font-bold uppercase mb-1.5">Donor Reward Badges Earned</span>
                        <div className="flex flex-wrap gap-1.5">
                          {getDonorBadges(scannedDonor.totalDonations).map((b, idx) => (
                            <span key={idx} className="flex items-center gap-1 text-[10px] bg-amber-50 text-amber-800 font-extrabold border border-amber-200 px-2.5 py-0.5 rounded-full">
                              <Award className="w-3.5 h-3.5 text-amber-600" /> {b}
                            </span>
                          ))}
                          {scannedDonor.totalDonations === 0 && (
                            <span className="text-xs text-slate-400 font-medium">New donor. First donation will award the &quot;First Donation&quot; badge!</span>
                          )}
                        </div>
                      </div>

                    </div>
                  ) : (
                    <div className="py-12 text-center text-slate-400 text-xs">
                      No active scan profile decrypted. Run the simulator scanner on the left.
                    </div>
                  )}
                </div>

                {/* LOG NEW DONATION TRIGGER */}
                {scannedDonor && (
                  <div className="border-t border-slate-100 pt-4 mt-auto">
                    {donationLogged ? (
                      <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl flex items-center gap-2 text-xs font-bold">
                        <CheckCircle className="w-4.5 h-4.5 text-emerald-600" />
                        <span>Success! Blood donation logged. 3-Month eligibility cycle updated. Reward points & badges dispatched.</span>
                      </div>
                    ) : (
                      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                        <div>
                          <span className="block text-xs font-bold text-slate-700">Record Today&apos;s Donation</span>
                          <p className="text-[11px] text-slate-500">Will increment total donation logs & update eligibility constraints.</p>
                        </div>
                        <button
                          type="button"
                          onClick={handleLogDonation}
                          className="w-full sm:w-auto px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center justify-center gap-1 cursor-pointer"
                          id="log-donation-btn"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-white" /> Log Donation & Reward Badges
                        </button>
                      </div>
                    )}
                  </div>
                )}

              </div>
            </div>

          </div>
        )}

        {/* TAB 3: AI PREDICTIVE DEMAND */}
        {activeTab === 'analytics' && (
          <div className="space-y-4">
            <PredictionChart />
          </div>
        )}

        {/* TAB 4: BLOOD BANKS STOCKS */}
        {activeTab === 'inventory' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200/60 shadow-xs">
              <div className="flex items-center gap-1.5">
                <Database className="w-4.5 h-4.5 text-indigo-500" />
                <h3 className="font-extrabold text-slate-800 text-sm uppercase">Chennai Blood Bank Stocks</h3>
              </div>
              
              {/* Filters */}
              <div className="flex items-center gap-2">
                <select
                  value={invFilterGroup}
                  onChange={(e) => setInvFilterGroup(e.target.value as BloodGroup | 'All')}
                  className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5"
                  id="inv-filter-group"
                >
                  <option value="All">All Blood Groups</option>
                  {BLOOD_GROUPS.map(g => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>

                <select
                  value={invFilterZone}
                  onChange={(e) => setInvFilterZone(e.target.value as Zone | 'All')}
                  className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5"
                  id="inv-filter-zone"
                >
                  <option value="All">All Zones</option>
                  {CHENNAI_ZONES.map(z => (
                    <option key={z} value={z}>{z}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4" id="blood-banks-inventory-grid">
              {bloodBanks
                .filter(b => invFilterZone === 'All' || b.zone === invFilterZone)
                .map((bank) => (
                  <div key={bank.id} className="bg-white rounded-2xl p-4 border border-slate-200/60 shadow-xs flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex justify-between items-start gap-1">
                        <h4 className="font-extrabold text-slate-800 text-sm">{bank.name}</h4>
                        <span className="px-1.5 py-0.5 bg-indigo-50 text-indigo-700 font-extrabold text-[9px] rounded-sm border border-indigo-200 uppercase">{bank.zone}</span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1">{bank.address}</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">📞 Phone: {bank.phone}</p>
                    </div>

                    <div className="border-t border-slate-50 pt-2.5">
                      <span className="block text-[9px] text-slate-400 font-bold uppercase mb-1.5">BLOOD STOCKS (UNITS)</span>
                      <div className="grid grid-cols-4 gap-1.5">
                        {Object.entries(bank.stocks)
                          .filter(([g]) => invFilterGroup === 'All' || g === invFilterGroup)
                          .map(([group, val]) => (
                            <div key={group} className="bg-slate-50 border border-slate-100 p-1.5 rounded-lg text-center">
                              <span className="block text-[10px] font-bold text-slate-700">{group}</span>
                              <span className={`text-[11px] font-black ${
                                val <= 2 ? 'text-rose-600 animate-pulse' : val <= 5 ? 'text-amber-500' : 'text-slate-600'
                              }`}>{val}u</span>
                            </div>
                          ))}
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
