import { useState } from 'react';
import api from '../../api/axios';
import ResolutionModal from './ResolutionModal';

export default function PendingComplaints({ data }) {
  const [selectedComplaint, setSelectedComplaint] = useState(null);

  const handleFinalSubmit = async (remarks) => {
    if (!remarks.trim()) return alert("Remarks are required!");

    try {
      // Calls @PutMapping("/update/{id}") in ComplaintController
      await api.put(`/api/complaints/update/${selectedComplaint.id}`, null, {
        params: { 
          status: 'RESOLVED', 
          remarks: remarks 
        }
      });
      
      alert("Grievance marked as resolved.");
      window.location.reload(); // Refresh to update parent counts
    } catch (error) {
      alert(error.response?.data || "Resolution failed. Check server connection.");
    }
  };

  if (!data || data.length === 0) {
    return (
      <div className="p-20 text-center bg-white rounded-3xl border-2 border-dashed border-gray-100">
        <p className="text-gray-400 font-bold">All grievances in your department are currently cleared.</p>
      </div>
    );
  }

  return (
    <>
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 animate-fadeIn">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="p-6 text-xs font-black text-gray-400 uppercase tracking-widest">Grievance</th>
              <th className="p-6 text-xs font-black text-gray-400 uppercase tracking-widest text-center">Date</th>
              <th className="p-6 text-xs font-black text-gray-400 uppercase tracking-widest text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr key={item.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="p-6">
                  <p className="font-bold text-gray-800">{item.title}</p>
                  <p className="text-xs text-gray-500 mt-1 line-clamp-1">{item.description}</p>
                </td>
                <td className="p-6 text-center text-sm font-medium text-gray-400">
                  {new Date(item.createdAt).toLocaleDateString()}
                </td>
                <td className="p-6 text-right">
                  <button 
                    onClick={() => setSelectedComplaint(item)}
                    className="bg-blue-900 text-white px-6 py-2.5 rounded-xl text-xs font-black hover:bg-blue-800 transition-all"
                  >
                    Take Action
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ResolutionModal 
        isOpen={!!selectedComplaint}
        onClose={() => setSelectedComplaint(null)}
        onSubmit={handleFinalSubmit}
        complaintTitle={selectedComplaint?.title}
      />
    </>
  );
}