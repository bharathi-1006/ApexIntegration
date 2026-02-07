import React, { useState, useEffect } from 'react';
import { Incident } from '../types';

const MapPinIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path fillRule="evenodd" d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a2.25 2.25 0 00.286-.176L21 16.08a2.25 2.25 0 00-2.25-2.25h-5.379a.75.75 0 01-.53-.22L11.47 12.3a.75.75 0 00-1.06 0l-1.38 1.38a.75.75 0 01-.53.22H3.25a2.25 2.25 0 00-2.25 2.25v.003l6.512 6.512a2.25 2.25 0 00.286.176z" clipRule="evenodd" />
  </svg>
);

interface LiveCrimeMapProps {
  incidents: Incident[];
}

const LiveCrimeMap: React.FC<LiveCrimeMapProps> = ({ incidents }) => {
  const [location, setLocation] = useState<GeolocationCoordinates | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeIncidentId, setActiveIncidentId] = useState<string | null>(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation(position.coords);
          setError(null);
        },
        (err) => {
          setError(`Error getting location: ${err.message}`);
        }
      );
    } else {
      setError("Geolocation is not supported by this browser.");
    }
  }, []);

  const handleMarkerClick = (id: string) => {
    setActiveIncidentId(prevId => (prevId === id ? null : id));
  };

  const handleMapClick = () => {
    setActiveIncidentId(null);
  };

  return (
    <div className="relative w-full h-full bg-slate-900 rounded-lg overflow-hidden border border-slate-700" onClick={handleMapClick}>
      {/* Mock grid lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,theme(colors.slate.700/50)_1px,transparent_1px),linear-gradient(to_bottom,theme(colors.slate.700/50)_1px,transparent_1px)] bg-[size:2rem_2rem]"></div>
      
      {/* Incident Markers */}
      {incidents.map((incident) => {
        const isActive = activeIncidentId === incident.id;
        return (
          <div
            key={incident.id}
            className="absolute"
            style={{ top: incident.position.top, left: incident.position.left }}
          >
            <button
              onClick={(e) => {
                e.stopPropagation(); // Prevent map click from firing
                handleMarkerClick(incident.id);
              }}
              className={`relative flex items-center justify-center w-6 h-6 transform hover:scale-125 transition-transform duration-200 focus:outline-none z-10
                ${incident.priority === 'High' ? 'text-red-500' : incident.priority === 'Medium' ? 'text-yellow-500' : 'text-green-500'}
              `}
              aria-label={`Incident: ${incident.type}`}
            >
              {incident.priority === 'High' && (
                <span className="absolute inline-flex h-full w-full rounded-full bg-current opacity-75 animate-ping"></span>
              )}
              <MapPinIcon className="relative inline-flex w-6 h-6" />
            </button>

            {/* Tooltip */}
            {isActive && (
              <div 
                className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-56 bg-slate-800 text-white p-3 rounded-lg shadow-2xl z-20 border border-slate-600 transition-opacity duration-200"
                onClick={(e) => e.stopPropagation()}
              >
                <h4 className="font-bold text-base mb-2 text-cyan-400">{incident.type}</h4>
                <ul className="text-xs text-slate-300 space-y-1.5">
                    <li className="flex justify-between"><span className="font-semibold text-slate-400">Time:</span> {incident.time}</li>
                    <li className="flex justify-between"><span className="font-semibold text-slate-400">Reported By:</span> {incident.reportedBy || 'N/A'}</li>
                    <li className="flex justify-between"><span className="font-semibold text-slate-400">Evidence:</span> 
                        <span className={`px-2 py-0.5 text-xs rounded-full ${
                            incident.evidenceStatus === 'Collected' ? 'bg-green-500/20 text-green-400' :
                            incident.evidenceStatus === 'Pending' ? 'bg-yellow-500/20 text-yellow-400' :
                            'bg-blue-500/20 text-blue-400'
                        }`}>{incident.evidenceStatus}</span>
                    </li>
                    <li className="flex justify-between"><span className="font-semibold text-slate-400">Officer:</span> {incident.assignedOfficer}</li>
                </ul>
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-3 h-3 bg-slate-800 transform rotate-45 border-b border-r border-slate-600"></div>
              </div>
            )}
          </div>
        );
      })}

      {location && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
            <div className="w-4 h-4 bg-cyan-400 rounded-full border-2 border-white shadow-lg"></div>
            <div className="absolute w-12 h-12 bg-cyan-400/20 rounded-full animate-ping"></div>
        </div>
      )}

      <div className="absolute bottom-2 left-2 bg-slate-900/80 backdrop-blur-sm text-white text-xs p-2 rounded-md">
        {error ? (
          <p className="text-red-400">{error}</p>
        ) : location ? (
          <p>
            Your Location: {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
          </p>
        ) : (
          <p>Fetching location...</p>
        )}
      </div>
    </div>
  );
};

export default LiveCrimeMap;