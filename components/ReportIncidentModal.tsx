import React, { useState } from 'react';
import { Incident } from '../types';

interface ReportIncidentModalProps {
  onClose: () => void;
  onReport: (incident: Omit<Incident, 'id' | 'time' | 'assignedOfficer' | 'status' | 'evidenceStatus'>) => void;
}

const ReportIncidentModal: React.FC<ReportIncidentModalProps> = ({ onClose, onReport }) => {
  const [incidentType, setIncidentType] = useState('Theft');
  const [description, setDescription] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [location, setLocation] = useState<GeolocationCoordinates | null>(null);
  const [locationError, setLocationError] = useState('');
  
  const handleGetLocation = () => {
    setLocationError('');
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => setLocation(position.coords),
        (err) => setLocationError(`Could not fetch location: ${err.message}`)
      );
    } else {
      setLocationError('Geolocation is not supported by your browser.');
    }
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Fix: Added missing 'title' property to match the required type Omit<Incident, ...>
    onReport({
      title: incidentType,
      type: incidentType,
      description,
      priority: 'Medium', // Default priority for citizen reports
      reportedBy: isAnonymous ? 'Anonymous' : 'Citizen User',
      position: { // Random position for demo purposes
        top: `${Math.random() * 80 + 10}%`,
        left: `${Math.random() * 80 + 10}%`,
      },
    });
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-slate-800 border border-slate-700 rounded-xl shadow-2xl w-full max-w-lg" onClick={(e) => e.stopPropagation()}>
        <form onSubmit={handleSubmit}>
          <div className="p-6">
            <h2 className="text-2xl font-bold text-white mb-4">Report an Incident</h2>
            
            <div className="space-y-4">
              <div>
                <label htmlFor="incidentType" className="block text-sm font-medium text-slate-300 mb-1">Type of Incident</label>
                <select 
                  id="incidentType" 
                  value={incidentType}
                  onChange={(e) => setIncidentType(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-700/60 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                >
                  <option>Theft</option>
                  <option>Assault</option>
                  <option>Vandalism</option>
                  <option>Suspicious Activity</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="description" className="block text-sm font-medium text-slate-300 mb-1">Description</label>
                <textarea 
                  id="description" 
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-700/60 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  placeholder="Provide details about the incident..."
                  required
                ></textarea>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Location</label>
                <div className="flex items-center gap-4 p-3 bg-slate-700/60 border border-slate-600 rounded-lg">
                  <div className="flex-grow text-sm">
                    {locationError && <p className="text-red-400">{locationError}</p>}
                    {location && <p className="text-green-400">Location captured: {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}</p>}
                    {!location && !locationError && <p className="text-slate-400">Attach your current location.</p>}
                  </div>
                  <button type="button" onClick={handleGetLocation} className="px-3 py-1 text-sm bg-cyan-500 text-white rounded-md font-semibold hover:bg-cyan-600">Get Location</button>
                </div>
              </div>

              <div className="flex items-center">
                <input 
                  id="anonymous" 
                  type="checkbox" 
                  checked={isAnonymous}
                  onChange={(e) => setIsAnonymous(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-600 bg-slate-700 text-cyan-500 focus:ring-cyan-600"
                />
                <label htmlFor="anonymous" className="ml-2 block text-sm text-slate-300">Report Anonymously</label>
              </div>
            </div>
          </div>

          <div className="bg-slate-900/50 px-6 py-4 flex justify-end gap-3 rounded-b-xl">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-slate-300 bg-slate-700 rounded-md hover:bg-slate-600">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-cyan-600 rounded-md hover:bg-cyan-700">Submit Report</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReportIncidentModal;