import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, AlertTriangle, HelpCircle, Activity, Info, Sparkles } from 'lucide-react';

interface EligibilityCheckerProps {
  onCheckCompleted?: (isEligible: boolean) => void;
}

export default function EligibilityChecker({ onCheckCompleted }: EligibilityCheckerProps) {
  const [age, setAge] = useState<number>(25);
  const [weight, setWeight] = useState<number>(65);
  const [hasFever, setHasFever] = useState<boolean | null>(null);
  const [hasTattoo, setHasTattoo] = useState<boolean | null>(null);
  const [lastDonation, setLastDonation] = useState<'more' | 'less' | 'never' | null>(null);

  const checkEligibility = () => {
    if (hasFever === null || hasTattoo === null || lastDonation === null) {
      return { status: 'pending', reason: 'Please answer all questions.' };
    }

    const reasons: string[] = [];

    if (age < 18) reasons.push('Minimum age is 18 years');
    if (age > 65) reasons.push('Maximum age is 65 years');
    if (weight < 50) reasons.push('Weight must be at least 50 kg');
    if (hasFever) reasons.push('Must not have had fever/sickness in the last 2 weeks');
    if (hasTattoo) reasons.push('Must not have gotten a tattoo or piercing in the last 6 months');
    if (lastDonation === 'less') reasons.push('Minimum gap between donations is 3 months (90 days)');

    if (reasons.length === 0) {
      return { status: 'eligible', reason: 'You are completely eligible to donate blood! Save lives today.' };
    } else {
      return { status: 'ineligible', reasons };
    }
  };

  const eligibility = checkEligibility();

  const handleReset = () => {
    setAge(25);
    setWeight(65);
    setHasFever(null);
    setHasTattoo(null);
    setLastDonation(null);
  };

  return (
    <div className="bg-slate-50 rounded-2xl p-4 md:p-5 border border-slate-100" id="eligibility-checker-container">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 bg-rose-50 rounded-xl text-rose-500">
          <Activity className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-semibold text-slate-800 text-base">Donation Eligibility Checker</h3>
          <p className="text-xs text-slate-500">Quick medical self-assessment before donating</p>
        </div>
      </div>

      <div className="space-y-4">
        {/* Age Selector */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-medium text-slate-600 flex items-center gap-1">
              Age <span className="text-[10px] text-slate-400 font-normal">(18 - 65 yrs)</span>
            </span>
            <span className={`text-xs font-semibold ${age >= 18 && age <= 65 ? 'text-rose-600' : 'text-amber-600'}`}>
              {age} years old
            </span>
          </div>
          <input
            type="range"
            min="15"
            max="75"
            value={age}
            onChange={(e) => setAge(Number(e.target.value))}
            className="w-full accent-rose-500 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
            id="eligibility-age-slider"
          />
        </div>

        {/* Weight Selector */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-medium text-slate-600 flex items-center gap-1">
              Weight <span className="text-[10px] text-slate-400 font-normal">(Min 50 kg)</span>
            </span>
            <span className={`text-xs font-semibold ${weight >= 50 ? 'text-rose-600' : 'text-amber-600'}`}>
              {weight} kg
            </span>
          </div>
          <input
            type="range"
            min="40"
            max="120"
            value={weight}
            onChange={(e) => setWeight(Number(e.target.value))}
            className="w-full accent-rose-500 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
            id="eligibility-weight-slider"
          />
        </div>

        {/* Fever / Recent Illness Question */}
        <div>
          <span className="block text-xs font-medium text-slate-600 mb-2">
            Have you suffered from fever, flu, or infection in the last 2 weeks?
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setHasFever(true)}
              className={`py-2 px-3 text-xs font-medium rounded-xl border transition-all ${
                hasFever === true
                  ? 'bg-rose-50 border-rose-500 text-rose-700 font-semibold shadow-xs'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
              id="fever-yes-btn"
            >
              Yes, I was sick
            </button>
            <button
              type="button"
              onClick={() => setHasFever(false)}
              className={`py-2 px-3 text-xs font-medium rounded-xl border transition-all ${
                hasFever === false
                  ? 'bg-emerald-50 border-emerald-500 text-emerald-700 font-semibold shadow-xs'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
              id="fever-no-btn"
            >
              No, completely healthy
            </button>
          </div>
        </div>

        {/* Tattoo Question */}
        <div>
          <span className="block text-xs font-medium text-slate-600 mb-2">
            Have you had any tattoos, ear/body piercings in the last 6 months?
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setHasTattoo(true)}
              className={`py-2 px-3 text-xs font-medium rounded-xl border transition-all ${
                hasTattoo === true
                  ? 'bg-rose-50 border-rose-500 text-rose-700 font-semibold shadow-xs'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
              id="tattoo-yes-btn"
            >
              Yes, got a tattoo
            </button>
            <button
              type="button"
              onClick={() => setHasTattoo(false)}
              className={`py-2 px-3 text-xs font-medium rounded-xl border transition-all ${
                hasTattoo === false
                  ? 'bg-emerald-50 border-emerald-500 text-emerald-700 font-semibold shadow-xs'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
              id="tattoo-no-btn"
            >
              No tattoos
            </button>
          </div>
        </div>

        {/* Last Donation Question */}
        <div>
          <span className="block text-xs font-medium text-slate-600 mb-2">
            When was your last blood donation?
          </span>
          <div className="grid grid-cols-3 gap-1.5">
            <button
              type="button"
              onClick={() => setLastDonation('more')}
              className={`py-2 px-1 text-[10px] sm:text-xs font-medium rounded-xl border transition-all text-center ${
                lastDonation === 'more'
                  ? 'bg-emerald-50 border-emerald-500 text-emerald-700 font-semibold shadow-xs'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
              id="donation-more-than-3m-btn"
            >
              &gt; 3 months ago
            </button>
            <button
              type="button"
              onClick={() => setLastDonation('less')}
              className={`py-2 px-1 text-[10px] sm:text-xs font-medium rounded-xl border transition-all text-center ${
                lastDonation === 'less'
                  ? 'bg-rose-50 border-rose-500 text-rose-700 font-semibold shadow-xs'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
              id="donation-less-than-3m-btn"
            >
              &lt; 3 months ago
            </button>
            <button
              type="button"
              onClick={() => setLastDonation('never')}
              className={`py-2 px-1 text-[10px] sm:text-xs font-medium rounded-xl border transition-all text-center ${
                lastDonation === 'never'
                  ? 'bg-blue-50 border-blue-500 text-blue-700 font-semibold shadow-xs'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
              id="donation-never-btn"
            >
              Never Donated
            </button>
          </div>
        </div>

        {/* Real-time Results Dashboard */}
        <AnimatePresence mode="wait">
          {eligibility.status !== 'pending' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className={`p-3.5 rounded-2xl border transition-all ${
                eligibility.status === 'eligible'
                  ? 'bg-emerald-50 border-emerald-100 text-emerald-800'
                  : 'bg-amber-50 border-amber-100 text-amber-800'
              }`}
              id="eligibility-result-box"
            >
              <div className="flex items-start gap-2.5">
                {eligibility.status === 'eligible' ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                )}
                <div className="w-full">
                  <h4 className="text-xs font-bold uppercase tracking-wider mb-1 flex items-center justify-between">
                    <span>
                      {eligibility.status === 'eligible' ? '🎉 PASS: ELIGIBLE' : '⚠️ HOLD: NOT ELIGIBLE'}
                    </span>
                    {eligibility.status === 'eligible' && (
                      <span className="flex items-center gap-0.5 text-[9px] px-1.5 py-0.5 rounded-full bg-emerald-200 text-emerald-800 animate-pulse">
                        <Sparkles className="w-2.5 h-2.5" /> Digital Passport Ready
                      </span>
                    )}
                  </h4>
                  {eligibility.status === 'eligible' ? (
                    <p className="text-xs text-emerald-700 leading-relaxed">
                      {eligibility.reason}
                    </p>
                  ) : (
                    <div className="space-y-1">
                      <p className="text-xs text-amber-700 font-medium">Please resolve the following restrictions:</p>
                      <ul className="list-disc list-inside text-xs text-amber-600 space-y-0.5 pl-1 leading-relaxed">
                        {eligibility.reasons?.map((r, i) => (
                          <li key={i}>{r}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons inside Passport */}
              <div className="flex items-center justify-end gap-2 mt-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-3 py-1.5 text-[10px] font-medium text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-all"
                  id="reset-eligibility-btn"
                >
                  Reset Form
                </button>
                {eligibility.status === 'eligible' && onCheckCompleted && (
                  <button
                    type="button"
                    onClick={() => onCheckCompleted(true)}
                    className="px-3 py-1.5 text-[10px] font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-xs transition-all"
                    id="save-passport-btn"
                  >
                    Confirm & Update Profile
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {eligibility.status === 'pending' && (
          <div className="p-3 bg-slate-100 rounded-xl flex items-center gap-2 text-xs text-slate-500 justify-center">
            <Info className="w-4 h-4 text-slate-400 shrink-0" />
            Complete the questions above to verify your real-time eligibility.
          </div>
        )}
      </div>
    </div>
  );
}
