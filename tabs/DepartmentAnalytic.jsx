export default function DepartmentAnalytic() {
  const deptData = [
    { name: "CSE", head: "HOD-CSE", issues: 12, speed: "2.4 Days" },
    { name: "Hostel", head: "Warden", issues: 28, speed: "5.1 Days" },
    { name: "IT", head: "HOD-IT", issues: 8, speed: "1.8 Days" },
    { name: "Library", head: "Librarian", issues: 3, speed: "1.2 Days" },
  ];

  return (
    <div className="animate-fadeIn">
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="p-6 text-xs font-black text-gray-400 uppercase tracking-widest">Department</th>
              <th className="p-6 text-xs font-black text-gray-400 uppercase tracking-widest text-center">Active Issues</th>
              <th className="p-6 text-xs font-black text-gray-400 uppercase tracking-widest">In-Charge</th>
              <th className="p-6 text-xs font-black text-gray-400 uppercase tracking-widest text-right">Avg. Resolution</th>
            </tr>
          </thead>
          <tbody>
            {deptData.map((d, i) => (
              <tr key={i} className="border-b border-gray-50 hover:bg-blue-50/30 transition-colors group">
                <td className="p-6 font-bold text-gray-800">{d.name}</td>
                <td className="p-6 text-center">
                  <span className="bg-red-50 text-red-600 px-4 py-1 rounded-full text-sm font-bold border border-red-100">
                    {d.issues}
                  </span>
                </td>
                <td className="p-6 text-gray-500 font-medium">{d.head}</td>
                <td className="p-6 text-right">
                  <span className="text-blue-900 font-black">{d.speed}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-8 p-6 bg-yellow-50 rounded-2xl border border-yellow-100 flex items-center gap-4 text-yellow-800">
        <div className="bg-yellow-400 text-white w-10 h-10 rounded-full flex items-center justify-center font-black">!</div>
        <p className="text-sm font-medium">
          <strong>Alert:</strong> Hostel Management resolution time is currently above the campus average of 3.0 days.
        </p>
      </div>
    </div>
  );
}