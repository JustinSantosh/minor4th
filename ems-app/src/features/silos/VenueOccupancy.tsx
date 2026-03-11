import { useState } from 'react';
import { initialMockData } from '../../data/mockData';
import { GlassCard } from '../../components/ui/GlassCard';
import { BentoGrid, BentoItem } from '../../components/ui/BentoGrid';
import { TaskBoard } from '../../components/ui/TaskBoard';
import { Calendar, ScanLine, Clock } from 'lucide-react';

export function VenueOccupancy() {
  const [bookings] = useState(initialMockData.venue_bookings);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header>
        <h2 className="text-3xl font-bold tracking-tight text-indigo-400">Venue & Logistics</h2>
        <p className="text-slate-400 mt-1">Manage physical spaces, complete assigned tasks, and scan participant tickets.</p>
      </header>

      <BentoGrid>
        <BentoItem>
          <TaskBoard team="hospitality" />
        </BentoItem>

        <BentoItem className="md:col-span-2">
          <GlassCard className="h-full">
            <div className="flex items-center gap-2 mb-6 text-indigo-400">
              <Calendar size={20} />
              <h3 className="font-semibold text-lg text-slate-100">Today's Schedule</h3>
            </div>
            <div className="relative border-l-2 border-slate-800 ml-3 space-y-8 pb-4">
              {bookings.map((booking) => (
                <div key={booking.id} className="relative pl-6">
                  <div className="absolute w-3 h-3 bg-indigo-500 rounded-full -left-[7.5px] top-1.5 ring-4 ring-slate-900" />
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-semibold text-slate-200">{booking.event}</h4>
                      <p className="text-sm text-slate-400 flex items-center gap-1.5 mt-1">
                        <Clock size={14} /> {booking.time}
                      </p>
                    </div>
                    <span className="text-xs bg-slate-800 text-slate-300 px-2.5 py-1 rounded border border-slate-700">
                      {booking.room}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </BentoItem>

        <BentoItem className="md:col-span-3">
          <GlassCard className="flex flex-col items-center justify-center p-8 bg-gradient-to-br from-indigo-500/5 to-transparent relative overflow-hidden">
            <div className="relative w-48 h-48 border-2 border-indigo-500/30 rounded-2xl flex items-center justify-center mb-6 overflow-hidden bg-slate-900/50 backdrop-blur-sm">
              <div className="absolute inset-0 bg-indigo-500/10 animate-pulse" />
              <div className="w-full h-1 bg-indigo-500/50 absolute top-0 animate-[scan_2s_ease-in-out_infinite]" />
              <ScanLine size={48} className="text-indigo-400/50" />
              <style>{`
                @keyframes scan {
                  0%, 100% { top: 0; }
                  50% { top: 100%; }
                }
              `}</style>
            </div>
            <h3 className="font-semibold text-xl mb-2 text-slate-100">Ready to Scan</h3>
            <p className="text-slate-400 text-center text-sm mb-6 max-w-xs">
              Point camera at participant's QR code to verify registration and entry.
            </p>
            <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 rounded-xl font-medium transition-colors shadow-lg shadow-indigo-500/20">
              Activate Camera
            </button>
          </GlassCard>
        </BentoItem>
      </BentoGrid>
    </div>
  );
}
