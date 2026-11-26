import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  GraduationCap, UserPlus, Loader, AlertCircle, 
  Mail, Lock, User, Eye, EyeOff, Shield 
} from 'lucide-react';
import { motion } from 'framer-motion';
import api from '../services/api';
import Scene3D from '../components/Scene3D';

const Register = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState('student');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await api.post('/auth/register', { name, email, password, role });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user || { name }));
      navigate('/');
    } catch (err) {
      const serverMsg = err.response?.data?.msg || err.response?.data?.message || err.message;
      setError(serverMsg || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center p-4 bg-[#000000] text-slate-100 overflow-hidden">
      {/* 3D Background Galaxy */}
      <Scene3D showIntro={false} />

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      {/* Register Portal Card */}
      <motion.div 
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-md p-8 md:p-10 bg-[#0A0A0A]/95 border border-white/10 rounded-2xl shadow-[0_0_80px_rgba(0,0,0,0.95)] backdrop-blur-2xl"
      >
        {/* Brand Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white/10 border border-white/15 text-white mb-3 shadow-[0_0_20px_rgba(255,255,255,0.15)]">
            <GraduationCap size={24} className="text-white" />
          </div>
          <h1 className="text-2xl font-black tracking-tight text-white uppercase">STUDY HUB</h1>
          <p className="text-xs font-mono tracking-widest text-slate-400 mt-1 uppercase pb-1 leading-normal">
            ACCOUNT REGISTRATION
          </p>
        </div>

        {/* Error Notification */}
        {error && (
          <div className="mb-6 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs flex items-center gap-2.5 animate-slide-up">
            <AlertCircle size={16} className="shrink-0 text-rose-400" />
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleRegister} className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-mono tracking-wider text-slate-400 uppercase mb-2">Full Name</label>
            <div className="relative flex items-center">
              <User size={18} className="text-slate-400 absolute left-3.5 pointer-events-none z-10 shrink-0" />
              <input 
                type="text" 
                placeholder="Alex Walker" 
                required
                autoComplete="name"
                value={name}
                onChange={e => setName(e.target.value)}
                className="stealth-input has-left-icon text-sm text-white w-full"
                style={{ paddingLeft: '2.85rem' }}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono tracking-wider text-slate-400 uppercase mb-2">Email Address</label>
            <div className="relative flex items-center">
              <Mail size={18} className="text-slate-400 absolute left-3.5 pointer-events-none z-10 shrink-0" />
              <input 
                type="email" 
                placeholder="alex@studyhub.internal" 
                required
                autoComplete="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="stealth-input has-left-icon text-sm text-white w-full"
                style={{ paddingLeft: '2.85rem' }}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono tracking-wider text-slate-400 uppercase mb-2">Password</label>
            <div className="relative flex items-center">
              <Lock size={18} className="text-slate-400 absolute left-3.5 pointer-events-none z-10 shrink-0" />
              <input 
                type={showPassword ? "text" : "password"} 
                placeholder="••••••••••••" 
                required
                autoComplete="new-password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="stealth-input has-both-icons text-sm text-white w-full"
                style={{ paddingLeft: '2.85rem', paddingRight: '2.85rem' }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 text-slate-400 hover:text-white p-1 transition-colors cursor-pointer z-10"
                title={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono tracking-wider text-slate-400 uppercase mb-2">Account Role</label>
            <select 
              value={role}
              onChange={e => setRole(e.target.value)}
              className="stealth-input px-4 py-3 w-full text-sm text-white bg-[#0A0A0E] cursor-pointer"
            >
              <option value="student" className="bg-black text-white">Student</option>
              <option value="teacher" className="bg-black text-white">Teacher / Instructor</option>
            </select>
          </div>

          <div className="flex items-start gap-2.5 pt-1">
            <input 
              type="checkbox" 
              id="legal-consent" 
              required
              defaultChecked
              className="mt-1 h-3.5 w-3.5 rounded border-white/20 bg-white/5 text-cyan-500 focus:ring-0 cursor-pointer"
            />
            <label htmlFor="legal-consent" className="text-[11px] text-slate-400 leading-tight cursor-pointer">
              I agree to the{' '}
              <Link to="/legal" target="_blank" className="text-white hover:underline font-medium">
                Terms of Service
              </Link>{' '}
              and{' '}
              <Link to="/legal" target="_blank" className="text-white hover:underline font-medium">
                Privacy Policy
              </Link>
              .
            </label>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full mt-2 py-3.5 bg-white text-black font-bold text-xs uppercase tracking-[0.2em] rounded-xl hover:bg-slate-100 active:scale-[0.98] transition-all duration-200 flex justify-center items-center gap-2 disabled:opacity-80 cursor-pointer shadow-[0_0_25px_rgba(255,255,255,0.25)]"
          >
            {loading ? <Loader className="animate-spin text-black" size={18} /> : <><UserPlus size={16} /> Create Account</>}
          </button>
        </form>

        <p className="text-center mt-6 text-xs text-slate-400 font-sans">
          Already have an account?{' '}
          <Link to="/login" className="text-white font-medium hover:underline underline-offset-4 transition-colors">
            Sign In
          </Link>
        </p>

        <div className="mt-6 pt-4 border-t border-white/5 text-center">
          <Link 
            to="/legal" 
            className="text-[11px] font-mono text-slate-500 hover:text-slate-300 transition-colors inline-flex items-center gap-1.5"
          >
            <Shield size={12} className="text-cyan-400" /> Terms & Privacy Policy
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;
