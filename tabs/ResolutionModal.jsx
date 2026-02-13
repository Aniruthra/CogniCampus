import { useState } from 'react';
import { X, CheckCircle, AlertCircle } from 'lucide-react';

export default function ResolutionModal({ isOpen, onClose, onSubmit, complaintTitle }) {
  const [remarks, setRemarks] = useState('');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-fadeIn">
        <div className="p-6 bg-gray-50 border-b flex justify-between items-center">
          <h3 className="font-black text-blue-900 uppercase tracking-widest text-xs flex items-center gap-2">
            <CheckCircle size={16} /> Resolve Grievance
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="p-8">
          <div className="mb-6">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Target Issue</p>
            <p className="font-bold text-gray-800 leading-tight">{complaintTitle}</p>
          </div>

          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 block">Resolution Remarks</label>
          <textarea 
            required
            className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all h-32 resize-none text-sm"
            placeholder="Explain how this issue was resolved..."
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
          />

          <div className="mt-6 flex gap-3">
            <button 
              onClick={onClose}
              className="flex-1 py-4 rounded-2xl font-bold text-gray-500 hover:bg-gray-100 transition-colors"
            >
              Cancel
            </button>
            <button 
              onClick={() => onSubmit(remarks)}
              className="flex-1 bg-blue-900 text-white py-4 rounded-2xl font-bold hover:bg-blue-800 shadow-lg shadow-blue-900/20 transition-all active:scale-95"
            >
              Confirm
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}