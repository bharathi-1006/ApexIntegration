
import React from 'react';
import { DetectionAlert } from '../types';

interface DetectionPopupProps {
  alert: DetectionAlert;
  onClose: () => void;
}

const DetectionPopup: React.FC<DetectionPopupProps> = ({ alert, onClose }) => {
  return (
    <div className="fixed inset-0 bg-red-950/70 backdrop-blur-xl flex items-center justify-center z-[100] p-4">
      <div className="bg-slate-900 border-2 border-red-500 rounded-3xl shadow-[0_0_150px_rgba(239,68,68,0.6)] w-full max-w-5xl overflow-hidden animate-in zoom-in duration-300">
        <div className="bg-red-600 py-4 px-8 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-white rounded-full animate-ping"></div>
            <h2 className="text-xl font-black text-white tracking-widest uppercase italic">
                CRITICAL TARGET MATCH CONFIRMED
            </h2>
          </div>
          <span className="bg-black/20 px-3 py-1 rounded-lg text-white font-mono text-[10px] font-bold tracking-widest">
            LOG_ID: {alert.id}
          </span>
        </div>
        
        <div className="p-8 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Target Information */}
            <div className="lg:col-span-5 space-y-10">
              <div className="border-l-4 border-red-500 pl-6">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Criminal Identity</label>
                <p className="text-6xl font-black text-white leading-tight italic uppercase tracking-tighter">{alert.criminalName}</p>
              </div>
              
              <div className="grid grid-cols-2 gap-6 bg-slate-800/40 p-6 rounded-2xl border border-slate-700/50">
                <div>
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Threat Rating</label>
                  <p className="text-3xl font-black text-red-500 italic uppercase">Level: {alert.severity}</p>
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Last Coordinates</label>
                  <p className="text-xs font-mono text-slate-300 break-all leading-relaxed font-bold">{alert.location}</p>
                </div>
              </div>
              
              <div className="bg-red-600/5 p-8 rounded-3xl border border-red-500/20 shadow-inner">
                <div className="flex items-center gap-2 mb-4">
                    <svg className="w-6 h-6 text-red-500" fill="currentColor" viewBox="0 0 24 24"><path d="M13 10V3L4 14H11V21L20 10H13Z" /></svg>
                    <label className="text-[10px] font-black text-red-500 uppercase tracking-widest">Criminal History Summary</label>
                </div>
                <p className="text-base text-slate-200 leading-relaxed font-medium italic">
                  "{alert.history || "Accessing remote server for detailed dossier..."}"
                </p>
              </div>
            </div>
            
            {/* Visual Evidence (COLOR COMPARISON) */}
            <div className="lg:col-span-7 flex flex-col gap-6">
               <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div className="text-[10px] font-black text-cyan-400 uppercase tracking-widest text-center">Live Chromatic Feed</div>
                    <div className="relative bg-black rounded-3xl overflow-hidden border border-cyan-500/30 aspect-square shadow-2xl ring-4 ring-cyan-500/10">
                      {/* REMOVED GRAYSCALE FILTER AS REQUESTED */}
                      <img src={alert.image} alt="Live" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-cyan-500/5 pointer-events-none"></div>
                      <div className="absolute top-4 left-4 bg-cyan-600/90 px-3 py-1.5 text-[8px] font-black text-white uppercase tracking-widest rounded-lg shadow-lg">Sentinel Live</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="text-[10px] font-black text-red-500 uppercase tracking-widest text-center">HQ Database Record</div>
                    <div className="relative bg-black rounded-3xl overflow-hidden border border-red-500/30 aspect-square shadow-2xl ring-4 ring-red-500/10">
                      {alert.dbPhoto ? (
                        <img src={alert.dbPhoto} alt="Database" className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-700 font-mono text-xs">NO RECORD IMAGE</div>
                      )}
                      <div className="absolute top-4 left-4 bg-red-600/90 px-3 py-1.5 text-[8px] font-black text-white uppercase tracking-widest rounded-lg shadow-lg">Official Record</div>
                    </div>
                  </div>
               </div>

               <div className="bg-slate-800 p-4 rounded-2xl border border-white/5 flex items-center justify-between shadow-xl">
                    <div className="flex gap-2">
                        {[1,2,3,4,5,6,7,8,9,10].map(i => <div key={i} className={`h-6 w-1.5 rounded-full ${i < 10 ? 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]' : 'bg-slate-700 animate-pulse'}`}></div>)}
                    </div>
                    <span className="text-[12px] font-mono text-red-400 font-black uppercase tracking-widest">Biometric Match: 99.92% Confidence</span>
               </div>
            </div>
          </div>
          
          <div className="mt-12 flex flex-col sm:flex-row gap-6">
            <button 
              onClick={onClose}
              className="flex-[2] py-8 bg-red-600 text-white font-black rounded-3xl hover:bg-red-500 active:scale-[0.98] transition-all shadow-[0_20px_50px_rgba(220,38,38,0.4)] tracking-[0.4em] uppercase text-sm italic"
            >
              Confirm Match & Dispatch Unit
            </button>
            <button 
              onClick={onClose}
              className="flex-1 py-8 bg-slate-800 text-slate-500 font-bold rounded-3xl hover:bg-slate-700 hover:text-white transition-all border border-slate-700 uppercase text-[11px] tracking-widest"
            >
              Report False Positive
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetectionPopup;
