import { Search, Eye, X } from 'lucide-react';
import { useState } from 'react';

export default function AllComplaintsList({ data }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedComplaint, setSelectedComplaint] = useState(null);

  // UPDATED: Search now checks 'studentName' instead of 'name'
  const filteredData = data.filter(c => 
    c.studentName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.department?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.id?.toString().includes(searchTerm)
  );

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden animate-fadeIn">
      {/* Search Header */}
      <div className="p-6 border-b border-gray-50 bg-gray-50/50 flex justify-between items-center">
        <h3 className="text-xl font-bold text-gray-800">Campus Records</h3>
        <div className="relative w-72">
          <Search className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
          <input 
            type="text"
            placeholder="Search name or ID..."
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-gray-400 text-[10px] font-black uppercase tracking-widest">
            <tr>
              <th className="px-6 py-4">ID</th>
              <th className="px-6 py-4">Student</th>
              <th className="px-6 py-4">Roll No</th> {/* Added Roll No for Principal */}
              <th className="px-6 py-4">Department</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filteredData.map((item) => (
              <tr key={item.id} className="hover:bg-blue-50/30">
                <td className="px-6 py-4 font-black text-blue-900 text-sm">#{item.id}</td>
                {/* UPDATED: Changed item.name to item.studentName */}
                <td className="px-6 py-4 font-bold text-gray-800 text-sm">{item.studentName}</td>
                <td className="px-6 py-4 font-medium text-gray-500 text-xs">{item.studentRollNo}</td>
                <td className="px-6 py-4 font-bold text-gray-500 text-xs">{item.department}</td>
                <td className="px-6 py-4">
                  <span className={`text-[10px] font-black px-3 py-1 rounded-full ${
                    item.status === 'RESOLVED' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {item.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                   <button 
                     onClick={() => setSelectedComplaint(item)}
                     className="bg-blue-50 p-2 rounded-lg text-blue-600 hover:bg-blue-600 hover:text-white transition-all"
                   >
                     <Eye className="w-5 h-5" />
                   </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* DETAIL MODAL */}
      {selectedComplaint && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden animate-slideUp">
            <div className="p-6 border-b flex justify-between items-center bg-blue-900 text-white">
              <h3 className="font-black italic tracking-tighter">GRIEVANCE DETAILS</h3>
              <button onClick={() => setSelectedComplaint(null)}><X className="w-6 h-6" /></button>
            </div>
            
            <div className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[10px] font-black text-gray-400 uppercase">Student Name</p>
                  <p className="font-bold text-gray-800">{selectedComplaint.studentName}</p>
                </div>
                <div>
                  <p className="text-[10px] font-black text-gray-400 uppercase">Roll Number</p>
                  <p className="font-bold text-gray-800">{selectedComplaint.studentRollNo}</p>
                </div>
              </div>

              <div>
                <p className="text-[10px] font-black text-gray-400 uppercase mb-2">Issue: {selectedComplaint.title}</p>
                <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 text-gray-600 text-sm">
                  {selectedComplaint.description}
                </div>
              </div>
              
              <div className="flex justify-between items-center pt-4">
                <span className="text-xs text-gray-400 font-bold">Filed: {new Date(selectedComplaint.createdAt).toLocaleDateString()}</span>
                <span className={`px-4 py-1 rounded-full text-xs font-black ${selectedComplaint.status === 'RESOLVED' ? 'bg-green-600 text-white' : 'bg-red-500 text-white'}`}>
                  {selectedComplaint.status}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}