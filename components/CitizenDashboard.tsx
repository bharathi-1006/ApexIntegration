import React, { useState } from 'react';
import ReportIncidentModal from './ReportIncidentModal';
import SafetyTipsModal from './SafetyTipsModal';
import SOSModal from './SOSModal';
import EventScannerModal from './EventScannerModal';
import AIScannerModal from './AIScannerModal';
import { Incident, AIAnalysisResult } from '../types';

// Icons remain same...
const icons = {
  report: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
    </svg>
  ),
  tips: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.311a7.5 7.5 0 0 1-7.5 0c.413.623 1.043 1.16 1.753 1.571a7.5 7.5 0 0 1 4 0c.71-.41 1.34-.948 1.753-1.571Z" />
    </svg>
  ),
  sos: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10">
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0M3.124 7.5A8.969 8.969 0 0 1 5.292 3m13.416 0a8.969 8.969 0 0 1 2.168 4.5" />
    </svg>
  ),
  scanner: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
    </svg>
  ),
  face: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
    </svg>
  )
};

interface HolographicCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  onClick: () => void;
  index: number;
}

const HolographicCard: React.FC<HolographicCardProps> = ({ title, description, icon, color, onClick, index }) => {
    // Generate class names based on color
    const borderColor = `border-${color}-500`;
    const textColor = `text-${color}-400`;
    const bgGradient = `from-${color}-600/10`;

    return (
        <div 
            onClick={onClick}
            className={`group relative h-64 w-full cursor-pointer perspective-1000`}
            style={{ animationDelay: `${index * 150}ms` }}
        >
            {/* Main Glass Container */}
            <div className={`
                relative h-full w-full rounded-2xl border border-white/5 bg-black/40 backdrop-blur-md 
                p-6 transition-all duration-300 ease-out 
                hover:border-${color}-500 hover:bg-black/60 hover:shadow-[0_0_50px_rgba(0,0,0,0.6)]
                hover:translate-z-10
                overflow-hidden
            `}>
                
                {/* --- New Scanning Beam Effect --- */}
                <div className="absolute inset-0 w-full h-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className={`absolute top-0 -left-[100%] w-[50%] h-full bg-gradient-to-r from-transparent via-${color}-500/20 to-transparent skew-x-[-25deg] animate-[scan-beam_2s_infinite]`}></div>
                </div>

                <div className="relative z-10 flex flex-col h-full">
                    <div className="flex justify-between items-start mb-4">
                        <div className={`
                            p-3 rounded-lg bg-slate-900/80 border border-slate-700
                            ${textColor} group-hover:text-white group-hover:bg-${color}-600 group-hover:border-${color}-400 
                            transition-all duration-300 shadow-lg group-hover:scale-110
                        `}>
                            {icon}
                        </div>
                        <div className="text-[9px] font-mono text-slate-600 uppercase tracking-widest group-hover:text-white transition-colors border border-slate-800 px-2 py-1 rounded">
                            MOD_0{index + 1}
                        </div>
                    </div>

                    <h3 className="text-2xl font-black text-white mb-2 uppercase italic tracking-wide group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-400 transition-all">
                        {title}
                    </h3>
                    <p className="text-slate-400 text-sm font-medium leading-relaxed group-hover:text-slate-300">
                        {description}
                    </p>

                    <div className="mt-auto pt-4 flex items-center justify-between border-t border-white/5 group-hover:border-white/20 transition-colors">
                         <span className={`text-[10px] font-mono uppercase tracking-widest text-slate-500 group-hover:text-${color}-400`}>
                            Ready
                         </span>
                         <span className={`text-xl group-hover:translate-x-2 transition-transform duration-300 text-slate-600 group-hover:text-${color}-400`}>
                            →
                         </span>
                    </div>
                </div>

                {/* Cyber Corners */}
                <div className={`absolute top-0 left-0 w-2 h-2 border-t border-l ${borderColor} opacity-50 group-hover:opacity-100 transition-all`}></div>
                <div className={`absolute top-0 right-0 w-2 h-2 border-t border-r ${borderColor} opacity-50 group-hover:opacity-100 transition-all`}></div>
                <div className={`absolute bottom-0 left-0 w-2 h-2 border-b border-l ${borderColor} opacity-50 group-hover:opacity-100 transition-all`}></div>
                <div className={`absolute bottom-0 right-0 w-2 h-2 border-b border-r ${borderColor} opacity-50 group-hover:opacity-100 transition-all`}></div>
            </div>
            
            {/* Outer Glow on Hover */}
            <div className={`absolute -inset-0.5 bg-gradient-to-r ${bgGradient} to-transparent rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500 -z-10`}></div>
            
            <style>{`
                @keyframes scan-beam {
                    0% { left: -100%; }
                    100% { left: 200%; }
                }
            `}</style>
        </div>
    );
}

interface CitizenDashboardProps {
  onReportIncident: (incident: Omit<Incident, 'id' | 'time' | 'assignedOfficer' | 'status' | 'evidenceStatus'>) => void;
  onSOS: (location: GeolocationCoordinates | null) => void;
}

const CitizenDashboard: React.FC<CitizenDashboardProps> = ({ onReportIncident, onSOS }) => {
  const [showReportModal, setShowReportModal] = useState(false);
  const [showTipsModal, setShowTipsModal] = useState(false);
  const [showSOSModal, setShowSOSModal] = useState(false);
  const [showScannerModal, setShowScannerModal] = useState(false);
  const [showFaceScanner, setShowFaceScanner] = useState(false);

  // Handlers remain same...
  const handleAIEventDetected = (result: AIAnalysisResult, image: string) => {
    result.events.forEach(event => {
        if(event.type !== 'Safe') {
            onReportIncident({
                title: `AI Detected: ${event.type}`,
                type: 'AI_DETECTION',
                description: `${event.description} (Confidence: ${event.confidence}%, Severity: ${event.severity})`,
                priority: event.severity === 'Critical' ? 'High' : 'Medium',
                reportedBy: 'Sentinel AI System',
                position: { top: '50%', left: '50%' }, 
                detectionImage: image
            });
        }
    });
    setShowScannerModal(false);
  };

  const handleFaceDetected = (detection: { name: string; severity: string; image: string; lat: number; lng: number; isCriminal: boolean; history?: string }) => {
      const locationStr = `Loc: ${detection.lat.toFixed(5)}, ${detection.lng.toFixed(5)}`;
      onReportIncident({
        title: `CRIMINAL IDENTIFIED: ${detection.name}`,
        type: 'Criminal Recognition',
        description: `Identity confirmed: ${detection.name}. Severity: ${detection.severity}. Case: ${detection.history || 'N/A'}. ${locationStr}`,
        priority: 'High',
        reportedBy: 'Sentinel Face System',
        position: { top: '50%', left: '50%' },
        detectionImage: detection.image,
        detectedCriminal: detection.name
      });
      setShowFaceScanner(false);
  };

  return (
    <>
      <div className="w-full max-w-7xl px-4 relative z-10 py-12">
        
        {/* Intro Section - More Sci-Fi */}
        <div className="mb-20 text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-cyan-950/30 border border-cyan-500/20 backdrop-blur-sm animate-fade-in-down">
                <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></span>
                <span className="text-cyan-400 font-mono text-xs uppercase tracking-[0.3em]">System Online v3.0</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-slate-500 tracking-tighter uppercase italic glitch-text" data-text="APEX GRID">
                APEX <span className="text-cyan-500">GRID</span>
            </h1>
            
            <p className="text-slate-400 max-w-2xl mx-auto text-xl font-light tracking-wide">
                Advanced civilian protection interface. <br/>
                <span className="text-cyan-400 font-bold">Select a module</span> to begin neural surveillance.
            </p>
        </div>

        {/* 3D Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-12">
          <HolographicCard
            index={0}
            title="Biometric Scan"
            description="Activate facial recognition to identify wanted criminals."
            icon={icons.face}
            color="red"
            onClick={() => setShowFaceScanner(true)}
          />
          <HolographicCard
            index={1}
            title="Threat Scanner"
            description="Real-time analysis for weapons, fire, and violence."
            icon={icons.scanner}
            color="cyan"
            onClick={() => setShowScannerModal(true)}
          />
          <HolographicCard
            index={2}
            title="Emergency SOS"
            description="Broadcast immediate distress signal with geolocation."
            icon={icons.sos}
            color="orange"
            onClick={() => setShowSOSModal(true)}
          />
          <HolographicCard
            index={3}
            title="File Report"
            description="Submit secure, anonymous incident reports directly to HQ."
            icon={icons.report}
            color="yellow"
            onClick={() => setShowReportModal(true)}
          />
          <HolographicCard
             index={4}
            title="Defense Protocol"
            description="Review tactical safety measures and vigilance guides."
            icon={icons.tips}
            color="green"
            onClick={() => setShowTipsModal(true)}
          />
        </div>
      </div>

      {showReportModal && (
        <ReportIncidentModal
          onClose={() => setShowReportModal(false)}
          onReport={(incidentData) => {
            onReportIncident(incidentData);
            setShowReportModal(false);
          }}
        />
      )}

      {showTipsModal && <SafetyTipsModal onClose={() => setShowTipsModal(false)} />}
      
      {showSOSModal && <SOSModal onClose={() => setShowSOSModal(false)} onConfirm={onSOS} />}

      {showScannerModal && (
        <EventScannerModal 
            onClose={() => setShowScannerModal(false)}
            onEventDetected={handleAIEventDetected}
        />
      )}

      {showFaceScanner && (
        <AIScannerModal
            onClose={() => setShowFaceScanner(false)}
            onDetected={handleFaceDetected}
        />
      )}
    </>
  );
};

export default CitizenDashboard;