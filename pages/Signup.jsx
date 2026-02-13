import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';

export default function Signup() {
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const role = formData.get('role'); 

    const userData = {
      name: formData.get('fullName'),
      email: formData.get('email'),
      password: formData.get('password'),
      rollNo: formData.get('rollNo'),
      department: formData.get('dept')
    };

    try {
      await api.post(`/api/users/register/${role}`, userData);
      alert("Account created successfully!");
      navigate('/login');
    } catch (error) {
      const errorMsg = error.response?.data?.message || "Registration Failed";
      alert(error.response?.status === 401 ? "Access Denied: Check Backend SecurityConfig" : errorMsg);
    }
  };

  return (
    /* UPDATED: Changed bg-gray-100 to bg-transparent to show index.css background image */
    <div className="min-h-screen flex items-center justify-center bg-transparent p-6">
    
      <div className="glass-card p-8 rounded-3xl shadow-2xl w-full max-w-md animate-fadeIn">
        <div className="text-center mb-5">
          {/* Harvard Red Logo Background (#991B1B) */}
          <div className="inline-block bg-[#991B1B] text-white w-14 h-14 flex items-center justify-center rounded-2xl font-black text-2xl mb-4 shadow-lg">
            CC
          </div>
          {/* Deep Charcoal Heading (#2D2D2D) */}
          <h2 className="text-3xl font-extrabold text-[#2D2D2D] tracking-tight italic">
            COGNICAMPUS
          </h2>
          {/* Medium Grey Sub-text (#525252) */}
          <p className="text-[#525252] mt-2 font-medium">Grievance Redressal Portal</p>
        </div>
        {/* UPDATED: Using #2D2D2D Deep Charcoal for the Heading */}
        <h2 className="text-2xl font-extrabold text-center text-[#2D2D2D] mb-6 uppercase tracking-tighter italic">
          Create Account
        </h2>
        
        <form className="space-y-4" onSubmit={handleRegister}>
          {/* UPDATED: Inputs changed to bg-white/40 with backdrop-blur for glass effect */}
          <input 
            name="fullName" type="text" placeholder="Full Name" 
            className="w-full p-3 border-2 border-[#D1D5DB]/30 rounded-xl bg-white/40 backdrop-blur-md text-[#2D2D2D] focus:ring-4 focus:ring-amber-100 focus:border-[#D97706] outline-none transition-all placeholder:text-[#525252]" 
            required 
          />
          
          <input 
            name="email" type="email" placeholder="Institutional Email" 
            className="w-full p-3 border-2 border-[#D1D5DB]/30 rounded-xl bg-white/40 backdrop-blur-md text-[#2D2D2D] focus:ring-4 focus:ring-amber-100 focus:border-[#D97706] outline-none transition-all placeholder:text-[#525252]" 
            required 
          />
          
          <input 
            name="rollNo" type="text" placeholder="ID / Roll Number" 
            className="w-full p-3 border-2 border-[#D1D5DB]/30 rounded-xl bg-white/40 backdrop-blur-md text-[#2D2D2D] focus:ring-4 focus:ring-amber-100 focus:border-[#D97706] outline-none transition-all placeholder:text-[#525252]" 
            required 
          />
          
          <div className="grid grid-cols-2 gap-4">
            <select 
              name="dept" 
              className="p-3 border-2 border-[#D1D5DB]/30 rounded-xl bg-white/40 backdrop-blur-md text-[#2D2D2D] outline-none focus:ring-2 focus:ring-amber-500 text-sm font-bold" 
              defaultValue="" required
            >
              <option value="" disabled>Department</option>
              <option value="CSE">CSE</option>
              <option value="IT">IT</option>
              <option value="ECE">ECE</option>
              <option value="MECH">MECH</option>
              <option value="AIDS">AIDS</option>
              <option value="HOSTEL">Hostel</option>
              <option value="LIBRARY">Library</option>
            </select>
            
            <select 
              name="role" 
              className="p-3 border-2 border-[#D1D5DB]/30 rounded-xl bg-white/40 backdrop-blur-md outline-none focus:ring-2 focus:ring-amber-500 text-sm font-bold text-[#D97706]" 
              defaultValue="" required
            >
                <option value="" disabled>Select Role</option>
                <option value="ROLE_STUDENT">Student</option>
                <option value="ROLE_HOD">HOD</option>
                <option value="ROLE_TUTOR">Tutor</option>
                <option value="ROLE_WARDEN">Warden</option>
                <option value="ROLE_LIBRARIAN">Librarian</option>
                <option value="ROLE_PRINCIPAL">Principal</option>
            </select>
          </div>
          
          <input 
            name="password" type="password" placeholder="Create Password" 
            className="w-full p-3 border-2 border-[#D1D5DB]/30 rounded-xl bg-white/40 backdrop-blur-md text-[#2D2D2D] focus:ring-4 focus:ring-amber-100 focus:border-[#D97706] outline-none transition-all placeholder:text-[#525252]" 
            required 
          />
          
          {/* UPDATED: Action Button set to #D97706 Amber with #B45309 hover */}
          <button 
            type="submit" 
            className="w-full bg-[#D97706] hover:bg-[#B45309] text-white py-3 rounded-xl font-bold text-lg shadow-xl transition-all active:scale-95"
          >
            Register Account
          </button>
        </form>
        
        {/* UPDATED: Link text set to Darker Amber #B45309 */}
        <p className="mt-4 text-center text-[#525252] text-sm">
          Already have an account? <Link to="/login" className="text-[#B45309] font-black hover:underline ml-1">Sign In</Link>
        </p>
      </div>
    </div>
  );
}