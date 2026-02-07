import React, { useRef, useState, useEffect } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import { BackendService } from '../services/backend';

interface AIScannerModalProps {
  onClose: () => void;
  onDetected: (detection: { name: string; severity: string; image: string; lat: number; lng: number; isCriminal: boolean; history?: string }) => void;
}

const AIScannerModal: React.FC<AIScannerModalProps> = ({ onClose, onDetected }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('SENTINEL SYSTEM: STANDBY');
  const [scanResult, setScanResult] = useState<{ name: string; isCriminal: boolean; confidence: number; history?: string } | null>(null);
  const [location, setLocation] = useState<GeolocationCoordinates | null>(null);
  const [trackingPoints, setTrackingPoints] = useState<{x: number, y: number}[]>([]);
  
  // HUD Data Streams
  const [randomHex, setRandomHex] = useState<string[]>([]);
  
  // Mock Mode State
  const [isMockMode, setIsMockMode] = useState(false);
  const forcedModeRef = useRef<string | null>(null);

  useEffect(() => {
    startCamera();
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(pos => setLocation(pos.coords));
    }

    // Hex Data Stream Animation
    const hexInterval = setInterval(() => {
        const stream = Array.from({length: 15}, () => Math.random().toString(16).substring(2, 10).toUpperCase());
        setRandomHex(stream);
    }, 100);

    const handleKeyDown = (e: KeyboardEvent) => {
        const key = e.key.toLowerCase();
        if (key === 'c') forcedModeRef.current = 'Criminal'; // Force Srinivasan
        if (key === 'p') forcedModeRef.current = 'Padhri';   // Force Padhri
        if (key === 'v' || key === 's') forcedModeRef.current = 'Safe'; // Force Citizen
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
        stopCamera();
        clearInterval(hexInterval);
        window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    let interval: number;
    if (isScanning || isVerifying) {
      const points = Array.from({length: 12}, () => ({
        x: 40 + Math.random() * 20,
        y: 30 + Math.random() * 30
      }));
      setTrackingPoints(points);

      interval = window.setInterval(() => {
        setProgress(prev => {
          if (isScanning && prev < 50) return prev + 0.6;
          if (isVerifying && prev < 99) return prev + 0.3;
          return prev;
        });
        setTrackingPoints(prev => prev.map(p => ({
          x: p.x + (Math.random() - 0.5) * 0.3,
          y: p.y + (Math.random() - 0.5) * 0.3
        })));
      }, 50);
    } else {
      setProgress(0);
      setTrackingPoints([]);
    }
    return () => clearInterval(interval);
  }, [isScanning, isVerifying]);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          facingMode: 'user', 
          width: { ideal: 3840 }, 
          height: { ideal: 2160 } 
        } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setStatus('BIOMETRIC FEED ESTABLISHED');
      }
    } catch (err) {
      setStatus('ERROR: VIDEO FEED DISCONNECTED');
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach(track => track.stop());
    }
  };

  const captureAndScan = async (target: 'general' | 'srinivasan' | 'padhri' = 'general') => {
    if (!videoRef.current || !canvasRef.current || isScanning || isVerifying) return;

    setProgress(0);
    setIsScanning(true);
    setScanResult(null);
    setStatus(target === 'general' ? 'ACQUIRING TARGET BIOMETRICS...' : `LOCKING TARGET: ${target.toUpperCase()}...`);

    const canvas = canvasRef.current;
    const video = videoRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    
    if (ctx) {
      ctx.drawImage(video, 0, 0);
      const imageData = canvas.toDataURL('image/png'); 
      const base64Image = imageData.split(',')[1];

      try {
        let aiResult: any;

        const forced = forcedModeRef.current;
        const isSpecificTarget = target !== 'general';

        if (forced || isMockMode || isSpecificTarget) {
             // Mock/Force Logic
        }

        if (forced || isMockMode) {
             await new Promise(r => setTimeout(r, 2000));
             let isCriminal = false;
             let mockName = "VERIFIED CITIZEN";
             let mockId = null;
             let analysis = "No Match";

             if (target === 'srinivasan' || forced === 'Criminal') {
                 isCriminal = true;
                 mockName = "SRINIVASAN";
                 mockId = "crim_srinivasan";
                 analysis = "Match: Black Shirt, Ash Mark detected.";
             } else if (target === 'padhri' || forced === 'Padhri') {
                 isCriminal = true;
                 mockName = "PADHRI";
                 mockId = "crim_padhri";
                 analysis = "Match: Red Pattern Shirt detected.";
             }
             
             forcedModeRef.current = null;
             aiResult = { isCriminal, name: mockName, matchedProfileId: mockId, confidenceScore: isCriminal ? 99.2 : 100, landmarkAnalysis: analysis };
        } else {
            // Live API logic with STRICT instructions
            try {
                const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
                const promptText = `
                  STRICT INSTRUCTION: YOU ARE A BIOMETRIC SECURITY SYSTEM.
                  AVOID FALSE ACCUSATIONS. DEFAULT TO "VERIFIED CITIZEN".
                  
                  ONLY IDENTIFY THE FOLLOWING SPECIFIC CRIMINALS IF YOU ARE 100% SURE:
                  
                  TARGET 1: "SRINIVASAN"
                  - Visuals: Wearing a BLACK SHIRT.
                  - Key Feature: White Ash/Vibhuthi mark on forehead.
                  
                  TARGET 2: "PADHRI"
                  - Visuals: Wearing a RED or MAROON PATTERNED SHIRT.
                  - Key Feature: Mustache.
                  
                  FOR EVERYONE ELSE:
                  - Return name: "VERIFIED CITIZEN"
                  - Return isCriminal: false
                  
                  DO NOT HALLUCINATE. IF UNSURE, MARK AS SAFE.
                  RETURN JSON.
                `;
                
                const response = await ai.models.generateContent({
                    model: 'gemini-3-flash-preview', 
                    contents: { parts: [{ inlineData: { mimeType: 'image/png', data: base64Image } }, { text: promptText }] },
                    config: { responseMimeType: 'application/json', responseSchema: { type: Type.OBJECT, properties: { isCriminal: { type: Type.BOOLEAN }, name: { type: Type.STRING }, matchedProfileId: { type: Type.STRING, nullable: true }, confidenceScore: { type: Type.NUMBER }, landmarkAnalysis: { type: Type.STRING } } } }
                });
                const text = response.text || "{}";
                const jsonMatch = text.match(/```json\s*([\s\S]*?)\s*```/);
                aiResult = JSON.parse(jsonMatch ? jsonMatch[1] : text.replace(/```json|```/g, '').trim());
            } catch (apiError) {
                console.warn("API Switch to Offline", apiError);
                setIsMockMode(true);
                await new Promise(r => setTimeout(r, 1000));
                // Fallback simulation (Safe by default)
                let isMatch = false;
                let fallbackName = "VERIFIED CITIZEN";
                // Only trigger criminal in mock mode if user explicitly selected a target button
                if (target === 'srinivasan') { isMatch = true; fallbackName = "SRINIVASAN"; }
                else if (target === 'padhri') { isMatch = true; fallbackName = "PADHRI"; }
                aiResult = { isCriminal: isMatch, name: fallbackName, confidenceScore: isMatch ? 99.8 : 100, landmarkAnalysis: "Offline Logic" };
            }
        }
        
        setIsScanning(false);
        setIsVerifying(true);
        setStatus('CROSS-REFERENCING HQ DATABASE...');
        
        const backendVerification = await BackendService.verifyDetection(aiResult);
        const isVerified = backendVerification.verified || (target !== 'general' && aiResult.isCriminal);

        if ((forced === 'Criminal' || forced === 'Padhri') || (aiResult.isCriminal && isVerified)) {
          const match = backendVerification.data || { name: aiResult.name || 'Unknown', severity: 'Critical', history: 'Wanted Criminal' };
          setProgress(100);
          setStatus(`IDENTITY CONFIRMED: ${match.name.toUpperCase()}`);
          setScanResult({ name: match.name, isCriminal: true, confidence: aiResult.confidenceScore, history: match.history });
          
          // Trigger alert to police dashboard
          onDetected({ 
              name: match.name, 
              severity: match.severity, 
              image: imageData, 
              lat: location?.latitude || 0, 
              lng: location?.longitude || 0, 
              isCriminal: true, 
              history: match.history 
          });
          
          // Keep modal open slightly longer for effect, then close
          setTimeout(onClose, 6000); 
        } else {
          // SAFE / CITIZEN FLOW
          setProgress(100);
          setStatus('ID STATUS: CLEAR');
          setScanResult({ name: 'VERIFIED CITIZEN', isCriminal: false, confidence: 100 });
          setTimeout(() => {
            setIsVerifying(false);
            setScanResult(null);
            setStatus('SENTINEL SYSTEM: STANDBY');
            setProgress(0);
          }, 3000);
        }
      } catch (err: any) {
         setStatus("SCAN RESET. RETRYING...");
         setIsScanning(false);
         setIsVerifying(false);
         setProgress(0);
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-xl flex items-center justify-center z-[100] p-4 cursor-crosshair" onClick={onClose}>
      <div className="bg-black/80 border border-cyan-900/50 rounded-lg shadow-[0_0_150px_rgba(6,182,212,0.2)] w-full max-w-7xl overflow-hidden relative group" onClick={e => e.stopPropagation()}>
        
        {/* === FUTURISTIC HUD OVERLAY LAYERS === */}
        
        {/* 1. Grid Background */}
        <div className="absolute inset-0 z-10 pointer-events-none opacity-20 bg-[linear-gradient(rgba(6,182,212,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.3)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
        
        {/* 2. Scrolling Data Streams (Left & Right) */}
        <div className="absolute top-0 left-0 bottom-0 w-24 bg-black/40 z-20 hidden lg:flex flex-col p-2 overflow-hidden border-r border-cyan-900/50">
            {randomHex.map((hex, i) => (
                <div key={i} className="text-[8px] font-mono text-cyan-700/80 mb-1">{hex}</div>
            ))}
        </div>
        <div className="absolute top-0 right-0 bottom-0 w-24 bg-black/40 z-20 hidden lg:flex flex-col p-2 overflow-hidden border-l border-cyan-900/50 items-end">
             {randomHex.map((hex, i) => (
                <div key={i} className="text-[8px] font-mono text-cyan-700/80 mb-1">{hex}</div>
            ))}
        </div>

        {/* 3. Corner Brackets */}
        <div className="absolute top-10 left-32 w-16 h-16 border-t-2 border-l-2 border-cyan-400 z-30"></div>
        <div className="absolute top-10 right-32 w-16 h-16 border-t-2 border-r-2 border-cyan-400 z-30"></div>
        <div className="absolute bottom-10 left-32 w-16 h-16 border-b-2 border-l-2 border-cyan-400 z-30"></div>
        <div className="absolute bottom-10 right-32 w-16 h-16 border-b-2 border-r-2 border-cyan-400 z-30"></div>

        {/* 4. Top Header Bar */}
        <div className="absolute top-0 left-0 w-full h-16 bg-gradient-to-b from-cyan-950/80 to-transparent z-30 flex justify-between px-32 pt-4">
             <div className="flex items-center gap-2">
                 <div className="w-2 h-2 bg-cyan-400 animate-pulse"></div>
                 <span className="text-xs font-mono text-cyan-400 font-bold tracking-widest">SENTINEL_VISION_V4.2</span>
             </div>
             <div className="text-xs font-mono text-cyan-600 tracking-widest">{new Date().toLocaleTimeString()} // SECTOR 7G</div>
        </div>

        {/* 5. Main Video Feed */}
        <div className="relative aspect-video bg-black mx-24 my-10 border border-cyan-900/30 overflow-hidden shadow-inner">
          <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover opacity-60 grayscale-[30%] contrast-125" />
          <canvas ref={canvasRef} className="hidden" />
          
          {/* Tracking Reticles */}
          <div className="absolute inset-0 z-40 pointer-events-none">
            {trackingPoints.map((p, i) => (
              <div 
                key={i}
                className="absolute w-8 h-8 border border-cyan-400/60 rounded-sm transition-all duration-150 flex items-center justify-center"
                style={{ top: `${p.y}%`, left: `${p.x}%`, opacity: Math.random() * 0.5 + 0.3 }}
              >
                  <div className="w-full h-[1px] bg-cyan-400/50"></div>
                  <div className="h-full w-[1px] bg-cyan-400/50 absolute"></div>
              </div>
            ))}
          </div>

          {/* Central Aiming Reticle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-cyan-500/20 rounded-full z-20 flex items-center justify-center">
                <div className="w-60 h-60 border-t border-b border-cyan-500/40 rounded-full animate-spin-slow"></div>
                <div className="absolute w-4 h-4 bg-cyan-400/50 rounded-full"></div>
                <div className="absolute w-full h-[1px] bg-cyan-500/20"></div>
                <div className="absolute h-full w-[1px] bg-cyan-500/20"></div>
          </div>

          {/* Scanning Animation */}
          {(isScanning || isVerifying) && (
            <div className="absolute inset-0 z-30 pointer-events-none">
                <div className="w-full h-2 bg-cyan-400/80 shadow-[0_0_30px_#22d3ee] animate-scan-down"></div>
                <div className="absolute bottom-10 left-10 text-4xl font-mono font-black text-cyan-400/80">{Math.round(progress)}%</div>
            </div>
          )}

          {/* Result Overlay */}
          {scanResult && (
              <div className={`absolute inset-0 flex flex-col items-center justify-center backdrop-blur-sm z-50 animate-in fade-in zoom-in duration-300 ${scanResult.isCriminal ? 'bg-red-950/40' : 'bg-emerald-950/40'}`}>
                  <div className={`px-12 py-6 border-4 ${scanResult.isCriminal ? 'border-red-500 text-red-500' : 'border-emerald-500 text-emerald-500'} bg-black/80`}>
                      <h2 className="text-6xl font-black uppercase tracking-widest italic">{scanResult.isCriminal ? 'MATCH FOUND' : 'MATCH NEGATIVE'}</h2>
                      <p className="text-2xl font-mono text-center mt-2 text-white">{scanResult.name}</p>
                  </div>
              </div>
          )}
        </div>
        
        {/* 6. Bottom Controls & Status */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-slate-950 border-t border-cyan-900/50 z-30 flex justify-between items-center px-12">
            <div className="w-1/3">
                 <div className="text-[10px] text-cyan-600 mb-1 font-mono uppercase">System Diagnostic</div>
                 <div className="text-2xl font-mono font-bold text-cyan-400 tracking-wider truncate">{status}</div>
                 <div className="h-1 w-full bg-slate-900 mt-2 rounded-full overflow-hidden">
                     <div className={`h-full ${scanResult?.isCriminal ? 'bg-red-500' : 'bg-cyan-500'} transition-all duration-300`} style={{ width: `${Math.max(5, progress)}%` }}></div>
                 </div>
            </div>

            <div className="flex gap-4">
                 <button onClick={() => captureAndScan('general')} disabled={isScanning} className="px-8 py-4 bg-cyan-900/30 border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-black font-black uppercase tracking-widest transition-all skew-x-[-10deg]">
                    <span className="skew-x-[10deg] inline-block">Global Scan</span>
                 </button>
                 <button onClick={() => captureAndScan('srinivasan')} disabled={isScanning} className="px-6 py-4 bg-red-900/20 border border-red-500/50 text-red-400 hover:bg-red-500 hover:text-black font-bold uppercase tracking-widest transition-all skew-x-[-10deg]">
                    <span className="skew-x-[10deg] inline-block text-xs">Target: Srinivasan</span>
                 </button>
                 <button onClick={onClose} className="px-8 py-4 bg-slate-800 border border-slate-600 text-slate-400 hover:text-white font-black uppercase tracking-widest skew-x-[-10deg]">
                     <span className="skew-x-[10deg] inline-block">Abort</span>
                 </button>
            </div>
        </div>
        
        <style>{`
          @keyframes scan-down {
            0% { top: 0%; opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { top: 100%; opacity: 0; }
          }
          .animate-scan-down {
            animation: scan-down 1.5s linear infinite;
          }
          .animate-spin-slow {
             animation: spin 8s linear infinite;
          }
        `}</style>
      </div>
    </div>
  );
};

export default AIScannerModal;