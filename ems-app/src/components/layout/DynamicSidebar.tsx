import { NavLink } from 'react-router-dom';
import { useAuth } from '../../features/auth/AuthContext';
import { 
  CircleGauge, 
  CheckSquare, 
  Users, 
  Wallet, 
  Target, 
  Handshake, 
  MapPin, 
  CalendarDays,
  Ticket
} from 'lucide-react';
import { cn } from '../../utils/cn';

export function DynamicSidebar() {
  const { user } = useAuth();

  if (!user) return null;

  const getLinks = () => {
    switch (user.role) {
      case 'faculty':
        return [
          { to: '/', icon: <CircleGauge size={16} />, label: 'Dashboard', code: 'F01' },
          { to: '/approvals', icon: <CheckSquare size={16} />, label: 'Approvals', code: 'F02' },
        ];
      case 'lead':
        return [
          { to: '/', icon: <CircleGauge size={16} />, label: 'Overview', code: 'L01' },
          { to: '/budget', icon: <Wallet size={16} />, label: 'Budgets', code: 'L02' },
          { to: '/teams', icon: <Users size={16} />, label: 'Teams', code: 'L03' },
        ];
      case 'marketing':
        return [{ to: '/oc/marketing', icon: <Target size={16} />, label: 'Leads', code: 'M01' }];
      case 'sponsorship':
        return [{ to: '/oc/sponsorship', icon: <Handshake size={16} />, label: 'Pipeline', code: 'S01' }];
      case 'hospitality':
        return [{ to: '/oc/hospitality', icon: <MapPin size={16} />, label: 'Venues', code: 'H01' }];
      case 'participant':
        return [
          { to: '/catalog', icon: <CalendarDays size={16} />, label: 'Event Catalog', code: 'P01' },
          { to: '/wallet', icon: <Ticket size={16} />, label: 'My Wallet', code: 'P02' },
        ];
      default:
        return [];
    }
  };

  const links = getLinks();

  return (
    <aside className="w-56 hidden md:flex flex-col"
           style={{ background: '#1a1a1a', borderRight: '1px solid #2a2a2a' }}>
      
      {/* Brand */}
      <div className="h-12 flex items-center px-5" style={{ borderBottom: '1px solid #2a2a2a' }}>
        <span className="mono text-xs font-bold" style={{ color: '#00ff88', letterSpacing: '0.1em' }}>
          EMS<span style={{ color: '#444' }}>//{user.role.toUpperCase()}</span>
        </span>
      </div>

      {/* Nav section header */}
      <div className="px-5 pt-5 pb-2">
        <span className="label-tag" style={{ color: '#444' }}>// NAVIGATION</span>
      </div>

      <nav className="flex-1 px-3 pb-4">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => cn(
              "flex items-center gap-3 px-3 py-2.5 mb-1 mono text-xs transition-all duration-150 group",
              isActive ? "" : ""
            )}
            style={({ isActive }) => isActive ? {
              background: '#00ff8812',
              borderLeft: '2px solid #00ff88',
              color: '#00ff88',
            } : {
              borderLeft: '2px solid transparent',
              color: '#666',
            }}
            onMouseEnter={e => {
              const el = e.currentTarget;
              if (!el.style.background.includes('00ff88')) el.style.color = '#ccc';
            }}
            onMouseLeave={e => {
              const el = e.currentTarget;
              if (!el.style.background.includes('00ff88')) el.style.color = '#666';
            }}
          >
            {link.icon}
            <span className="flex-1 uppercase tracking-widest" style={{ fontSize: '0.65rem' }}>{link.label}</span>
            <span style={{ color: '#333', fontSize: '0.6rem', fontFamily: 'monospace' }}>{link.code}</span>
          </NavLink>
        ))}
      </nav>

      {/* Bottom status */}
      <div className="px-5 py-3" style={{ borderTop: '1px solid #2a2a2a' }}>
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#00ff88', boxShadow: '0 0 6px #00ff88' }} />
          <span className="mono" style={{ fontSize: '0.6rem', color: '#444', letterSpacing: '0.1em' }}>SYS_ONLINE</span>
        </div>
      </div>
    </aside>
  );
}
