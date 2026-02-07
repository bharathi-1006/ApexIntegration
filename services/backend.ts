import { UserRole } from '../types';

// Encapsulated Backend Database Simulation
export const BackendService = {
  // Users Database
  users: [
    { id: 'citizen01', password: 'password123', role: UserRole.CITIZEN, name: 'Legit Citizen' },
    { id: 'citizen02', password: 'password123', role: UserRole.CITIZEN, name: 'Safe Citizen' },
    { id: 'wsd_officer_jane', password: 'password123', role: UserRole.POLICE_WSD, name: 'Officer Jane' },
    { id: 'officer_john', password: 'password123', role: UserRole.POLICE_MEN, name: 'Officer John' },
  ],

  // TARGET VISUAL SIGNATURES (CRITICAL ACCURACY)
  criminals: [
    {
      id: 'crim_srinivasan',
      name: 'Srinivasan',
      vitalPoints: {
        face: 'Ash Mark on Forehead (Vibhuthi).',
        outfit: 'Black Shirt.',
      },
      severity: 'Critical',
      history: 'Wanted Suspect. Identified by Black Shirt and forehead markings.',
      photo: 'https://ui-avatars.com/api/?name=Srinivasan&background=000&color=fff&size=256' 
    },
    {
      id: 'crim_padhri',
      name: 'Padhri',
      vitalPoints: {
        face: 'Mustache/Beard.',
        outfit: 'Red or Maroon Patterned Shirt.',
      },
      severity: 'High',
      history: 'Wanted Suspect. Identified by Red/Maroon patterned shirt.',
      photo: 'https://ui-avatars.com/api/?name=Padhri&background=7f1d1d&color=fff&size=256'
    }
  ],

  async authenticate(userId: string, password: string, role: UserRole) {
    await new Promise(resolve => setTimeout(resolve, 800));
    const user = this.users.find(u => u.id === userId && u.password === password && u.role === role);
    if (user) return { success: true, user };
    return { success: false, message: 'Terminal Auth Failure: Invalid credentials.' };
  },

  /**
   * ROBUST VERIFICATION ENGINE
   * 1. Matches ID from AI to DB.
   * 2. Cross-references visual keywords to ensure the Model isn't hallucinating.
   */
  async verifyDetection(aiResult: any) {
    // Neural verification delay
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Find the criminal record based on the name or ID identified by AI
    const match = this.criminals.find(c => 
      c.name.toLowerCase() === aiResult.name?.toLowerCase() || 
      c.id === aiResult.matchedProfileId
    );
    
    if (match && aiResult.isCriminal) {
      const analysis = (aiResult.landmarkAnalysis || "").toLowerCase();
      
      // LOGIC: Ensure the Visual Description matches the Database Record
      // Strict "AND" logic applied to reduce false positives.
      
      let visualConfirmation = false;

      if (match.id === 'crim_srinivasan') {
        // STRICT: Must have Black Shirt AND Ash/Mark
        const hasBlackShirt = analysis.includes('black') || analysis.includes('dark');
        const hasMark = analysis.includes('ash') || analysis.includes('white') || analysis.includes('vibhuthi') || analysis.includes('mark');
        
        if (hasBlackShirt && hasMark) visualConfirmation = true;
      } 
      else if (match.id === 'crim_padhri') {
        // STRICT: Must have Red/Maroon AND Pattern
        const hasColor = analysis.includes('red') || analysis.includes('maroon') || analysis.includes('crimson');
        const hasPattern = analysis.includes('pattern') || analysis.includes('print') || analysis.includes('design') || analysis.includes('check');
        
        if (hasColor && hasPattern) visualConfirmation = true;
      }

      if (visualConfirmation) {
        return { verified: true, data: match };
      }
    }
    
    // If AI detected "Criminal" but visual description didn't match the DB strict features, force fail
    return { verified: false, label: 'Verified Citizen' };
  }
};