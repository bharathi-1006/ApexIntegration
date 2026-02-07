import React, { useState } from 'react';
import { UserRole, Incident, Alert, DetectionAlert } from './types';
import LoginPage from './components/LoginPage';
import CitizenDashboard from './components/CitizenDashboard';
import PoliceDashboard from './components/PoliceDashboard';
import Header from './components/Header';
import Footer from './components/Footer';

const initialIncidents: Incident[] = [
  { 
    id: 'INC001', 
    title: 'Robbery', 
    type: 'Robbery',
    description: 'Reported robbery at the downtown bank.',
    time: '10:45 PM', 
    position: { top: '20%', left: '30%' }, 
    priority: 'High', 
    reportedBy: 'Anonymous', 
    evidenceStatus: 'Collected', 
    assignedOfficer: 'Officer John',
    status: 'Active'
  },
];

const initialAlerts: Alert[] = [
    { id: 'ALERT001', text: 'HQ Sync: Sentinel active.', priority: 'Medium' },
];

const App: React.FC = () => {
  const [currentUserRole, setCurrentUserRole] = useState<UserRole | null>(null);
  const [incidents, setIncidents] = useState<Incident[]>(initialIncidents);
  const [alerts, setAlerts] = useState<Alert[]>(initialAlerts);
  const [detectionAlerts, setDetectionAlerts] = useState<DetectionAlert[]>([]);

  const handleLogin = (role: UserRole) => {
    setCurrentUserRole(role);
  };

  const handleLogout = () => {
    setCurrentUserRole(null);
  };

  const handleAddIncident = (newIncident: Omit<Incident, 'id' | 'time' | 'assignedOfficer' | 'status' | 'evidenceStatus'>) => {
    const incidentToAdd: Incident = {
      ...newIncident,
      id: `INC${(Math.random() * 1000).toFixed(0).padStart(3, '0')}`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      assignedOfficer: 'Unassigned',
      status: 'Pending',
      evidenceStatus: 'Pending',
      title: newIncident.type,
    };
    setIncidents(prevIncidents => [incidentToAdd, ...prevIncidents]);

    // Automatically trigger Police Alert for Criminal Recognition
    if (newIncident.type === 'Criminal Recognition') {
        // Extract location from description if available
        let locString = 'Unknown Location';
        if (newIncident.description && newIncident.description.includes('Loc:')) {
            locString = newIncident.description.split('Loc:')[1].trim();
        }

        const newAlert: DetectionAlert = {
            id: `DET-${Date.now()}`,
            criminalName: newIncident.detectedCriminal || 'Unknown Suspect',
            severity: 'Critical',
            location: locString,
            timestamp: new Date().toLocaleTimeString(),
            image: newIncident.detectionImage || '',
            history: newIncident.description.split('. Case:')[1]?.split('. Loc:')[0] || newIncident.description,
            // dbPhoto would ideally come from a DB lookup, but we rely on the backend verification logic which passed history
        };
        
        // Add to detection alerts for immediate police popup
        setDetectionAlerts(prev => [newAlert, ...prev]);
        
        // Also add a textual alert to the feed
        setAlerts(prev => [{ 
            id: `ALERT-${Date.now()}`, 
            text: `CRITICAL: ${newIncident.detectedCriminal?.toUpperCase()} spotted at ${locString}. DISPATCH IMMEDIATE.`, 
            priority: 'High' 
        }, ...prev]);
    }
  };

  const handleSOS = (location: GeolocationCoordinates | null) => {
    const locationText = location 
      ? `at location ${location.latitude.toFixed(4)}, ${location.longitude.toFixed(4)}`
      : `(location not available)`;

    const sosIncident: Incident = {
      id: `SOS${Date.now()}`,
      title: 'SOS Emergency Alert',
      type: 'SOS Alert',
      description: `Immediate assistance required ${locationText}.`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'Active',
      priority: 'High',
      assignedOfficer: 'Unassigned',
      position: { top: '50%', left: '50%' },
      reportedBy: 'Citizen SOS',
      evidenceStatus: 'Pending',
    };
    
    setIncidents(prev => [sosIncident, ...prev]);
    setAlerts(prev => [{ id: `ALERT${Date.now()}`, text: `SOS ALERT: assistance needed ${locationText}`, priority: 'High' }, ...prev]);
  };

  const handleAssignOfficer = (incidentId: string, officerName: string) => {
    setIncidents(prevIncidents => 
        prevIncidents.map(incident => 
            incident.id === incidentId 
            ? { ...incident, assignedOfficer: officerName, status: officerName === 'Unassigned' ? 'Pending' : 'Active' } 
            : incident
        )
    );
  };

  const clearDetectionAlert = (id: string) => {
    setDetectionAlerts(prev => prev.filter(a => a.id !== id));
  };

  const renderContent = () => {
    if (!currentUserRole) return <LoginPage onLogin={handleLogin} />;

    switch (currentUserRole) {
      case UserRole.CITIZEN:
        return <CitizenDashboard onReportIncident={handleAddIncident} onSOS={handleSOS} />;
      case UserRole.POLICE_WSD:
      case UserRole.POLICE_MEN:
        return (
          <PoliceDashboard 
            role={currentUserRole} 
            incidents={incidents} 
            alerts={alerts} 
            detectionAlerts={detectionAlerts}
            onAssignOfficer={handleAssignOfficer}
            onClearDetection={clearDetectionAlert}
          />
        );
      default:
        return <LoginPage onLogin={handleLogin} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen font-sans text-slate-200">
      <Header isLoggedIn={!!currentUserRole} onLogout={handleLogout} />
      <main className="flex-grow flex items-center justify-center p-4 relative z-10">
        {renderContent()}
      </main>
      <Footer />
    </div>
  );
};

export default App;