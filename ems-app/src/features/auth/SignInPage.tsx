import { useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { Role } from '../../types';
import { motion } from 'framer-motion';
import { ShieldCheck, UserCheck, CalendarDays, Terminal } from 'lucide-react';

const ROLES: { role: Role; label: string; sublabel: string; icon: React.ReactNode; accentColor: string }[] = [
  { role: 'faculty', label: 'Faculty', sublabel: '// SUPER ADMIN', icon: <ShieldCheck size={24} />, accentColor: '#ff3366' },
  { role: 'lead', label: 'Student Lead', sublabel: '// COORDINATOR', icon: <UserCheck size={24} />, accentColor: '#00ff88' },
];

const OC_ROLES: { role: Role; label: string; color: string }[] = [
  { role: 'marketing', label: 'MKT_01', color: '#00d4ff' },
  { role: 'sponsorship', label: 'SPO_02', color: '#ffb800' },
  { role: 'hospitality', label: 'HSP_03', color: '#c084fc' },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.07 } }
};

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }
};

export function SignInPage() {
  const { switchRole } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (role: Role) => {
    switchRole(role);
    navigate('/');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden scanbar">

      {/* Top bar status strip */}
      <div className="fixed top-0 left-0 right-0 h-8 flex items-center justify-between px-6 text-xs font-mono z-50"
           style={{ background: '#1a1a1a', color: '#00ff88', borderBottom: '1px solid #00ff88' }}>
        <span>SYS://EMS_PLATFORM v2.4.1</span>
        <span className="flex items-center gap-3">
          <span style={{ color: '#8a8a8a' }}>STATUS:</span>
          <span className="cursor">ONLINE</span>
          <span style={{ color: '#8a8a8a' }}>|</span>
          <span>AUTH_REQUIRED</span>
        </span>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="w-full max-w-2xl z-10 mt-8"
      >
        {/* Logo / Title */}
        <motion.div variants={item} className="mb-10 text-center">
          <div className="inline-flex items-center gap-3 mb-4 px-4 py-2"
               style={{ border: '1px solid #1a1a1a', background: '#f0efe8' }}>
            <Terminal size={18} style={{ color: '#00ff88' }} />
            <span className="mono text-sm" style={{ color: '#8a8a8a' }}>EMS_PLATFORM › AUTH</span>
          </div>
          <h1 className="text-6xl font-black mono mb-1"
              data-text="EVENT MGR"
              style={{ lineHeight: 1.1 }}>
            EVENT<br/>MGR
          </h1>
          <div className="flex items-center justify-center gap-3 mt-3">
            <div style={{ height: '1px', width: '60px', background: '#00ff88' }} />
            <span className="label-tag">Select Access Level</span>
            <div style={{ height: '1px', width: '60px', background: '#00ff88' }} />
          </div>
        </motion.div>

        {/* Primary roles */}
        <motion.div variants={item} className="grid grid-cols-2 gap-4 mb-4">
          {ROLES.map(({ role, label, sublabel, icon, accentColor }) => (
            <motion.button
              key={role}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleLogin(role)}
              className="relative p-6 text-left group"
              style={{ background: '#f8f7f2', border: '1px solid #1a1a1a', cursor: 'pointer' }}
            >
              {/* offset shadow */}
              <div className="absolute inset-0 pointer-events-none"
                   style={{ outline: `1px solid ${accentColor}`, outlineOffset: '4px', opacity: 0, transition: 'opacity 0.2s' }}
                   ref={el => {
                     if (el) {
                       const btn = el.parentElement!;
                       btn.onmouseenter = () => (el.style.opacity = '1');
                       btn.onmouseleave = () => (el.style.opacity = '0');
                     }
                   }}
              />
              <div className="flex justify-between items-start mb-6">
                <div style={{ color: accentColor, padding: '8px', border: `1px solid ${accentColor}20`, background: `${accentColor}10` }}>
                  {icon}
                </div>
                <span className="label-tag text-right">{sublabel}</span>
              </div>
              <div className="mono text-xl font-bold">{label.toUpperCase()}</div>
              <div className="flex items-center gap-2 mt-3"
                   style={{ color: accentColor, fontSize: '0.7rem', fontFamily: 'monospace', letterSpacing: '0.1em' }}>
                <span>ENTER</span>
                <span className="flex-1 h-px" style={{ background: `${accentColor}60` }} />
                <span>→</span>
              </div>
            </motion.button>
          ))}
        </motion.div>

        {/* OC strip */}
        <motion.div variants={item} className="mb-4">
          <div className="flex items-center gap-3 mb-3">
            <span className="label-tag">// ORGANIZING COMMITTEE</span>
            <div className="flex-1" style={{ height: '1px', background: '#d4d3cc' }} />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {OC_ROLES.map(({ role, label, color }) => (
              <motion.button
                key={role}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleLogin(role)}
                className="p-4 flex flex-col items-center gap-2 group"
                style={{ border: `1px solid #d4d3cc`, background: '#f0efe8', cursor: 'pointer', transition: 'border-color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = color)}
                onMouseLeave={e => (e.currentTarget.style.borderColor = '#d4d3cc')}
              >
                <span className="w-2 h-2 rounded-full" style={{ background: color }} />
                <span className="mono font-bold text-sm" style={{ color: '#1a1a1a' }}>{label}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Participant */}
        <motion.div variants={item}>
          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleLogin('participant')}
            className="w-full flex items-center justify-between px-6 py-4"
            style={{ border: '1px solid #d4d3cc', background: '#f0efe8', cursor: 'pointer', transition: 'border-color 0.2s' }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = '#1a1a1a')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = '#d4d3cc')}
          >
            <CalendarDays size={18} style={{ color: '#8a8a8a' }} />
            <span className="mono text-sm font-medium" style={{ color: '#8a8a8a' }}>GUEST_ACCESS // PUBLIC PARTICIPANT</span>
            <span style={{ color: '#8a8a8a', fontFamily: 'monospace' }}>→</span>
          </motion.button>
        </motion.div>

        {/* Footer */}
        <motion.div variants={item} className="mt-6 flex justify-between label-tag">
          <span>SYS_BUILD: 2024.03.10</span>
          <span>NODE: CAMPUS_ALPHA</span>
        </motion.div>

      </motion.div>
    </div>
  );
}
