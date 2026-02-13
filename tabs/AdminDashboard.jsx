import React from 'react';
import { BarChart3, Clock, CheckCircle2, AlertCircle } from 'lucide-react';

export default function AdminDashboard({ stats }) {
  // Pull data from localStorage within the component logic
  const userName = localStorage.getItem('userName') || 'Administrator';
  
  return (
    <div className="space-y-8 animate-fadeIn">
      {/* 1. Statistics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          label="Total Grievances" 
          value={stats.total} 
          icon={<BarChart3 size={24} />} 
          color="blue" 
        />
        <StatCard 
          label="Pending Action" 
          value={stats.pending} 
          icon={<Clock size={24} />} 
          color="orange" 
        />
        <StatCard 
          label="Successfully Resolved" 
          value={stats.resolved} 
          icon={<CheckCircle2 size={24} />} 
          color="green" 
        />
      </div>

      {/* 2. Operational Summary Section */}
      <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex items-start gap-6">
        <div className="bg-blue-50 p-4 rounded-2xl text-blue-600">
          <AlertCircle size={32} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-gray-800">Operational Summary</h3>
          <p className="text-gray-500 mt-1 leading-relaxed">
            You are currently managing grievances for <b>{userName}'s</b> assigned department. 
            There are <span className="font-black text-gray-800">{stats.pending}</span> items requiring your immediate attention.
          </p>
        </div>
      </div>
    </div>
  );
}

// Internal Helper for Stats Cards
function StatCard({ label, value, icon, color }) {
  const themes = {
    blue: "bg-blue-50 text-blue-900 border-blue-100",
    orange: "bg-orange-50 text-orange-900 border-orange-100",
    green: "bg-green-50 text-green-900 border-green-100"
  };

  return (
    <div className={`p-8 rounded-3xl border-2 ${themes[color]} shadow-sm transition-transform hover:scale-[1.02]`}>
      <div className="flex justify-between items-start mb-4">
        <p className="text-[11px] font-black uppercase tracking-widest opacity-60">{label}</p>
        <div className="opacity-40">{icon}</div>
      </div>
      <p className="text-5xl font-black">{value}</p>
    </div>
  );
}