import React, { useState, useEffect } from 'react';
import { Incident } from '../types';

interface AssignOfficerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAssign: (officerName: string) => void;
  incident: Incident | null;
  officers: string[];
}

const AssignOfficerModal: React.FC<AssignOfficerModalProps> = ({ isOpen, onClose, onAssign, incident, officers }) => {
  const [selectedOfficer, setSelectedOfficer] = useState('');

  useEffect(() => {
    if (incident) {
      setSelectedOfficer(incident.assignedOfficer);
    }
  }, [incident]);

  if (!isOpen || !incident) return null;

  const handleAssign = () => {
    onAssign(selectedOfficer);
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-slate-800 border border-slate-700 rounded-xl shadow-2xl w-full max-w-md" onClick={(e) => e.stopPropagation()}>
        <div className="p-6">
          <h2 className="text-2xl font-bold text-white mb-2">Assign Officer</h2>
          <p className="text-slate-400 mb-6">
            Assigning officer for Case ID: <span className="font-semibold text-cyan-400">{incident.id}</span>
          </p>
          
          <div className="space-y-4">
            <div>
              <label htmlFor="officerSelect" className="block text-sm font-medium text-slate-300 mb-1">Available Officers</label>
              <select 
                id="officerSelect" 
                value={selectedOfficer}
                onChange={(e) => setSelectedOfficer(e.target.value)}
                className="w-full px-3 py-2 bg-slate-700/60 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
              >
                {officers.map(officer => (
                  <option key={officer} value={officer}>{officer}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="bg-slate-900/50 px-6 py-4 flex justify-end gap-3 rounded-b-xl">
          <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-slate-300 bg-slate-700 rounded-md hover:bg-slate-600">Cancel</button>
          <button type="button" onClick={handleAssign} className="px-4 py-2 text-sm font-medium text-white bg-cyan-600 rounded-md hover:bg-cyan-700">Assign</button>
        </div>
      </div>
    </div>
  );
};

export default AssignOfficerModal;
