import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, User, Search, MapPin, Calendar, Award, QrCode, CheckCircle2, 
  AlertCircle, ShieldAlert, Sparkles, Send, ArrowRight, LogOut, Check, 
  MapPinHouse, Bell, Heart, Users, Activity, Clock
} from 'lucide-react';
import { Donor, BloodGroup, Zone, EmergencyRequest, BloodCamp } from '../types';
import { CHENNAI_ZONES, BLOOD_GROUPS, checkDonorStatus, getDonorBadges } from '../data';
import EligibilityChecker from './EligibilityChecker';

interface MobileEmulatorProps {
  donors: Donor[];
  requests: EmergencyRequest[];
  camps: BloodCamp[];
  onAcceptRequest: (requestId: string) => void;
  onAddDonor: (newDonor: Donor) => void;
  onUpdateCampRegisteredCount: (campId: string, delta: number) => void;
}

export default function MobileEmulator({
  donors,
  requests,
  camps,
  onAcceptRequest,
  onAddDonor,
  onUpdateCampRegisteredCount
}: MobileEmulatorProps) {
  // Mobile UI States
  const [activeTab, setActiveTab] = useState<'home' | 'search' | 'eligibility' | 'camps'>('home');
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(true);
  const [phoneNumber, setPhoneNumber] = useState<string>('9845123789'); // Defaults to Priya Dharshini for pre-login
  const [otpSent, setOtpSent] = useState<boolean>(false);
  const [otpCode, setOtpCode] = useState<string>('');
  const [loginError, setLoginError] = useState<string>('');
  
  // Logged-in donor state (linked to Priya Dharshini initially)
  const [currentDonor, setCurrentDonor] = useState<Donor | null>(donors.find(d => d.phone === '9845123789') || donors[1]);

  // Search Screen States
  const [searchGroup, setSearchGroup] = useState<BloodGroup>('O-');
  const [searchZone, setSearchZone] = useState<Zone>('Avadi');
  const [searchResults, setSearchResults] = useState<Donor[]>([]);
  const [hasSearched, setHasSearched] = useState<boolean>(false);

  // New Donor Registration State (for phone login if number is not found)
  const [isRegistering, setIsRegistering] = useState<boolean>(false);
  const [regName, setRegName] = useState<string>('');
  const [regGroup, setRegGroup] = useState<BloodGroup>('O+');
  const [regZone, setRegZone] = useState<Zone>('Velachery');
  const [regAge, setRegAge] = useState<number>(24);
  const [regWeight, setRegWeight] = useState<number>(62);

  // Simulated Alert State for the logged-in donor
  const [activeAlert, setActiveAlert] = useState<EmergencyRequest | null>(null);
  const [hasAcceptedActiveAlert, setHasAcceptedActiveAlert] = useState<boolean>(false);

  // Listen to new critical requests matching current donor's blood type
  useEffect(() => {
    if (isLoggedIn && currentDonor) {
      // Find active requests matching donor's blood group
      const matching = requests.find(r => r.status === 'Active' && r.bloodGroup === currentDonor.bloodGroup);
      if (matching) {
        // Trigger simulation of incoming SOS alert
        setActiveAlert(matching);
        setHasAcceptedActiveAlert(false);
      } else {
        setActiveAlert(null);
      }
    }
  }, [requests, isLoggedIn, currentDonor]);

  // Handle simulated login OTP request
  const handleSendOtp = () => {
    if (phoneNumber.length < 10) {
      setLoginError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setLoginError('');
    setOtpSent(true);
    // Auto-fill mock OTP for easier experience
    setOtpCode('123456');
  };

  // Handle simulated login verification
  const handleVerifyOtp = () => {
    if (otpCode !== '123456') {
      setLoginError('Invalid verification code. Use "123456" for demo.');
      return;
    }

    setLoginError('');
    const matched = donors.find(d => d.phone === phoneNumber);

    if (matched) {
      setCurrentDonor(matched);
      setIsLoggedIn(true);
      setOtpSent(false);
    } else {
      // Prompt donor profile registration since number is new
      setIsRegistering(true);
    }
  };

  // Handle new donor registration submit
  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName) {
      setLoginError('Name is required');
      return;
    }

    const newDonorRecord: Donor = {
      id: `DON-${Date.now().toString().slice(-3)}`,
      name: regName,
      phone: phoneNumber,
      bloodGroup: regGroup,
      zone: regZone,
      lastDonationDate: null,
      email: `${regName.toLowerCase().replace(/\s/g, '')}@email.com`,
      age: regAge,
      weight: regWeight,
      hasTattoo: false,
      hadFever: false,
      isVerified: true,
      totalDonations: 0,
      badges: [],
      status: 'Available'
    };

    onAddDonor(newDonorRecord);
    setCurrentDonor(newDonorRecord);
    setIsLoggedIn(true);
    setIsRegistering(false);
    setOtpSent(false);
  };

  // Logout
  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentDonor(null);
    setActiveTab('home');
    setPhoneNumber('');
    setOtpSent(false);
    setOtpCode('');
  };

  // Run Donor Search
  const handleSearch = () => {
    const results = donors.filter(d => d.bloodGroup === searchGroup && d.zone === searchZone);
    setSearchResults(results);
    setHasSearched(true);
  };

  // Handle Eligibility check completed from subcomponent
  const handleEligibilityCompleted = (isEligible: boolean) => {
    if (currentDonor) {
      const updatedDonor = { 
        ...currentDonor, 
        status: isEligible ? 'Available' as const : 'Ineligible' as const 
      };
      setCurrentDonor(updatedDonor);
      alert('Congratulations! Your eligibility passport has been updated on your digital ID card.');
    }
  };

  return (
    <div className="w-[380px] h-[760px] bg-slate-900 rounded-[50px] p-4 shadow-2xl border-[12px] border-slate-800 relative flex flex-col overflow-hidden select-none" id="mobile-phone-wrapper">
      
      {/* Phone Notch/Ear Speaker */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-800 rounded-b-2xl z-50 flex items-center justify-center">
        <div className="w-12 h-1 bg-slate-700 rounded-full"></div>
      </div>

      {/* Status Bar */}
      <div className="flex justify-between items-center px-6 pt-2 pb-1 text-[11px] font-bold text-slate-400 z-40 bg-slate-950/20">
        <span>10:45 AM</span>
        <div className="flex items-center gap-1.5">
          <Activity className="w-3 h-3 text-emerald-400 animate-pulse" />
          <span>5G</span>
          <div className="w-5 h-2.5 border border-slate-400 rounded-xs p-0.5 flex items-center">
            <div className="w-full h-full bg-slate-400 rounded-2xs"></div>
          </div>
        </div>
      </div>

      {/* Screen Content Wrapper */}
      <div className="flex-1 flex flex-col bg-slate-100 overflow-y-auto overflow-x-hidden pt-2 pb-16 relative">
        
        {/* LOGGED OUT STATE */}
        {!isLoggedIn ? (
          <div className="flex-grow flex flex-col p-6 justify-center min-h-full bg-gradient-to-b from-rose-50 to-white" id="mobile-auth-screen">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-rose-600 rounded-2xl mx-auto flex items-center justify-center shadow-md mb-3 animate-bounce">
                <Heart className="w-9 h-9 text-white fill-white" />
              </div>
              <h2 className="text-xl font-black text-rose-950 tracking-tight">LIFELINE DONOR</h2>
              <p className="text-xs text-slate-500 mt-1">Instant Emergency Blood Connection</p>
            </div>

            {/* Login Frame */}
            {!isRegistering ? (
              <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-xl space-y-4">
                <h3 className="text-sm font-bold text-slate-800 text-center uppercase tracking-wider">Donor Verification</h3>
                
                {loginError && (
                  <div className="p-2.5 bg-rose-50 text-rose-700 rounded-xl text-[11px] font-medium flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" />
                    <span>{loginError}</span>
                  </div>
                )}

                {!otpSent ? (
                  <div className="space-y-3">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Mobile Number</label>
                      <div className="relative">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-500">+91</span>
                        <input
                          type="tel"
                          maxLength={10}
                          placeholder="Enter 10-digit number"
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                          className="w-full pl-12 pr-4 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-1 focus:ring-rose-500 font-bold tracking-wider"
                          id="mobile-login-phone-input"
                        />
                      </div>
                    </div>
                    <p className="text-[10px] text-slate-400 text-center">We will send a one-time verification passcode</p>
                    <button
                      type="button"
                      onClick={handleSendOtp}
                      className="w-full py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                      id="mobile-login-send-otp-btn"
                    >
                      Send OTP Code <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Enter OTP Code</label>
                        <button onClick={() => setOtpSent(false)} className="text-[10px] text-rose-600 hover:underline">Change Number</button>
                      </div>
                      <input
                        type="text"
                        maxLength={6}
                        placeholder="Enter 123456"
                        value={otpCode}
                        onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                        className="w-full px-4 py-2.5 text-center text-sm font-bold tracking-widest bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-1 focus:ring-rose-500"
                        id="mobile-login-otp-input"
                      />
                    </div>
                    <p className="text-[10px] text-slate-400 text-center flex items-center justify-center gap-1">
                      <Clock className="w-3 h-3" /> Auto-filled demo code: <strong>123456</strong>
                    </p>
                    <button
                      type="button"
                      onClick={handleVerifyOtp}
                      className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                      id="mobile-login-verify-otp-btn"
                    >
                      Verify & Continue <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            ) : (
              /* REGISTRATION FOR NEW DONOR */
              <form onSubmit={handleRegisterSubmit} className="bg-white rounded-3xl p-5 border border-slate-100 shadow-xl space-y-3">
                <h3 className="text-sm font-bold text-slate-800 text-center uppercase tracking-wider">Create Donor Profile</h3>
                
                <div>
                  <label className="block text-[9px] font-bold text-slate-400 uppercase">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter full name"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-rose-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[9px] font-bold text-slate-400 uppercase">Blood Group</label>
                    <select
                      value={regGroup}
                      onChange={(e) => setRegGroup(e.target.value as BloodGroup)}
                      className="w-full px-2 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden"
                    >
                      {BLOOD_GROUPS.map(g => (
                        <option key={g} value={g}>{g}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[9px] font-bold text-slate-400 uppercase">Zone</label>
                    <select
                      value={regZone}
                      onChange={(e) => setRegZone(e.target.value as Zone)}
                      className="w-full px-2 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden"
                    >
                      {CHENNAI_ZONES.map(z => (
                        <option key={z} value={z}>{z}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[9px] font-bold text-slate-400 uppercase">Age</label>
                    <input
                      type="number"
                      min={18}
                      max={65}
                      value={regAge}
                      onChange={(e) => setRegAge(Number(e.target.value))}
                      className="w-full px-2 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-bold text-slate-400 uppercase">Weight (kg)</label>
                    <input
                      type="number"
                      min={45}
                      value={regWeight}
                      onChange={(e) => setRegWeight(Number(e.target.value))}
                      className="w-full px-2 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full mt-2 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer"
                >
                  Create Account <Sparkles className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        ) : (
          
          /* LOGGED IN SCREEN ROUTING */
          <div className="flex-grow flex flex-col">
            
            {/* Real-time Push Notification Simulation Overlay */}
            <AnimatePresence>
              {activeAlert && !hasAcceptedActiveAlert && (
                <motion.div
                  initial={{ opacity: 0, y: -80, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -80, scale: 0.9 }}
                  className="absolute top-2 left-3 right-3 bg-slate-900 border border-rose-500/30 text-white rounded-2xl p-3.5 shadow-2xl z-50 flex flex-col gap-2.5"
                  id="incoming-push-alert"
                >
                  <div className="flex items-center gap-2">
                    <span className="flex h-2.5 w-2.5 rounded-full bg-rose-500 animate-ping"></span>
                    <ShieldAlert className="w-5 h-5 text-rose-500" />
                    <div>
                      <h4 className="text-[10px] uppercase font-bold tracking-wider text-rose-400">Emergency Alert Nearby!</h4>
                      <p className="text-xs font-bold">{activeAlert.hospitalName}</p>
                    </div>
                  </div>

                  <p className="text-[10px] text-slate-300 leading-normal">
                    Urgent request for <strong className="text-rose-400 text-xs">{activeAlert.bloodGroup}</strong> in <strong className="text-white">{activeAlert.zone}</strong>. Urgency: <span className="px-1 py-0.5 rounded-sm bg-rose-950 text-rose-300 text-[9px] font-bold border border-rose-500/20">{activeAlert.urgency}</span>.
                  </p>

                  <div className="flex items-center justify-end gap-2 mt-1">
                    <button
                      type="button"
                      onClick={() => setActiveAlert(null)}
                      className="px-2.5 py-1 text-[10px] text-slate-400 hover:text-white"
                      id="decline-sos-btn"
                    >
                      Ignore
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onAcceptRequest(activeAlert.id);
                        setHasAcceptedActiveAlert(true);
                      }}
                      className="px-3.5 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-[10px] font-black tracking-wider uppercase shadow-md flex items-center gap-1 cursor-pointer"
                      id="accept-sos-btn"
                    >
                      Accept SOS 🩸
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Simulated App Header */}
            <div className="px-4 py-3 bg-slate-900 text-white flex items-center justify-between sticky top-0 z-30 shadow-xs">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 bg-rose-600 rounded-lg flex items-center justify-center shadow-xs">
                  <Heart className="w-4 h-4 text-white fill-white" />
                </div>
                <div>
                  <h1 className="text-xs font-black tracking-tight uppercase">Lifeline Donor</h1>
                  <p className="text-[9px] text-slate-400">Avadi-Villivakkam Network</p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="p-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-400 hover:text-rose-400 transition-all cursor-pointer"
                title="Logout"
                id="logout-button"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>

            {/* TAB CONTENT */}
            <div className="p-4 space-y-4">
              
              {/* TAB 1: HOME */}
              {activeTab === 'home' && currentDonor && (
                <div className="space-y-4">
                  
                  {/* Donor Digital Card */}
                  <div className="bg-gradient-to-br from-rose-600 to-rose-700 text-white rounded-2xl p-4 shadow-md relative overflow-hidden" id="donor-digital-card">
                    <div className="absolute right-[-15px] bottom-[-15px] opacity-10">
                      <Heart className="w-40 h-40" />
                    </div>

                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-rose-200">Registered Hero</span>
                        <h3 className="font-bold text-lg leading-tight mt-0.5">{currentDonor.name}</h3>
                        <p className="text-[11px] text-rose-100/80 flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3 h-3" /> {currentDonor.zone}, Chennai
                        </p>
                      </div>
                      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-inner text-rose-600 font-black text-lg border border-rose-400">
                        {currentDonor.bloodGroup}
                      </div>
                    </div>

                    {/* QR SCAN CODE & VERIFICATION STATUS */}
                    <div className="bg-rose-950/20 backdrop-blur-xs rounded-xl p-2.5 flex items-center justify-between border border-white/10 mt-4">
                      <div className="flex items-center gap-2">
                        <QrCode className="w-7 h-7 text-white" />
                        <div>
                          <span className="block text-[9px] text-rose-200 font-bold uppercase tracking-wider">QR DONOR ID</span>
                          <span className="text-[10px] text-emerald-300 font-semibold flex items-center gap-0.5">
                            <CheckCircle2 className="w-3 h-3" /> Hospital Verified
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="block text-[9px] text-rose-200 uppercase font-bold">TOTAL LIFE SAVES</span>
                        <span className="text-xs font-black">{currentDonor.totalDonations} Donations</span>
                      </div>
                    </div>

                    {/* BADGES ROW */}
                    {currentDonor.totalDonations > 0 && (
                      <div className="flex flex-wrap gap-1 mt-3">
                        {getDonorBadges(currentDonor.totalDonations).map((badge, idx) => (
                          <span key={idx} className="text-[9px] bg-white/25 px-2 py-0.5 rounded-full font-bold">
                            {badge}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* DONOR ELIGIBILITY/AVAILABILITY TRACKER */}
                  <div className="bg-white rounded-2xl p-3.5 border border-slate-200/60 shadow-xs flex items-center justify-between">
                    <div>
                      <span className="block text-[10px] text-slate-400 font-bold uppercase">AVAILABILITY STATUS</span>
                      <span className={`text-xs font-extrabold flex items-center gap-1 mt-0.5 ${
                        currentDonor.status === 'Available' ? 'text-emerald-600' : 'text-amber-600'
                      }`}>
                        {currentDonor.status === 'Available' ? '🟢 Available' : '🟡 Recent Donor'}
                      </span>
                      <p className="text-[10px] text-slate-500 mt-1 leading-normal max-w-[210px]">
                        {currentDonor.status === 'Available' 
                          ? 'You can donate! You have not donated in the last 3 months.' 
                          : 'You must wait 3 months between blood donations.'}
                      </p>
                    </div>
                    <div className="text-center p-2 bg-slate-50 rounded-xl border border-slate-100">
                      <span className="block text-[9px] text-slate-400 font-bold">LAST DATE</span>
                      <span className="text-xs font-bold text-slate-700">
                        {currentDonor.lastDonationDate || 'Never'}
                      </span>
                    </div>
                  </div>

                  {/* ACTIVE EMERGENCY REQUESTS ON HOME SCREEN */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center justify-between">
                      <span>🆘 Active Alerts Nearby</span>
                      <span className="text-[10px] bg-rose-100 text-rose-600 font-bold px-1.5 py-0.5 rounded-full animate-pulse">
                        {requests.filter(r => r.status === 'Active').length} Active
                      </span>
                    </h4>

                    <div className="space-y-2">
                      {requests.filter(r => r.status === 'Active').map(req => (
                        <div key={req.id} className="bg-white border border-slate-200/60 rounded-xl p-3 relative overflow-hidden flex flex-col gap-2">
                          <div className="flex justify-between items-start">
                            <div>
                              <span className="px-1.5 py-0.5 bg-rose-50 text-rose-600 font-bold text-[10px] rounded-md border border-rose-200">
                                {req.bloodGroup} Needed
                              </span>
                              <p className="text-xs font-bold text-slate-800 mt-1">{req.hospitalName}</p>
                            </div>
                            <span className={`px-1.5 py-0.5 rounded-md text-[9px] font-black uppercase ${
                              req.urgency === 'Critical' ? 'bg-rose-100 text-rose-600' : 'bg-amber-100 text-amber-600'
                            }`}>
                              {req.urgency}
                            </span>
                          </div>

                          <div className="flex justify-between items-center text-[10px] text-slate-500 mt-1 pt-2 border-t border-slate-50">
                            <span>📍 Zone: {req.zone}</span>
                            <span>Notified Donors: {req.notifiedDonorsCount}</span>
                          </div>
                        </div>
                      ))}

                      {requests.filter(r => r.status === 'Active').length === 0 && (
                        <div className="text-center py-6 bg-white rounded-xl border border-slate-200/50 text-slate-400 text-xs">
                          No emergency blood requests at this moment.
                        </div>
                      )}
                    </div>
                  </div>

                </div>
              )}

              {/* TAB 2: SEARCH */}
              {activeTab === 'search' && (
                <div className="space-y-4">
                  <div className="bg-white p-4 rounded-2xl border border-slate-200/60 shadow-xs space-y-3">
                    <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider">Search Matching Donors</h3>
                    
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1">Blood Group</label>
                        <select
                          value={searchGroup}
                          onChange={(e) => setSearchGroup(e.target.value as BloodGroup)}
                          className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-slate-700"
                        >
                          {BLOOD_GROUPS.map(g => (
                            <option key={g} value={g}>{g}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1">Zone (Chennai)</label>
                        <select
                          value={searchZone}
                          onChange={(e) => setSearchZone(e.target.value as Zone)}
                          className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-slate-700"
                        >
                          {CHENNAI_ZONES.map(z => (
                            <option key={z} value={z}>{z}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleSearch}
                      className="w-full py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer"
                      id="mobile-search-donors-btn"
                    >
                      <Search className="w-3.5 h-3.5" /> Find Eligible Donors
                    </button>
                  </div>

                  {/* SEARCH RESULTS */}
                  {hasSearched && (
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                        Results ({searchResults.length})
                      </h4>

                      <div className="space-y-2">
                        {searchResults.map(donor => (
                          <div key={donor.id} className="bg-white border border-slate-200/60 rounded-xl p-3 flex justify-between items-center">
                            <div>
                              <p className="text-xs font-bold text-slate-800">{donor.name}</p>
                              <div className="flex gap-2 text-[10px] text-slate-400 mt-1">
                                <span>📱 {donor.phone}</span>
                                <span>📍 {donor.zone}</span>
                              </div>
                            </div>
                            <div className="text-right">
                              <span className="text-[10px] font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-sm">
                                {donor.bloodGroup}
                              </span>
                              <span className={`block text-[9px] mt-1 font-semibold ${
                                checkDonorStatus(donor.lastDonationDate) === 'Available' ? 'text-emerald-600' : 'text-amber-500'
                              }`}>
                                {checkDonorStatus(donor.lastDonationDate) === 'Available' ? 'Available' : 'Recent Donor'}
                              </span>
                            </div>
                          </div>
                        ))}

                        {searchResults.length === 0 && (
                          <div className="text-center py-8 bg-white border border-slate-200/60 rounded-xl text-slate-400 text-xs">
                            No matching donors in {searchZone}. Try a nearby zone.
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                </div>
              )}

              {/* TAB 3: ELIGIBILITY */}
              {activeTab === 'eligibility' && (
                <div className="space-y-4">
                  <EligibilityChecker onCheckCompleted={handleEligibilityCompleted} />
                </div>
              )}

              {/* TAB 4: CAMPS */}
              {activeTab === 'camps' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider">Donation Camps</h3>
                    <span className="text-[9px] bg-slate-200 text-slate-600 px-1.5 py-0.5 rounded-full font-bold">Upcoming</span>
                  </div>

                  <div className="space-y-3">
                    {camps.map(camp => (
                      <div key={camp.id} className="bg-white rounded-xl p-3 border border-slate-200/60 shadow-xs flex flex-col justify-between gap-2.5">
                        <div>
                          <div className="flex justify-between items-start">
                            <h4 className="text-xs font-bold text-slate-800 leading-snug">{camp.title}</h4>
                            <span className="px-1.5 py-0.5 bg-rose-50 text-rose-600 font-extrabold text-[9px] rounded-md border border-rose-200">{camp.zone}</span>
                          </div>
                          <p className="text-[10px] text-slate-500 mt-1">Organizer: {camp.organizer}</p>
                          
                          <div className="flex gap-2 text-[10px] text-slate-400 mt-2">
                            <span>📅 {camp.date}</span>
                            <span>⏰ {camp.time}</span>
                          </div>
                        </div>

                        <div className="flex justify-between items-center pt-2.5 border-t border-slate-50">
                          <span className="text-[10px] text-slate-500 font-medium">Registered: <strong>{camp.registeredCount} heroes</strong></span>
                          <button
                            type="button"
                            onClick={() => {
                              const delta = camp.hasJoined ? -1 : 1;
                              onUpdateCampRegisteredCount(camp.id, delta);
                            }}
                            className={`px-3 py-1 text-[10px] font-bold rounded-lg transition-all flex items-center gap-1 cursor-pointer ${
                              camp.hasJoined
                                ? 'bg-emerald-50 border border-emerald-300 text-emerald-700'
                                : 'bg-rose-600 text-white hover:bg-rose-700'
                            }`}
                            id={`rsvp-camp-btn-${camp.id}`}
                          >
                            {camp.hasJoined ? <Check className="w-3 h-3" /> : null}
                            {camp.hasJoined ? 'Joined' : 'RSVP Now'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </div>
        )}

      </div>

      {/* Persistent Bottom Tab Bar */}
      {isLoggedIn && (
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-white border-t border-slate-200/80 px-6 flex items-center justify-between z-40" id="mobile-nav-bar">
          <button
            onClick={() => setActiveTab('home')}
            className={`flex flex-col items-center gap-0.5 transition-all cursor-pointer ${activeTab === 'home' ? 'text-rose-600 font-extrabold scale-105' : 'text-slate-400 hover:text-slate-600'}`}
            id="nav-tab-home"
          >
            <Heart className={`w-5 h-5 ${activeTab === 'home' ? 'fill-rose-600' : ''}`} />
            <span className="text-[9px]">Home</span>
          </button>

          <button
            onClick={() => setActiveTab('search')}
            className={`flex flex-col items-center gap-0.5 transition-all cursor-pointer ${activeTab === 'search' ? 'text-rose-600 font-extrabold scale-105' : 'text-slate-400 hover:text-slate-600'}`}
            id="nav-tab-search"
          >
            <Search className="w-5 h-5" />
            <span className="text-[9px]">Search</span>
          </button>

          <button
            onClick={() => setActiveTab('eligibility')}
            className={`flex flex-col items-center gap-0.5 transition-all cursor-pointer ${activeTab === 'eligibility' ? 'text-rose-600 font-extrabold scale-105' : 'text-slate-400 hover:text-slate-600'}`}
            id="nav-tab-eligibility"
          >
            <Activity className="w-5 h-5" />
            <span className="text-[9px]">Check</span>
          </button>

          <button
            onClick={() => setActiveTab('camps')}
            className={`flex flex-col items-center gap-0.5 transition-all cursor-pointer ${activeTab === 'camps' ? 'text-rose-600 font-extrabold scale-105' : 'text-slate-400 hover:text-slate-600'}`}
            id="nav-tab-camps"
          >
            <Calendar className="w-5 h-5" />
            <span className="text-[9px]">Camps</span>
          </button>
        </div>
      )}

      {/* Screen Edge Glass Indicator Line */}
      <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-36 h-1 bg-slate-300 rounded-full z-50"></div>
    </div>
  );
}
