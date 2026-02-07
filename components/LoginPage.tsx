import React, { useState } from 'react';
import { UserRole } from '../types';
import { BackendService } from '../services/backend';

interface LoginPageProps {
  onLogin: (role: UserRole) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [selectedRole, setSelectedRole] = useState<UserRole>(UserRole.CITIZEN);
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const roles = [UserRole.CITIZEN, UserRole.POLICE_WSD, UserRole.POLICE_MEN];

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setError('');
    
    const result = await BackendService.authenticate(userId, password, selectedRole);
    
    if (result.success) {
      onLogin(selectedRole);
    } else {
      setError(result.message || 'Access Denied');
      setIsLoggingIn(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto perspective-1000">
      <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.6)] overflow-hidden hover:shadow-[0_20px_80px_rgba(6,182,212,0.15)] transition-all duration-500 animate-[float_6s_ease-in-out_infinite]">
        <div className="p-10 relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50"></div>
          
          <div className="flex flex-col items-center text-center mb-8">
             {/* Logo Container - Adjusted for Gold/Navy Badge */}
             <div className="bg-slate-800/50 p-4 rounded-2xl mb-4 border border-slate-600/50 shadow-[0_0_25px_rgba(0,0,0,0.3)] backdrop-blur-sm group hover:border-yellow-500/30 transition-all duration-300">
                <img 
                    src="/components/apex.png" 
                    alt="APEX HQ Badge" 
                    className="w-28 h-28 object-contain drop-shadow-[0_4px_6px_rgba(0,0,0,0.5)] group-hover:drop-shadow-[0_0_20px_rgba(234,179,8,0.5)] group-hover:scale-105 transition-all duration-300"
                    onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        e.currentTarget.nextElementSibling?.classList.remove('hidden');
                    }}
                />
                {/* Fallback SVG */}
                <svg className="hidden w-20 h-20 text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                     <path fillRule="evenodd" d="M12.516 2.17a.75.75 0 0 0-1.032 0 11.209 11.209 0 0 1-7.877 3.08.75.75 0 0 0-.722.515A12.74 12.74 0 0 0 2.25 9.75c0 5.942 4.064 10.933 9.563 12.348a.749.749 0 0 0 .374 0c5.499-1.415 9.563-6.406 9.563-12.348 0-1.352-.272-2.636-.759-3.803a.75.75 0 0 0-.722-.516l-.043.003a11.21 11.21 0 0 1-7.71-3.265ZM12 4.043c1.942 1.487 4.316 2.376 6.758 2.54 1.396 6.307-2.31 11.66-6.758 13.067C7.568 18.243 3.862 12.89 5.258 6.583 7.691 6.42 10.06 5.53 12 4.043Z" clipRule="evenodd" />
                </svg>
            </div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight italic">APEX <span className="text-cyan-400">HQ</span></h1>
            <p className="text-slate-400 mt-2 text-[10px] uppercase tracking-[0.3em] font-black">Authorized Access Only</p>
          </div>

          <div className="mb-8">
            <div className="flex bg-slate-950/50 rounded-xl p-1.5 border border-white/5">
              {roles.map((role) => (
                <button
                  key={role}
                  onClick={() => { setSelectedRole(role); setError(''); }}
                  className={`w-full py-2.5 text-[10px] font-black uppercase tracking-widest rounded-lg transition-all duration-300 focus:outline-none 
                    ${selectedRole === role 
                      ? 'bg-cyan-600 text-white shadow-[0_0_15px_rgba(8,145,178,0.5)]' 
                      : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
                    }`}
                >
                  {role === UserRole.POLICE_MEN ? 'Police' : role === UserRole.POLICE_WSD ? 'WSD' : 'Citizen'}
                </button>
              ))}
            </div>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-1 group">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1 group-hover:text-cyan-400 transition-colors">Terminal Identity</label>
              <input
                type="text"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                placeholder="USER ID"
                className="w-full px-5 py-4 bg-slate-800/30 border border-slate-700/50 rounded-2xl text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 focus:bg-slate-800/50 focus:shadow-[0_0_20px_rgba(6,182,212,0.1)] transition-all font-mono"
              />
            </div>
            <div className="space-y-1 group">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1 group-hover:text-cyan-400 transition-colors">Secure Passkey</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-5 py-4 bg-slate-800/30 border border-slate-700/50 rounded-2xl text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 focus:bg-slate-800/50 focus:shadow-[0_0_20px_rgba(6,182,212,0.1)] transition-all font-mono"
              />
            </div>

            {error && (
                <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-[10px] font-bold py-3 px-4 rounded-xl text-center uppercase tracking-widest animate-pulse">
                    {error}
                </div>
            )}

            <button
              type="submit"
              disabled={isLoggingIn}
              className={`w-full py-5 px-4 bg-gradient-to-r from-cyan-600 to-cyan-500 text-white text-xs font-black uppercase tracking-[0.2em] rounded-2xl shadow-lg transition-all duration-300 transform active:scale-95 border border-cyan-400/20 ${isLoggingIn ? 'opacity-50 cursor-not-allowed' : 'hover:from-cyan-500 hover:to-cyan-400 hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] hover:-translate-y-1'}`}
            >
              {isLoggingIn ? 'Decrypting...' : 'Initiate Session'}
            </button>
          </form>

          <div className="mt-10 border-t border-white/5 pt-6 flex justify-between items-center text-[8px] font-mono text-slate-600 uppercase tracking-widest">
            <span>Server: DC-NORTH-1</span>
            <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                Status: Online
            </span>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
            100% { transform: translateY(0px); }
        }
      `}</style>
    </div>
  );
};

export default LoginPage;