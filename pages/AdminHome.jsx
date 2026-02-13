import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../api/axios';
import AdminDashboard from '../components/tabs/AdminDashboard';
import PendingComplaints from '../components/tabs/PendingComplaints';
import ResolvedComplaints from '../components/tabs/ResolvedComplaints';
import * as XLSX from 'xlsx';

export default function AdminHome({ role }) {
  const [activeTab, setActiveTab] = useState('Overview');
  const [allComplaints, setAllComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().substring(0, 7));

  const adminId = localStorage.getItem('userId');
  const displayRole = role?.replace('ROLE_', '') || 'HOD';

  useEffect(() => {
    const fetchAdminData = async () => {
      if (!adminId) return;
      try {
        setLoading(true);
        const response = await api.get(`/api/complaints/admin/${adminId}`);
        setAllComplaints(response.data);
      } catch (error) {
        console.error("HOD Data Fetch Failed", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAdminData();
  }, [adminId]);

  const downloadFilteredExcel = () => {
    const filteredData = allComplaints.filter(c => 
      c.createdAt.startsWith(selectedMonth)
    );

    if (filteredData.length === 0) {
      alert(`No grievances found for ${selectedMonth}.`);
      return;
    }

    const reportData = filteredData.map(c => ({
      "ID": c.id,
      "Student": c.studentName || "N/A",
      "Issue": c.title,
      "Status": c.status,
      "Date": new Date(c.createdAt).toLocaleDateString(),
      "Student Rating": c.rating ? `${c.rating} Stars` : "Not Rated" // ADDED TO EXCEL
    }));

    const ws = XLSX.utils.json_to_sheet(reportData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Monthly_Report");
    XLSX.writeFile(wb, `${displayRole}_Report_${selectedMonth}.xlsx`);
  };

  const pending = allComplaints.filter(c => c.status === 'PENDING');
  const resolved = allComplaints.filter(c => c.status === 'RESOLVED');

  // Calculate Average Rating for Dashboard
  const ratedComplaints = resolved.filter(c => c.rating > 0);
  const avgRating = ratedComplaints.length > 0 
    ? (ratedComplaints.reduce((acc, curr) => acc + curr.rating, 0) / ratedComplaints.length).toFixed(1)
    : "N/A";

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-900 mx-auto mb-4"></div>
        <p className="font-bold text-gray-500">Synchronizing {displayRole} Dashboard...</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="bg-white border-b shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-8 flex justify-between items-center h-24">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-800 tracking-tight">
              {displayRole} Portal
            </h1>
            <p className="text-sm text-blue-600 font-bold uppercase tracking-widest">Management Panel</p>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex flex-col">
              <label className="text-[10px] font-black text-gray-400 uppercase ml-1">Filter Month</label>
              <input 
                type="month" 
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="p-1.5 border rounded-xl text-xs font-bold text-blue-900 outline-none focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <button 
              onClick={downloadFilteredExcel}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl font-bold text-sm shadow-lg transition-all active:scale-95 flex items-center gap-2"
            >
              Export Report
            </button>

            <div className="flex gap-10">
              <TabButton label="Overview" active={activeTab === 'Overview'} onClick={() => setActiveTab('Overview')} />
              <TabButton label="Pending" active={activeTab === 'Pending Complaints'} onClick={() => setActiveTab('Pending Complaints')} count={pending.length} />
              <TabButton label="History" active={activeTab === 'Resolved History'} onClick={() => setActiveTab('Resolved History')} />
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto p-10">
        {activeTab === 'Overview' && (
          <AdminDashboard stats={{ 
            total: allComplaints.length, 
            pending: pending.length, 
            resolved: resolved.length,
            avgRating: avgRating // PASSING AVG RATING TO DASHBOARD
          }} />
        )}
        {activeTab === 'Pending Complaints' && (
          <PendingComplaints data={pending} />
        )}
        {activeTab === 'Resolved History' && (
          <ResolvedComplaints data={resolved} /> // DATA NOW INCLUDES RATINGS
        )}
      </main>
    </div>
  );
}

function TabButton({ label, active, onClick, count }) {
  return (
    <button onClick={onClick} className={`text-lg font-bold transition-all border-b-4 pb-2 relative outline-none ${active ? 'text-blue-600 border-blue-600' : 'text-gray-400 border-transparent hover:text-gray-600'}`}>
      {label}
      {count > 0 && (
        <span className="absolute -top-1 -right-4 bg-red-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center animate-pulse shadow-sm">
          {count}
        </span>
      )}
    </button>
  );
}