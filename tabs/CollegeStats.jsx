export default function CollegeStats() {
  const globalStats = [
    { label: "Campus Total", value: "142", color: "text-blue-900", border: "border-blue-100" },
    { label: "Total Resolved", value: "118", color: "text-green-600", border: "border-green-100" },
    { label: "Pending Tasks", value: "24", color: "text-yellow-600", border: "border-yellow-100" }
  ];

  return (
    <div className="animate-fadeIn space-y-10">
      {/* Top Level Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {globalStats.map((stat, i) => (
          <div key={i} className={`bg-white p-10 rounded-3xl shadow-sm border ${stat.border} flex flex-col items-center transition-transform hover:scale-105`}>
            <span className="text-gray-400 font-bold uppercase tracking-widest text-[10px] mb-2">{stat.label}</span>
            <h2 className={`text-6xl font-black ${stat.color}`}>{stat.value}</h2>
          </div>
        ))}
      </div>

      {/* Resolution Progress by Category */}
      <div className="bg-white p-10 rounded-3xl shadow-xl border border-gray-50">
        <h3 className="text-xl font-bold mb-8 text-gray-800 flex items-center gap-2">
          <span className="w-2 h-8 bg-blue-900 rounded-full inline-block"></span>
          Resolution Efficiency by Department
        </h3>
        <div className="space-y-6">
          <PerformanceBar dept="CSE Department" resolved={45} total={50} />
          <PerformanceBar dept="Hostel Management" resolved={20} total={35} />
          <PerformanceBar dept="Library Services" resolved={15} total={15} />
          <PerformanceBar dept="IT Department" resolved={38} total={42} />
        </div>
      </div>
    </div>
  );
}

function PerformanceBar({ dept, resolved, total }) {
  const percentage = Math.round((resolved / total) * 100);
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-end text-sm">
        <span className="font-bold text-gray-700">{dept}</span>
        <span className="text-blue-600 font-black">{percentage}% <span className="text-gray-400 font-medium text-xs">({resolved}/{total})</span></span>
      </div>
      <div className="w-full bg-gray-100 h-4 rounded-full overflow-hidden shadow-inner">
        <div 
          className="bg-blue-600 h-full rounded-full transition-all duration-1000 ease-out shadow-lg" 
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
}