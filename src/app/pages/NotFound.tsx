// ─── 404 Not Found Page ─────────────────────────────────────────────────────────
import React from 'react';
import { useNavigate } from 'react-router';
import { MapPin, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-dvh bg-[#F8FAFC] flex flex-col items-center justify-center px-6 text-center font-[Inter,Poppins,Arial,sans-serif]">
      {/* Illustration */}
      <div className="relative mb-8">
        <div className="w-32 h-32 rounded-full bg-[#0B3C5D]/10 flex items-center justify-center mx-auto">
          <MapPin size={48} className="text-[#2462dd]" />
        </div>
        <div className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-[#2462dd]/10 flex items-center justify-center">
          <span className="text-lg">?</span>
        </div>
      </div>

      <h1 className="text-[#0B3C5D] mb-2">Page Not Found</h1>
      <p className="text-slate-500 text-sm leading-relaxed max-w-xs mb-8">
        Looks like this route doesn't exist. Let's get you back on the right road.
      </p>

      <button
        onClick={() => navigate('/')}
        className="inline-flex items-center gap-2 bg-[#2462dd] text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-[#1e52ba] transition-colors"
      >
        <ArrowLeft size={16} />
        Back to Home
      </button>
    </div>
  );
}