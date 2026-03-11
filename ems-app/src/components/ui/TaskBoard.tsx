import { useData } from '../../data/DataContext';
import { GlassCard } from './GlassCard';
import { CheckSquare, Square, Clock } from 'lucide-react';

interface TaskBoardProps {
  team: 'marketing' | 'sponsorship' | 'hospitality';
}

export function TaskBoard({ team }: TaskBoardProps) {
  const { tasks, toggleTaskCompletion, events } = useData();
  const teamTasks = tasks.filter(t => t.assignedTeam === team);

  return (
    <GlassCard className="h-full">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h3 className="font-semibold text-lg text-emerald-400">Team Task List</h3>
          <p className="text-xs text-slate-400 mt-1">Assignments dispatched by Student Leads</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold font-mono text-slate-200">
            {teamTasks.filter(t => t.isComplete).length}
            <span className="text-slate-500 text-sm font-normal"> / {teamTasks.length}</span>
          </p>
          <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mt-0.5">Completed</p>
        </div>
      </div>

      <div className="space-y-3">
        {teamTasks.length === 0 ? (
          <div className="text-center py-8 text-slate-500 text-sm bg-slate-800/20 rounded-xl border border-dashed border-slate-700">
            No active tasks. You're all caught up!
          </div>
        ) : (
          teamTasks.map(task => {
            const eventName = events.find(e => e.id === task.eventId)?.name || 'Unknown Event';
            return (
              <div 
                key={task.id} 
                className={`p-4 rounded-xl border transition-all ${
                  task.isComplete 
                    ? 'bg-emerald-500/5 border-emerald-500/20 opacity-75' 
                    : 'bg-slate-800/40 border-slate-700/50 hover:bg-slate-800'
                }`}
              >
                <div className="flex gap-4">
                  <button 
                    onClick={() => toggleTaskCompletion(task.id)}
                    className={`mt-1 flex-shrink-0 transition-colors ${task.isComplete ? 'text-emerald-400' : 'text-slate-500 hover:text-emerald-400'}`}
                  >
                    {task.isComplete ? <CheckSquare size={20} /> : <Square size={20} />}
                  </button>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start gap-4">
                      <p className={`font-medium truncate ${task.isComplete ? 'text-slate-400 line-through' : 'text-slate-200'}`}>
                        {task.title}
                      </p>
                      <span className="flex items-center gap-1.5 text-xs text-rose-400 bg-rose-500/10 px-2 py-1 rounded-md whitespace-nowrap">
                        <Clock size={12} /> {task.dueDate}
                      </span>
                    </div>
                    <p className="text-sm text-slate-400 mt-1 line-clamp-2">{task.description}</p>
                    <p className="text-xs font-semibold text-emerald-500/70 uppercase tracking-wider mt-3">
                      Event: {eventName}
                    </p>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </GlassCard>
  );
}
