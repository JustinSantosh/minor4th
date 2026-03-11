import React, { useState } from 'react';
import { useData } from '../../data/DataContext';
import { useAuth } from '../../features/auth/AuthContext';
import { GlassCard } from '../../components/ui/GlassCard';
import { BentoGrid, BentoItem } from '../../components/ui/BentoGrid';
import { Plus, CheckSquare, Target, Handshake, MapPin } from 'lucide-react';

export function LeadDashboard() {
  const { user } = useAuth();
  const { events, tasks, addTask } = useData();
  const [newTask, setNewTask] = useState({ title: '', description: '', assignedTeam: 'marketing' as const, eventId: '' });
  
  // Find events where this user is the assigned lead
  const assignedEvents = events.filter(e => e.assignedLeadId === user?.id);

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.eventId) return alert("Please select an event");
    addTask({
      ...newTask,
      dueDate: new Date(Date.now() + 86400000 * 7).toISOString().split('T')[0] // 7 days from now
    });
    setNewTask({ ...newTask, title: '', description: '' });
  };

  const getTeamIcon = (team: string) => {
    switch(team) {
      case 'marketing': return <Target size={16} className="text-blue-400" />;
      case 'sponsorship': return <Handshake size={16} className="text-amber-400" />;
      case 'hospitality': return <MapPin size={16} className="text-indigo-400" />;
      default: return null;
    }
  };

  // Progress metrics calculation
  const leadTasks = tasks.filter(t => assignedEvents.some(e => e.id === t.eventId));
  const calcProgress = (team: string) => {
    const teamTasks = leadTasks.filter(t => t.assignedTeam === team);
    if (teamTasks.length === 0) return { complete: 0, total: 0, percent: 0 };
    const complete = teamTasks.filter(t => t.isComplete).length;
    return { complete, total: teamTasks.length, percent: Math.round((complete / teamTasks.length) * 100) };
  };

  const mStats = calcProgress('marketing');
  const sStats = calcProgress('sponsorship');
  const hStats = calcProgress('hospitality');

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header>
        <h2 className="text-3xl font-bold tracking-tight">Lead Command Center</h2>
        <p className="text-slate-400 mt-1">Manage your assigned events and delegate tasks to the OC.</p>
      </header>

      {assignedEvents.length === 0 ? (
        <GlassCard className="text-center py-12 border-dashed">
          <p className="text-slate-400">You have no events assigned to you yet.</p>
          <p className="text-slate-500 text-sm mt-2">Wait for the Faculty In-Charge to assign an event.</p>
        </GlassCard>
      ) : (
        <BentoGrid>
          {/* Task Generator */}
          <BentoItem className="md:col-span-2">
            <GlassCard className="h-full">
              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2 text-emerald-400">
                <Plus size={20} /> Assign New Task
              </h3>
              <form onSubmit={handleCreateTask} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2 flex gap-4">
                  <select 
                    required 
                    value={newTask.eventId} 
                    onChange={e => setNewTask({...newTask, eventId: e.target.value})}
                    className="bg-slate-800 border border-slate-700 rounded-lg p-2.5 outline-none focus:border-emerald-500 text-sm flex-1"
                  >
                    <option value="">-- Select Event --</option>
                    {assignedEvents.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
                  </select>
                  <select 
                    required 
                    value={newTask.assignedTeam} 
                    onChange={e => setNewTask({...newTask, assignedTeam: e.target.value as any})}
                    className="bg-slate-800 border border-slate-700 rounded-lg p-2.5 outline-none focus:border-emerald-500 text-sm w-48"
                  >
                    <option value="marketing">Marketing Team</option>
                    <option value="sponsorship">Sponsorship Team</option>
                    <option value="hospitality">Hospitality Team</option>
                  </select>
                </div>
                
                <div className="md:col-span-2">
                  <input 
                    required 
                    placeholder="Task Title (e.g. Call Caterers)" 
                    value={newTask.title} 
                    onChange={e => setNewTask({...newTask, title: e.target.value})}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 outline-none focus:border-emerald-500"
                  />
                </div>
                <div className="md:col-span-2">
                  <textarea 
                    required 
                    placeholder="Task details and instructions..." 
                    value={newTask.description} 
                    onChange={e => setNewTask({...newTask, description: e.target.value})}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 outline-none focus:border-emerald-500 h-20"
                  />
                </div>
                <div className="md:col-span-2 flex justify-end">
                  <button type="submit" className="bg-violet-600 hover:bg-violet-500 text-white px-6 py-2 rounded-lg font-medium transition-colors">
                    Dispatch Task
                  </button>
                </div>
              </form>
            </GlassCard>
          </BentoItem>

          {/* Progress Tracker */}
          <BentoItem>
            <GlassCard className="h-full bg-gradient-to-br from-slate-800/80 to-slate-900/80 tracking-wide">
              <h3 className="font-semibold text-lg mb-6 flex items-center gap-2">
                <CheckSquare size={20} className="text-emerald-400" /> OC Progress
              </h3>
              
              <div className="space-y-6 text-sm">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="flex items-center gap-2">{getTeamIcon('marketing')} Marketing</span>
                    <span className="text-slate-400 font-mono">{mStats.complete}/{mStats.total}</span>
                  </div>
                  <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 transition-all duration-1000" style={{width: `${mStats.percent}%`}} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="flex items-center gap-2">{getTeamIcon('sponsorship')} Sponsorship</span>
                    <span className="text-slate-400 font-mono">{sStats.complete}/{sStats.total}</span>
                  </div>
                  <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500 transition-all duration-1000" style={{width: `${sStats.percent}%`}} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="flex items-center gap-2">{getTeamIcon('hospitality')} Hospitality</span>
                    <span className="text-slate-400 font-mono">{hStats.complete}/{hStats.total}</span>
                  </div>
                  <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-500 transition-all duration-1000" style={{width: `${hStats.percent}%`}} />
                  </div>
                </div>
              </div>
            </GlassCard>
          </BentoItem>

          {/* Task Log */}
          <BentoItem className="md:col-span-3">
             <GlassCard>
               <h3 className="font-semibold text-lg mb-4">Dispatched Tasks Log</h3>
               <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                 {leadTasks.length === 0 ? (
                   <div className="text-slate-500 text-center py-6">No tasks dispatched yet.</div>
                 ) : (
                   leadTasks.slice().reverse().map(task => (
                     <div key={task.id} className="bg-slate-800/40 border border-slate-700/50 p-3 rounded-xl flex items-center justify-between">
                       <div className="flex items-center gap-3">
                         <div className={`p-2 rounded-lg ${task.isComplete ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-700/50 text-slate-400'}`}>
                           <CheckSquare size={16} />
                         </div>
                         <div>
                           <p className={`font-medium ${task.isComplete ? 'text-slate-400 line-through' : 'text-slate-200'}`}>{task.title}</p>
                           <p className="text-xs text-slate-500 capitalize">{task.assignedTeam} Team</p>
                         </div>
                       </div>
                       <div className="text-xs text-slate-500 font-mono">{events.find(e => e.id === task.eventId)?.name}</div>
                     </div>
                   ))
                 )}
               </div>
             </GlassCard>
          </BentoItem>

        </BentoGrid>
      )}
    </div>
  );
}
