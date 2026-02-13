import { useState } from 'react';
import api from '../../api/axios';

export default function FileComplaint() {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    department: 'CSE', // Default value
    description: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // 1. Get studentId stored during the login process
    const studentId = localStorage.getItem('userId'); 

    // 2. Prepare the DTO to match ComplaintSubmissionDto
    const complaintDto = {
      title: formData.title,
      description: formData.description,
      department: formData.department.toUpperCase() // Ensure matches Enum (CSE, IT, etc.)
    };

    try {
      // 3. Call @PostMapping("/submit/{studentId}")
      const response = await api.post(`/api/complaints/submit/${studentId}`, complaintDto);
      
      alert(`Success! ${response.data.title} has been filed.`);
      
      // 4. Reset form
      setFormData({ title: '', department: 'CSE', description: '' });
    } catch (error) {
      console.error("Submission failed", error);
      alert(error.response?.data?.message || "Failed to file complaint.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-10 rounded-3xl shadow-xl animate-fadeIn">
      <h2 className="text-2xl font-bold mb-6 text-center text-blue-900">Submit New Grievance</h2>
      <form className="space-y-6" onSubmit={handleSubmit}>
        <div>
          <label className="block text-sm font-bold mb-2">Grievance Title</label>
          <input 
            type="text" 
            required
            value={formData.title}
            onChange={(e) => setFormData({...formData, title: e.target.value})}
            placeholder="Subject" 
            className="w-full border p-4 rounded-2xl bg-gray-50 outline-none focus:ring-2 focus:ring-blue-500" 
          />
        </div>
        <div>
          <label className="block text-sm font-bold mb-2">Target Department</label>
          <select 
            className="w-full border p-4 rounded-2xl bg-gray-50 outline-none"
            value={formData.department}
            onChange={(e) => setFormData({...formData, department: e.target.value})}
          >
            {/* These MUST match your Department Enum in Java */}
            <option value="CSE">CSE</option>
            <option value="IT">IT</option>
            <option value="ECE">ECE</option>
            <option value="EEE">EEE</option>
            <option value="MECH">MECH</option>
            <option value="AIDS">AIDS</option>
            <option value="HOSTEL">Hostel (Warden)</option>
            <option value="LIBRARY">Library</option>
            <option value="CLASS">Class (Tutor)</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-bold mb-2">Description</label>
          <textarea 
            rows="5" 
            required
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
            placeholder="Detailed explanation..." 
            className="w-full border p-4 rounded-2xl bg-gray-50 outline-none focus:ring-2 focus:ring-blue-500" 
          />
        </div>
        <button 
          type="submit" 
          disabled={loading}
          className={`w-full ${loading ? 'bg-gray-400' : 'bg-blue-700 hover:bg-blue-800'} text-white py-4 rounded-2xl font-bold transition-all shadow-lg`}
        >
          {loading ? 'Submitting...' : 'Submit Complaint'}
        </button>
      </form>
    </div>
  );
}