import React from 'react';

interface QuickActionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  actionName: string | null;
  statusMessage: string;
}

const CheckIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.06-1.06l-3.103 3.103-1.536-1.535a.75.75 0 0 0-1.06 1.06l2.065 2.065a.75.75 0 0 0 1.06 0l3.638-3.638Z" clipRule="evenodd" />
    </svg>
);


const QuickActionModal: React.FC<QuickActionModalProps> = ({ isOpen, onClose, onConfirm, actionName, statusMessage }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-slate-800 border border-slate-700 rounded-xl shadow-2xl w-full max-w-md" onClick={(e) => e.stopPropagation()}>
        <div className="p-6 text-center">
            {statusMessage ? (
                <div className="flex flex-col items-center justify-center min-h-[150px]">
                    <CheckIcon className="w-16 h-16 text-green-400 mb-4" />
                    <h2 className="text-xl font-bold text-white">Success</h2>
                    <p className="text-slate-300 mt-1">{statusMessage}</p>
                </div>
            ) : (
                <>
                    <h2 className="text-2xl font-bold text-white mb-2">Confirm Action</h2>
                    <p className="text-slate-300 mb-6">Are you sure you want to proceed with the action: <span className="font-semibold text-cyan-400">{actionName}</span>?</p>
                    <div className="flex justify-center gap-4">
                        <button onClick={onClose} className="px-6 py-2 text-sm font-medium text-slate-300 bg-slate-700 rounded-md hover:bg-slate-600">
                        Cancel
                        </button>
                        <button onClick={onConfirm} className="px-6 py-2 text-sm font-medium text-white bg-cyan-600 rounded-md hover:bg-cyan-700">
                        Confirm
                        </button>
                    </div>
                </>
            )}
        </div>
      </div>
    </div>
  );
};

export default QuickActionModal;
