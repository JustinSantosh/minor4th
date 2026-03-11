import { useState } from 'react';
import { initialMockData } from '../../data/mockData';
import { GlassCard } from '../../components/ui/GlassCard';
import { BentoGrid, BentoItem } from '../../components/ui/BentoGrid';
import { TaskBoard } from '../../components/ui/TaskBoard';
import { MapPin, Phone } from 'lucide-react';

export function MarketingLeadBoard() {
  const [leads] = useState(initialMockData.marketing_leads);

  const StatusBadge = ({ status }: { status: string }) => {
    switch(status) {
      case 'Confirmed': return <span className="text-xs bg-emerald-500/10 text-emerald-400 px-2 py-1 rounded-full border border-emerald-500/20">Confirmed</span>;
      case 'Interested': return <span className="text-xs bg-blue-500/10 text-blue-400 px-2 py-1 rounded-full border border-blue-500/20">Interested</span>;
      case 'Visited': return <span className="text-xs bg-amber-500/10 text-amber-400 px-2 py-1 rounded-full border border-amber-500/20">Visited</span>;
      default: return <span className="text-xs bg-rose-500/10 text-rose-400 px-2 py-1 rounded-full border border-rose-500/20">Rejected</span>;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header>
        <h2 className="text-3xl font-bold tracking-tight text-blue-400">Outreach Board</h2>
        <p className="text-slate-400 mt-1">Manage college visits, student leads, and active assignments.</p>
      </header>

      <BentoGrid>
        <BentoItem>
          <TaskBoard team="marketing" />
        </BentoItem>

        <BentoItem className="md:col-span-2">
          <GlassCard className="h-full">
            <h3 className="font-semibold text-lg mb-4 text-blue-400">Target Institutions</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-700/50 text-slate-400 text-sm">
                    <th className="pb-3 font-medium">Institution Name</th>
                    <th className="pb-3 font-medium">Point of Contact</th>
                    <th className="pb-3 font-medium">Status</th>
                    <th className="pb-3 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/50">
                  {leads.map((lead) => (
                    <tr key={lead.id} className="group hover:bg-slate-800/30 transition-colors">
                      <td className="py-4 flex items-center gap-3">
                        <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
                          <MapPin size={18} />
                        </div>
                        <span className="font-medium text-slate-200">{lead.college}</span>
                      </td>
                      <td className="py-4 text-slate-300">{lead.contact}</td>
                      <td className="py-4"><StatusBadge status={lead.status} /></td>
                      <td className="py-4 text-right">
                        <button className="text-slate-400 hover:text-blue-400 transition-colors p-2">
                          <Phone size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </BentoItem>
      </BentoGrid>
    </div>
  );
}
