import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../api/axios';
import PrincipalDashboard from '../components/tabs/PrincipalDashboard';
import AllComplaintsList from '../components/tabs/AllComplaintsList';
import * as XLSX from 'xlsx'; //

export default function PrincipalHome() {
  const [activeTab, setActiveTab] = useState('Analytics');
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // 1. Month state for filtering (Defaults to current month)
  const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().substring(0, 7));

  useEffect(() => {
    const fetchGlobalData = async () => {
      try {
        setLoading(true);
        // Principal endpoint for campus-wide data
        const response = await api.get('/api/complaints/principal'); 
        setComplaints(response.data);
      } catch (error) {
        console.error("Principal Data Fetch Failed", error);
      } finally {
        setLoading(false);
      }
    };
    fetchGlobalData();
  }, []);

  // 2. Filtered Export Function
  const downloadFilteredExcel = () => {
    const filteredData = complaints.filter(c => 
      c.createdAt.startsWith(selectedMonth)
    );

    if (filteredData.length === 0) {
      alert(`No campus grievances found for ${selectedMonth}.`);
      return;
    }

    const reportData = filteredData.map(c => ({
      "ID": c.id,
      "Student": c.studentName, // Matches backend DTO
      "Roll No": c.studentRollNo, // Matches backend DTO
      "Department": c.department,
      "Issue": c.title,
      "Description": c.description,
      "Status": c.status,
      "Date": new Date(c.createdAt).toLocaleDateString()
    }));

    const worksheet = XLSX.utils.json_to_sheet(reportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Monthly_Campus_Report");
    XLSX.writeFile(workbook, `Campus_Wide_Report_${selectedMonth}.xlsx`);
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-900 mx-auto mb-4"></div>
        <p className="font-bold text-gray-600 tracking-tight">Loading Campus Oversight Data...</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="bg-white border-b shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-8 flex justify-between items-center h-24">
          <div>
            <h1 className="text-3xl font-black text-gray-800 tracking-tighter italic">PRINCIPAL PORTAL</h1>
            <p className="text-xs text-green-600 font-black uppercase tracking-widest">Campus-Wide Administration</p>
          </div>
          
          <div className="flex items-center gap-6">
            {/* 3. Month Filter UI integrated into header */}
            <div className="flex flex-col">
              <label className="text-[10px] font-black text-gray-400 uppercase ml-1">Academic Month</label>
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
              <TabButton label="Analytics" active={activeTab === 'Analytics'} onClick={() => setActiveTab('Analytics')} />
              <TabButton label="All Grievances" active={activeTab === 'All Grievances'} onClick={() => setActiveTab('All Grievances')} count={complaints.filter(c => c.status === 'PENDING').length} />
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto p-10">
        {activeTab === 'Analytics' && <PrincipalDashboard data={complaints} />}
        {activeTab === 'All Grievances' && <AllComplaintsList data={complaints} />}
      </main>
    </div>
  );
}

function TabButton({ label, active, onClick, count }) {
  return (
    <button onClick={onClick} className={`text-lg font-bold transition-all border-b-4 pb-2 relative ${active ? 'text-blue-600 border-blue-600' : 'text-gray-400 border-transparent hover:text-gray-600'}`}>
      {label}
      {count > 0 && (
        <span className="absolute -top-1 -right-4 bg-red-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center animate-pulse shadow-sm">
          {count}
        </span>
      )}
    </button>
  );
}