import { useState, useEffect } from 'react';
import api from '../../api/axios';

export default function Dashboard() {
  const [stats, setStats] = useState({ total: 0, resolved: 0, pending: 0 });
  const studentId = localStorage.getItem('userId'); // Stored during login

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Fetching history to calculate counts locally or use a custom endpoint
        const response = await api.get(`/api/complaints/student/${studentId}`);
        const data = response.data;
        
        setStats({
          total: data.length,
          resolved: data.filter(c => c.status === 'RESOLVED').length,
          pending: data.filter(c => c.status === 'PENDING').length
        });
      } catch (error) {
        console.error("Error fetching stats:", error);
      }
    };
    if (studentId) fetchStats();
  }, [studentId]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
      <StatCard title="Total Raised" count={stats.total} color="blue" />
      <StatCard title="Resolved" count={stats.resolved} color="green" />
      <StatCard title="Pending" count={stats.pending} color="amber" />
    </div>
  );
}

function StatCard({ title, count, color }) {
  const colors = {
    blue: "bg-blue-50 text-blue-700 border-blue-100",
    green: "bg-green-50 text-green-700 border-green-100",
    amber: "bg-amber-50 text-amber-700 border-amber-100"
  };
  return (
    <div className={`p-8 rounded-3xl border-2 ${colors[color]} shadow-sm`}>
      <h3 className="text-sm font-black uppercase tracking-widest opacity-70 mb-2">{title}</h3>
      <p className="text-5xl font-black">{count}</p>
    </div>
  );
}