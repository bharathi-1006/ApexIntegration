import React, { useState, useEffect, useRef } from 'react';

interface SOSModalProps {
  onClose: () => void;
  onConfirm: (location: GeolocationCoordinates | null) => void;
}

const SOSModal: React.FC<SOSModalProps> = ({ onClose, onConfirm }) => {
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [location, setLocation] = useState<GeolocationCoordinates | null>(null);
  const [locationError, setLocationError] = useState('');
  const [holdProgress, setHoldProgress] = useState(0);
  const holdTimeout = useRef<number | null>(null);
  const holdInterval = useRef<number | null>(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => setLocation(position.coords),
        (err) => setLocationError(`Could not fetch location: ${err.message}`)
      );
    } else {
      setLocationError('Geolocation is not supported by your browser.');
    }
    
    // Cleanup refs on unmount
    return () => {
        if(holdTimeout.current) clearTimeout(holdTimeout.current);
        if(holdInterval.current) clearInterval(holdInterval.current);
    }
  }, []);

  const handleConfirm = () => {
    setIsConfirmed(true);
    onConfirm(location);
    if (holdInterval.current) clearInterval(holdInterval.current);
  };

  const handleMouseDown = () => {
    holdInterval.current = window.setInterval(() => {
        setHoldProgress(p => Math.min(p + 10, 100));
    }, 150);
    holdTimeout.current = window.setTimeout(handleConfirm, 1500); // 1.5 seconds hold
  };

  const handleMouseUp = () => {
    if(holdTimeout.current) clearTimeout(holdTimeout.current);
    if(holdInterval.current) clearInterval(holdInterval.current);
    setHoldProgress(0);
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-slate-800 border border-red-500/50 rounded-xl shadow-2xl w-full max-w-sm text-center" onClick={(e) => e.stopPropagation()}>
        {!isConfirmed ? (
          <>
            <div className="p-8">
              <h2 className="text-2xl font-bold text-red-400 mb-2">Emergency SOS</h2>
              <p className="text-slate-300 mb-6">This will alert authorities with your current location. Press and hold to confirm.</p>
              <div className="flex justify-center">
                <button
                  onMouseDown={handleMouseDown}
                  onMouseUp={handleMouseUp}
                  onTouchStart={handleMouseDown}
                  onTouchEnd={handleMouseUp}
                  className="relative w-32 h-32 rounded-full bg-red-600 text-white font-bold text-lg flex items-center justify-center shadow-lg transform active:scale-95 transition-transform focus:outline-none"
                >
                  <div className="absolute inset-0 border-4 border-red-400 rounded-full transition-all" style={{ clipPath: `inset(${100 - holdProgress}% 0 0 0)` }}></div>
                  <span className="relative z-10">HOLD</span>
                </button>
              </div>
            </div>
            <div className="bg-slate-900/50 px-6 py-4 flex justify-center rounded-b-xl">
              <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-slate-300 bg-slate-700 rounded-md hover:bg-slate-600">Cancel</button>
            </div>
          </>
        ) : (
          <div className="p-8">
            <h2 className="text-2xl font-bold text-green-400 mb-2">SOS Activated</h2>
            <p className="text-slate-300 mb-4">Help is on the way. Authorities have been notified of your location.</p>
            <div className="bg-slate-900/50 rounded-lg p-3 text-sm text-cyan-300 font-mono">
              {locationError && <p className="text-red-400">{locationError}</p>}
              {location && <p>Lat: {location.latitude.toFixed(5)}, Lon: {location.longitude.toFixed(5)}</p>}
              {!location && !locationError && <p>Acquiring coordinates...</p>}
            </div>
             <button onClick={onClose} className="mt-6 px-6 py-2 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700">Close</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SOSModal;