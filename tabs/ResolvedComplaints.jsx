import { Star } from 'lucide-react';

export default function ResolvedComplaints({ data }) {
  return (
    <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
      <table className="w-full text-left">
        <thead className="bg-gray-50 border-b">
          <tr>
            <th className="p-6 text-xs font-black text-gray-400 uppercase">Grievance</th>
            <th className="p-6 text-xs font-black text-gray-400 uppercase text-center">Student Satisfaction</th>
            <th className="p-6 text-xs font-black text-gray-400 uppercase text-right">Resolved Date</th>
          </tr>
        </thead>
        <tbody>
          {data.map((c) => (
            <tr key={c.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
              <td className="p-6">
                <p className="font-bold text-gray-800">{c.title}</p>
                <p className="text-xs text-gray-400">ID: #{c.id}</p>
              </td>
              
              {/* THIS SECTION RENDERS THE STARS FOR THE HOD */}
              <td className="p-6">
                <div className="flex justify-center gap-1">
                  {c.rating ? (
                    [1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={16}
                        fill={c.rating >= star ? "#EAB308" : "none"}
                        className={c.rating >= star ? "text-yellow-500" : "text-gray-200"}
                      />
                    ))
                  ) : (
                    <span className="text-xs text-gray-400 italic font-medium">Not yet rated</span>
                  )}
                </div>
              </td>

              <td className="p-6 text-right text-sm text-gray-500">
                {new Date(c.createdAt).toLocaleDateString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}