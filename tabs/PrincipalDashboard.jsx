import { BarChart3, PieChart, Users, ShieldAlert } from 'lucide-react';

export default function PrincipalDashboard({ data }) {
  // Logic to calculate department-wise breakdown
  const deptStats = data.reduce((acc, curr) => {
    acc[curr.department] = (acc[curr.department] || 0) + 1;
    return acc;
  }, {});

  const pending = data.filter(c => c.status === 'PENDING').length;
  const resolved = data.filter(c => c.status === 'RESOLVED').length;

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <SummaryCard label="Total Grievances" value={data.length} icon={<BarChart3 />} color="blue" />
        <SummaryCard label="Campus Pending" value={pending} icon={<ShieldAlert />} color="red" />
        <SummaryCard label="Resolution Rate" value={`${Math.round((resolved / data.length) * 100 || 0)}%`} icon={<PieChart />} color="green" />
        <SummaryCard label="Active Departments" value={Object.keys(deptStats).length} icon={<Users />} color="purple" />
      </div>

      {/* Department Breakdown Table */}
      <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
        <h3 className="text-xl font-bold text-gray-800 mb-6">Departmental Workload</h3>
        <div className="space-y-4">
          {Object.entries(deptStats).map(([dept, count]) => (
            <div key={dept} className="flex items-center gap-4">
              <span className="w-24 font-bold text-gray-500 text-sm">{dept}</span>
              <div className="flex-1 bg-gray-100 h-3 rounded-full overflow-hidden">
                <div 
                  className="bg-blue-600 h-full rounded-full transition-all duration-1000" 
                  style={{ width: `${(count / data.length) * 100}%` }}
                ></div>
              </div>
              <span className="font-black text-gray-800">{count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SummaryCard({ label, value, icon, color }) {
  const colors = {
    blue: "bg-blue-900 text-white",
    red: "bg-red-500 text-white",
    green: "bg-green-600 text-white",
    purple: "bg-purple-700 text-white"
  };
  return (
    <div className={`p-6 rounded-3xl shadow-lg transition-transform hover:scale-105 ${colors[color]}`}>
      <div className="flex justify-between items-center opacity-80 mb-2">
        <span className="text-[10px] font-black uppercase tracking-widest">{label}</span>
        {icon}
      </div>
      <p className="text-3xl font-black">{value}</p>
    </div>
  );
}