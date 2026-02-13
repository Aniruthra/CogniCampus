import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Dashboard from '../components/tabs/Dashboard';
import History from '../components/tabs/History';
import FileComplaint from '../components/tabs/FileComplaint';
import api from '../api/axios';

export default function StudentHome() {
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [complaints, setComplaints] = useState([]);
  const studentId = localStorage.getItem('userId');

  // Fetch complaints here to pass down to children for synchronization
  const fetchComplaints = async () => {
    try {
      const res = await api.get(`/api/complaints/student/${studentId}`);
      setComplaints(res.data);
    } catch (err) {
      console.error("Error fetching history", err);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  // Calculate if any RESOLVED complaints need a rating (rating === null)
  const unratedCount = complaints.filter(c => c.status === 'RESOLVED' && !c.rating).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="bg-white border-b shadow-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-8 flex justify-between items-center h-24">
          <h1 className="text-3xl font-extrabold text-gray-800 tracking-tight">Student Portal</h1>
          
          <div className="flex gap-10">
            {['Dashboard', 'History', 'File Complaint'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`text-lg font-bold transition-all border-b-4 pb-2 relative ${
                  activeTab === tab ? 'text-blue-600 border-blue-600' : 'text-gray-400 border-transparent hover:text-gray-600'
                }`}
              >
                {tab}
                {/* Notification Badge for Unrated Resolved Complaints */}
                {tab === 'History' && unratedCount > 0 && (
                  <span className="absolute -top-1 -right-4 bg-yellow-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center animate-bounce shadow-sm">
                    {unratedCount}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      <main className="max-w-6xl mx-auto p-10">
        {activeTab === 'Dashboard' && <Dashboard data={complaints} />}
        {activeTab === 'History' && (
          <History 
            data={complaints} 
            refreshData={fetchComplaints} // Pass refresh function to handle rating updates
          />
        )}
        {activeTab === 'File Complaint' && <FileComplaint onSubmitted={fetchComplaints} />}
      </main>
    </div>
  );
}