import React from 'react';

interface SafetyTipsModalProps {
  onClose: () => void;
}

const safetyTips = [
  "Be aware of your surroundings, especially at night or in unfamiliar places.",
  "Trust your instincts. If a situation feels unsafe, leave immediately.",
  "Share your location with a trusted friend or family member when going out alone.",
  "Keep your phone charged and emergency numbers easily accessible.",
  "Avoid displaying expensive items like jewelry or electronics in public.",
  "Walk in well-lit, populated areas whenever possible.",
  "If you think you are being followed, cross the street and head to a public place."
];

const CheckIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
        <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.052-.143Z" clipRule="evenodd" />
    </svg>
);


const SafetyTipsModal: React.FC<SafetyTipsModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-slate-800 border border-slate-700 rounded-xl shadow-2xl w-full max-w-lg" onClick={(e) => e.stopPropagation()}>
        <div className="p-6">
          <h2 className="text-2xl font-bold text-white mb-4 text-green-400">Safety Tips</h2>
          <ul className="space-y-3">
            {safetyTips.map((tip, index) => (
              <li key={index} className="flex items-start gap-3 text-slate-300">
                <span className="flex-shrink-0 text-green-400 mt-1"><CheckIcon /></span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-slate-900/50 px-6 py-4 flex justify-end rounded-b-xl">
          <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700">Got It</button>
        </div>
      </div>
    </div>
  );
};

export default SafetyTipsModal;
