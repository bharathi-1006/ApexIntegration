
import React, { useState, useEffect } from 'react';
import { UserRole, Incident, Alert, DetectionAlert } from '../types';
import LiveCrimeMap from './LiveCrimeMap';
import QuickActionModal from './QuickActionModal';
import AssignOfficerModal from './AssignOfficerModal';
import DetectionPopup from './DetectionPopup';

interface PoliceDashboardProps {
  role: UserRole.POLICE_WSD | UserRole.POLICE_MEN;
  incidents: Incident[];
  alerts: Alert[];
  detectionAlerts: DetectionAlert[];
  onAssignOfficer: (incidentId: string, officerName: string) => void;
  onClearDetection: (id: string) => void;
}

const icons = {
  dispatch: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 mr-2"><path d="M3.5 2.75a.75.75 0 0 0-1.5 0v14.5a.75.75 0 0 0 1.5 0v-4.392l1.657-.348a6.449 6.449 0 0 1 4.271.572 7.948 7.948 0 0 0 5.965.572l1.657-.348V2.75a.75.75 0 0 0-1.5 0v4.392l-1.657.348a6.449 6.449 0 0 1-4.271-.572A7.948 7.948 0 0 0 3.5 6.842V2.75Z" /></svg>,
  report: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 mr-2"><path d="M5.433 13.917l1.262-3.155A4 4 0 0 1 7.58 9.42l6.92-6.918a2.121 2.121 0 0 1 3 3l-6.92 6.918c-.383.383-.84.685-1.343.886l-3.154 1.262a.5.5 0 0 1-.65-.65Z" /><path d="M3.5 5.75c0-.69.56-1.25 1.25-1.25H10A.75.75 0 0 0 10 3H4.75A2.75 2.75 0 0 0 2 5.75v9.5A2.75 2.75 0 0 0 4.75 18h9.5A2.75 2.75 0 0 0 17 15.25V10a.75.75 0 0 0-1.5 0v5.25c0 .69-.56 1.25-1.25 1.25h-9.5c-.69 0-1.25-.56-1.25-1.25v-9.5Z" /></svg>,
  warrant: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 mr-2"><path fillRule="evenodd" d="M15.992 4.01a.75.75 0 0 1 .154 1.054l-5.25 6.5a.75.75 0 0 1-1.142-.01L6.33 6.94a.75.75 0 0 1 1.04-1.08l2.67 3.205 4.72-5.9a.75.75 0 0 1 1.054-.154Z" clipRule="evenodd" /><path d="M4 2.5A2.5 2.5 0 0 0 1.5 5v10A2.5 2.5 0 0 0 4 17.5h12A2.5 2.5 0 0 0 18.5 15V5A2.5 2.5 0 0 0 16 2.5H4ZM2.5 5A1.5 1.5 0 0 1 4 3.5h12A1.5 1.5 0 0 1 17.5 5v10A1.5 1.5 0 0 1 16 16.5H4A1.5 1.5 0 0 1 2.5 15V5Z" /></svg>,
};

const PoliceDashboard: React.FC<PoliceDashboardProps> = ({ role, incidents, alerts, detectionAlerts, onAssignOfficer, onClearDetection }) => {
  const departmentName = role === UserRole.POLICE_WSD ? "Women Safety Department" : "General Department";
  const [isActionModalOpen, setIsActionModalOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState<string | null>(null);
  const [actionStatus, setActionStatus] = useState('');
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(null);
  const [activeDetection, setActiveDetection] = useState<DetectionAlert | null>(null);

  useEffect(() => {
    if (detectionAlerts.length > 0) {
      setActiveDetection(detectionAlerts[0]);
    } else {
      setActiveDetection(null);
    }
  }, [detectionAlerts]);

  const officers = ['Officer John', 'Officer Jane', 'Sgt. Miller', 'Det. Rosa', 'Unassigned'];

  const handleQuickAction = (action: string) => {
    setSelectedAction(action);
    setIsActionModalOpen(true);
    setActionStatus('');
  };
  
  const handleConfirmAction = () => {
    setActionStatus(`${selectedAction} request filed.`);
    setTimeout(() => setIsActionModalOpen(false), 1500);
  };

  const handleOpenAssignModal = (incident: Incident) => {
    setSelectedIncident(incident);
    setIsAssignModalOpen(true);
  };

  const handleAssignAndClose = (officerName: string) => {
    if (selectedIncident) onAssignOfficer(selectedIncident.id, officerName);
    setIsAssignModalOpen(false);
    setSelectedIncident(null);
  };
  
  const relevantIncidents = role === UserRole.POLICE_WSD 
    ? incidents.filter(c => c.type === 'Assault' || c.type === 'SOS Alert' || c.type === 'Criminal Recognition')
    : incidents;

  return (
    <>
      <div className="w-full max-w-7xl mx-auto p-4 space-y-6">
        <div className='text-center mb-8'>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-2 tracking-tight drop-shadow-xl">Police Command Center</h1>
          <p className="text-lg text-cyan-400 font-mono tracking-widest uppercase">{departmentName}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-slate-900/60 backdrop-blur-md border border-slate-700/50 rounded-2xl p-4 h-96 shadow-2xl transition-all hover:border-slate-600">
              <h2 className="text-xl font-bold text-white mb-2 px-2 flex justify-between items-center">
                <span>Live Crime Map</span>
                {detectionAlerts.length > 0 && (
                    <span className="flex items-center gap-2 text-xs bg-red-600/20 text-red-400 border border-red-500/50 px-3 py-1 rounded-full animate-pulse">
                        <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                        ACTIVE DETECTION
                    </span>
                )}
              </h2>
              <LiveCrimeMap incidents={incidents} />
            </div>
            
            <div className="bg-slate-900/60 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 shadow-2xl">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-cyan-500 rounded-full"></span>
                Incident Case Files
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-700/50">
                  <table className="w-full text-sm text-left text-slate-300">
                      <thead className="text-xs text-cyan-400 uppercase bg-slate-800/80">
                          <tr>
                              <th scope="col" className="px-6 py-4">ID</th>
                              <th scope="col" className="px-6 py-4">Type</th>
                              <th scope="col" className="px-6 py-4">Status</th>
                              <th scope="col" className="px-6 py-4">Priority</th>
                              <th scope="col" className="px-6 py-4">Officer</th>
                          </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-700/50">
                          {relevantIncidents.map((c) => (
                              <tr key={c.id} className="hover:bg-slate-800/60 transition-colors duration-200 cursor-default group">
                                  <td className="px-6 py-4 font-mono text-cyan-500 font-bold group-hover:text-cyan-400">{c.id}</td>
                                  <td className="px-6 py-4 font-semibold text-white">{c.type}</td>
                                  <td className="px-6 py-4">
                                      <span className={`px-3 py-1 text-xs font-bold rounded-full border ${
                                          c.status === 'Active' ? 'bg-green-500/10 border-green-500/30 text-green-400' : 'bg-yellow-500/10 border-yellow-500/30 text-yellow-400'
                                      }`}>
                                        {c.status}
                                      </span>
                                  </td>
                                  <td className="px-6 py-4">
                                      <span className={`font-black uppercase text-xs tracking-wider ${c.priority === 'High' ? 'text-red-500' : 'text-yellow-500'}`}>{c.priority}</span>
                                  </td>
                                  <td className="px-6 py-4">
                                    <button onClick={() => handleOpenAssignModal(c)} className="text-slate-400 hover:text-white transition-colors underline decoration-slate-600 hover:decoration-white underline-offset-4">
                                        {c.assignedOfficer}
                                    </button>
                                  </td>
                              </tr>
                          ))}
                      </tbody>
                  </table>
              </div>
            </div>
          </div>

          <div className="space-y-6">
              <div className="bg-slate-900/60 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 shadow-2xl">
                  <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <span className="w-1.5 h-6 bg-red-500 rounded-full"></span>
                    Urgent Alerts
                  </h2>
                  <div className="space-y-3 max-h-60 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-slate-700">
                      {alerts.map(alert => (
                          <div key={alert.id} className={`p-4 rounded-xl text-sm border-l-4 shadow-lg transition-transform hover:scale-[1.02] ${alert.priority === 'High' ? 'bg-red-500/10 border-l-red-500 border-y border-r border-red-500/10' : 'bg-yellow-500/10 border-l-yellow-500 border-y border-r border-yellow-500/10'}`}>
                            <div className="flex justify-between items-start mb-1">
                                <span className={`text-xs font-black uppercase tracking-wider ${alert.priority === 'High' ? 'text-red-400' : 'text-yellow-400'}`}>{alert.priority} Priority</span>
                                <span className="text-[10px] text-slate-500 font-mono">NOW</span>
                            </div>
                            <p className="text-slate-200 font-medium">{alert.text}</p>
                          </div>
                      ))}
                  </div>
              </div>
              
              <div className="bg-slate-900/60 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 shadow-2xl">
                  <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <span className="w-1.5 h-6 bg-purple-500 rounded-full"></span>
                    Quick Actions
                  </h2>
                  <div className="space-y-3">
                      <button 
                        onClick={() => handleQuickAction('Dispatch Backup')} 
                        className="flex items-center justify-center w-full p-4 bg-blue-600/10 border border-blue-500/20 text-blue-400 rounded-xl font-bold hover:bg-blue-600 hover:text-white hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:-translate-y-1 transition-all duration-300 group"
                      >
                        <span className="group-hover:scale-110 transition-transform duration-300">{icons.dispatch}</span> 
                        Dispatch Backup
                      </button>
                      
                      <button 
                        onClick={() => handleQuickAction('File Field Report')} 
                        className="flex items-center justify-center w-full p-4 bg-purple-600/10 border border-purple-500/20 text-purple-400 rounded-xl font-bold hover:bg-purple-600 hover:text-white hover:shadow-[0_0_20px_rgba(147,51,234,0.4)] hover:-translate-y-1 transition-all duration-300 group"
                      >
                         <span className="group-hover:scale-110 transition-transform duration-300">{icons.report}</span>
                         File Report
                      </button>
                      
                      <button 
                        onClick={() => handleQuickAction('Request Warrant')} 
                        className="flex items-center justify-center w-full p-4 bg-green-600/10 border border-green-500/20 text-green-400 rounded-xl font-bold hover:bg-green-600 hover:text-white hover:shadow-[0_0_20px_rgba(22,163,74,0.4)] hover:-translate-y-1 transition-all duration-300 group"
                      >
                        <span className="group-hover:scale-110 transition-transform duration-300">{icons.warrant}</span>
                        Request Warrant
                      </button>
                  </div>
              </div>
          </div>
        </div>
      </div>

      {activeDetection && (
        <DetectionPopup 
          alert={activeDetection} 
          onClose={() => onClearDetection(activeDetection.id)} 
        />
      )}

      <QuickActionModal isOpen={isActionModalOpen} onClose={() => setIsActionModalOpen(false)} onConfirm={handleConfirmAction} actionName={selectedAction} statusMessage={actionStatus} />
      <AssignOfficerModal isOpen={isAssignModalOpen} onClose={() => setIsAssignModalOpen(false)} onAssign={handleAssignAndClose} incident={selectedIncident} officers={officers} />
    </>
  );
};

export default PoliceDashboard;
