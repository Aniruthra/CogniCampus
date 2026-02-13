import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post('/auth/login', { email, password });
      const { token, userId, role, name } = response.data;

      localStorage.setItem('token', token);
      localStorage.setItem('userId', userId); 
      localStorage.setItem('userRole', role);
      localStorage.setItem('userName', name);

      window.dispatchEvent(new Event('auth-change'));

      if (role === 'ROLE_STUDENT') {
        navigate('/student-home');
      } else if (role === 'ROLE_PRINCIPAL') {
        navigate('/principal-home');
      } else if (['ROLE_HOD', 'ROLE_WARDEN', 'ROLE_LIBRARIAN', 'ROLE_TUTOR'].includes(role)) {
        navigate('/admin-home');
      } else {
        alert("Account verified, but no specific portal assigned.");
      }
    } catch (error) {
      alert(error.response?.data || "Invalid email or password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-transparent p-6">
      {/* Solid Light Grey Card Container */}
      <div className="glass-card p-10 rounded-3xl w-full max-w-md animate-fadeIn">
        
        <div className="text-center mb-10">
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

        <form className="space-y-6" onSubmit={handleLogin}>
          
<div className="space-y-2">
  <label className="text-xs font-black text-[#2D2D2D] uppercase tracking-widest ml-1">
    Institutional Email
  </label>
  <input 
    type="email" 
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    placeholder="e.g. 23csa14@karpagamtech.ac.in" 
    /* Changed bg-white to bg-white/40 (40% transparent white) */
    className="w-full p-4 border-2 border-[#D1D5DB]/30 rounded-2xl bg-white/40 backdrop-blur-md text-[#2D2D2D] focus:ring-4 focus:ring-amber-100 focus:border-[#D97706] outline-none transition-all placeholder:text-[#525252]" 
    required
  />
</div>

<div className="space-y-2">
  <label className="text-xs font-black text-[#2D2D2D] uppercase tracking-widest ml-1">
    Password
  </label>
  <input 
    type="password" 
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    placeholder="••••••••" 
    /* Applied same bg-white/40 and border transparency */
    className="w-full p-4 border-2 border-[#D1D5DB]/30 rounded-2xl bg-white/40 backdrop-blur-md text-[#2D2D2D] focus:ring-4 focus:ring-amber-100 focus:border-[#D97706] outline-none transition-all placeholder:text-[#525252]" 
    required
  />
</div>

          {/* Action Button: Amber (#D97706) to Darker Amber (#B45309) */}
          <button 
            type="submit" 
            className="w-full bg-[#D97706] hover:bg-[#B45309] text-white py-4 rounded-2xl font-bold text-lg shadow-xl transition-all active:scale-95"
          >
            Sign In
          </button>
        </form>

        <div className="mt-10 text-center border-t border-gray-100 pt-6">
          <p className="text-[#525252] text-sm">
            New to CogniCampus? 
            <Link to="/signup" className="text-[#B45309] font-black hover:underline ml-1">
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}