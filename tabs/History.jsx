import { useState, useEffect } from 'react';
import { Star } from 'lucide-react'; // Import for the icons
import api from '../../api/axios';

export default function History() {
  const [complaints, setComplaints] = useState([]);
  const [hoveredStar, setHoveredStar] = useState({ id: null, value: 0 });
  const studentId = localStorage.getItem('userId');

  const fetchHistory = async () => {
    try {
      const response = await api.get(`/api/complaints/student/${studentId}`);
      setComplaints(response.data);
    } catch (error) {
      console.error("Failed to load history", error);
    }
  };

  useEffect(() => {
    if (studentId) fetchHistory();
  }, [studentId]);

 const handleRate = async (complaintId, ratingValue) => {
  try {
    // 1. Send to Backend
    await api.put(`/api/complaints/${complaintId}/rate`, { rating: ratingValue });

    // 2. Update Local UI immediately
    setComplaints(prevComplaints => 
      prevComplaints.map(complaint => 
        complaint.id === complaintId 
          ? { ...complaint, rating: ratingValue } 
          : complaint
      )
    );

    console.log("Rating persisted locally and in DB");
  } catch (error) {
    console.error("Rating failed", error);
    alert("Could not save rating. Check console for details.");
  }
};

  return (
    <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 animate-fadeIn">
      <table className="w-full text-left border-collapse">
        <thead className="bg-gray-50 border-b">
          <tr>
            <th className="p-6 text-xs font-black text-gray-400 uppercase tracking-widest">Grievance Details</th>
            <th className="p-6 text-xs font-black text-gray-400 uppercase tracking-widest text-center">Status</th>
            <th className="p-6 text-xs font-black text-gray-400 uppercase tracking-widest text-center">Feedback</th>
            <th className="p-6 text-xs font-black text-gray-400 uppercase tracking-widest text-right">Admin Remarks</th>
          </tr>
        </thead>
        <tbody>
          {complaints.map((c) => (
            <tr key={c.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
              <td className="p-6">
                <p className="font-bold text-gray-800">{c.title}</p>
                <p className="text-xs text-gray-400 mt-1">Filed on: {new Date(c.createdAt).toLocaleDateString()}</p>
              </td>
              <td className="p-6 text-center">
                <span className={`px-4 py-1.5 rounded-full text-xs font-black tracking-tighter uppercase ${
                  c.status === 'RESOLVED' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                }`}>
                  {c.status}
                </span>
              </td>

              {/* NEW FEEDBACK COLUMN */}
              <td className="p-6 text-center">
                {c.status === 'RESOLVED' ? (
                  <div className="flex justify-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        disabled={!!c.rating} // Disable if already rated
                        onMouseEnter={() => !c.rating && setHoveredStar({ id: c.id, value: star })}
                        onMouseLeave={() => !c.rating && setHoveredStar({ id: null, value: 0 })}
                        onClick={() => handleRate(c.id, star)}
                        className={`${!c.rating ? 'cursor-pointer transform hover:scale-125 transition-transform' : 'cursor-default'}`}
                      >
                        <Star
                          size={18}
                          fill={(hoveredStar.id === c.id ? hoveredStar.value : c.rating) >= star ? "#EAB308" : "none"}
                          className={(hoveredStar.id === c.id ? hoveredStar.value : c.rating) >= star ? "text-yellow-500" : "text-gray-300"}
                        />
                      </button>
                    ))}
                  </div>
                ) : (
                  <span className="text-xs text-gray-300 italic">N/A</span>
                )}
              </td>

              <td className="p-6 text-right text-sm text-gray-500 italic">
                {c.adminRemarks || "Awaiting review..."}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}