import { useState } from 'react';
import { initialMockData } from '../../data/mockData';
import { GlassCard } from '../../components/ui/GlassCard';
import { BentoGrid, BentoItem } from '../../components/ui/BentoGrid';
import { TaskBoard } from '../../components/ui/TaskBoard';
import { FileDown, Upload } from 'lucide-react';

export function SponsorPipeline() {
  const [sponsors] = useState(initialMockData.sponsorship_pipeline);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header>
        <h2 className="text-3xl font-bold tracking-tight text-amber-400">Sponsor Pipeline</h2>
        <p className="text-slate-400 mt-1">Track corporate outreach, manage MOUs, and complete Lead assignments.</p>
      </header>

      <BentoGrid>
        <BentoItem>
          <TaskBoard team="sponsorship" />
        </BentoItem>

        <BentoItem className="md:col-span-2">
          <GlassCard className="h-full">
            <h3 className="font-semibold text-lg mb-4 text-amber-400">Active Negotiations</h3>
            <div className="space-y-4">
              {sponsors.map(sponsor => (
                <div key={sponsor.id} className="bg-slate-800/30 border border-slate-700/50 p-4 rounded-xl flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="font-semibold text-slate-100">{sponsor.company}</span>
                    <span className="text-sm text-slate-400">${sponsor.amount.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`text-xs px-2.5 py-1 rounded-full border ${
                      sponsor.status === 'MOU Signed' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                      sponsor.status === 'Negotiating' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                      'bg-slate-500/10 text-slate-400 border-slate-500/20'
                    }`}>
                      {sponsor.status}
                    </span>
                    <button className="text-slate-400 hover:text-amber-400 transition-colors" title="Download Draft MOU">
                      <FileDown size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </BentoItem>

        <BentoItem className="md:col-span-3">
          <GlassCard className="flex flex-col items-center justify-center text-center p-8 border-dashed border-2 border-slate-700/50 hover:border-amber-500/50 hover:bg-slate-800/30 transition-all cursor-pointer group">
            <div className="p-4 bg-amber-500/10 text-amber-400 rounded-full mb-4 group-hover:scale-110 transition-transform">
              <Upload size={32} />
            </div>
            <h4 className="font-medium text-slate-200 mb-1">Upload Signed MOU</h4>
            <p className="text-xs text-slate-400">PDF, DOCX up to 10MB</p>
            <button className="mt-6 text-sm bg-slate-800 text-slate-300 px-4 py-2 rounded-lg group-hover:bg-amber-500/20 group-hover:text-amber-400 transition-colors border border-transparent group-hover:border-amber-500/20">
              Select File
            </button>
          </GlassCard>
        </BentoItem>
      </BentoGrid>
    </div>
  );
}
