import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../features/auth/AuthContext';
import { Role } from '../../types';
import { LogOut, Terminal } from 'lucide-react';

export function TopNav() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/auth');
  };

  if (!user) return null;

  const roleColors: Record<Role, string> = {
    faculty: '#ff3366',
    lead: '#00ff88',
    marketing: '#00d4ff',
    sponsorship: '#ffb800',
    hospitality: '#c084fc',
    participant: '#8a8a8a',
  };

  const accent = roleColors[user.role] || '#00ff88';

  return (
    <header className="h-12 flex items-center justify-between px-6 sticky top-0 z-50"
            style={{ background: '#1a1a1a', borderBottom: `1px solid ${accent}` }}>
      
      <div className="flex items-center gap-3">
        <Terminal size={14} style={{ color: accent }} />
        <span className="mono text-xs font-bold hidden md:inline" style={{ color: accent }}>EMS_PLATFORM</span>
        <span className="mono text-xs" style={{ color: '#444' }}>›</span>
        <span className="mono text-xs uppercase" style={{ color: '#666' }}>{user.role}</span>
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden sm:flex items-center gap-3">
          <span className="w-2 h-2 rounded-full" style={{ background: accent }} />
          <span className="mono text-xs" style={{ color: '#aaa' }}>{user.name}</span>
          <span className="mono text-xs px-2 py-0.5" style={{ border: `1px solid ${accent}40`, color: accent }}>
            {user.role.toUpperCase()}
          </span>
        </div>
        
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 mono text-xs uppercase"
          style={{ color: '#666', cursor: 'pointer', transition: 'color 0.1s', letterSpacing: '0.1em' }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#ff3366'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = '#666'; }}
          title="Sign Out"
        >
          <LogOut size={14} />
          <span className="hidden sm:inline">LOGOUT</span>
        </button>
      </div>
    </header>
  );
}
