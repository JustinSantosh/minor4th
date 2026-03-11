import { useData } from '../../data/DataContext';
import { useAuth } from '../../features/auth/AuthContext';
import { GlassCard } from '../../components/ui/GlassCard';
import { QRCodeSVG } from 'qrcode.react';
import { Ticket, Calendar } from 'lucide-react';

export function ParticipantCatalog() {
  const { user } = useAuth();
  const { events, registrations, registerForEvent } = useData();

  if (!user) return null;

  const myRegistrations = registrations.filter(r => r.participantId === user.id);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header>
        <h2 className="text-3xl font-bold tracking-tight text-emerald-400">Event Catalog</h2>
        <p className="text-slate-400 mt-1">Browse and register for upcoming college sessions.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-lg font-semibold mb-4">Available Events</h3>
          <div className="grid gap-4 md:grid-cols-2">
            {events.length === 0 ? (
              <div className="md:col-span-2 text-center py-12 text-slate-500 border border-dashed border-slate-700 rounded-xl">
                No events have been published yet. Check back later!
              </div>
            ) : (
              events.map((evt) => {
                const isRegistered = myRegistrations.some(r => r.eventId === evt.id);
                return (
                  <GlassCard key={evt.id} className="relative overflow-hidden group hover:border-emerald-500/50 transition-colors flex flex-col h-full">
                    <div className="flex justify-between items-start mb-4">
                      <h4 className="font-semibold text-slate-100 pr-2">{evt.name}</h4>
                      {isRegistered && (
                        <span className="text-xs bg-emerald-500/20 text-emerald-400 px-2 py-1 flex-shrink-0 rounded-full border border-emerald-500/30">
                          Registered
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-emerald-500 font-semibold uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <Calendar size={14} /> {evt.date}
                    </p>
                    <p className="text-sm text-slate-400 mb-6 flex-1 line-clamp-3">{evt.description}</p>
                    <button 
                      onClick={() => registerForEvent(user.id, evt.id)}
                      className={`w-full py-2.5 rounded-lg text-sm font-medium transition-colors mt-auto ${
                        isRegistered 
                          ? 'bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed' 
                          : 'bg-violet-600 hover:bg-violet-500 text-white shadow-lg shadow-violet-500/20'
                      }`}
                      disabled={isRegistered}
                    >
                      {isRegistered ? 'Registration Confirmed' : 'Register Now'}
                    </button>
                  </GlassCard>
                );
              })
            )}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Ticket size={20} className="text-emerald-400"/> My Digital Ticket
          </h3>
          <GlassCard className="flex flex-col items-center text-center p-8 bg-gradient-to-br from-emerald-500/5 to-transparent h-[calc(100%-3rem)]">
            <div className="bg-white p-4 rounded-2xl mb-6 shadow-xl shadow-emerald-500/10 hover:scale-105 transition-transform">
              <QRCodeSVG 
                value={JSON.stringify({user_id: user.id, name: user.name, timestamp: Date.now()})} 
                size={160}
                level="H"
                includeMargin={false}
              />
            </div>
            <h4 className="font-bold text-xl text-slate-100 mb-1">{user.name}</h4>
            <StatusBadge role={user.role} />
            <p className="text-xs text-slate-500 px-4 mt-8 bg-slate-800/50 py-3 rounded-xl border border-slate-700">
              Present this dynamic QR code at the venue entrance. It automatically syncs with your registrations.
            </p>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}

const StatusBadge = ({ role }: { role: string }) => {
  if (role === 'participant') {
    return <span className="text-xs font-mono text-slate-400 border border-slate-700 px-3 py-1 rounded-full uppercase tracking-wider">Public Participant</span>;
  }
  return <span className="text-xs font-mono text-emerald-400 border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 rounded-full uppercase tracking-wider">{role} Access</span>;
};
