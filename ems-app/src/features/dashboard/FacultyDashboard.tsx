import React, { useState } from 'react';
import { useData } from '../../data/DataContext';
import { BentoGrid, BentoItem } from '../../components/ui/BentoGrid';
import { GlassCard } from '../../components/ui/GlassCard';
import { Plus, Users, Calendar } from 'lucide-react';
import { mockUsers } from '../../types';

export function FacultyDashboard() {
  const { events, addEvent, updateEvent } = useData();
  const [showNewEventForm, setShowNewEventForm] = useState(false);
  const [newEvent, setNewEvent] = useState({ name: '', date: '', description: '', budgetCap: 10000 });

  const leadUsers = Object.values(mockUsers).filter(u => u.role === 'lead');

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    addEvent({
      ...newEvent,
      assignedLeadId: null
    });
    setShowNewEventForm(false);
    setNewEvent({ name: '', date: '', description: '', budgetCap: 10000 });
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Event Master Control</h2>
          <p className="text-slate-400 mt-1">Super Admin dashboard to create events and assign leads.</p>
        </div>
        <button 
          onClick={() => setShowNewEventForm(!showNewEventForm)}
          className="bg-violet-600 hover:bg-violet-500 text-white px-4 py-2 rounded-xl flex items-center gap-2 transition-colors"
        >
          <Plus size={18} /> New Event
        </button>
      </header>

      {showNewEventForm && (
        <GlassCard className="border-emerald-500/30 bg-emerald-500/5 mb-6 animate-in fade-in slide-in-from-top-4">
          <h3 className="font-semibold text-lg mb-4 text-emerald-400">Initialize New Event</h3>
          <form onSubmit={handleCreateEvent} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-slate-400 mb-1">Event Name</label>
              <input required value={newEvent.name} onChange={e => setNewEvent({...newEvent, name: e.target.value})} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 outline-none focus:border-emerald-500 transition-colors" placeholder="e.g. Tech Symposium 2024" />
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-1">Date</label>
              <input required type="date" value={newEvent.date} onChange={e => setNewEvent({...newEvent, date: e.target.value})} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 outline-none focus:border-emerald-500 transition-colors calendar-picker-indicator" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm text-slate-400 mb-1">Description</label>
              <textarea required value={newEvent.description} onChange={e => setNewEvent({...newEvent, description: e.target.value})} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 outline-none focus:border-emerald-500 transition-colors h-24" placeholder="Brief event description..." />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm text-slate-400 mb-1">Global Budget Cap ($)</label>
              <input required type="number" min="0" step="500" value={newEvent.budgetCap} onChange={e => setNewEvent({...newEvent, budgetCap: Number(e.target.value)})} className="w-full max-w-xs bg-slate-800 border border-slate-700 rounded-lg p-2.5 outline-none focus:border-emerald-500 transition-colors" />
            </div>
            <div className="md:col-span-2 mt-2 flex gap-3">
              <button type="submit" className="bg-violet-600 hover:bg-violet-500 text-white px-6 py-2 rounded-lg font-medium transition-colors">Create Event</button>
              <button type="button" onClick={() => setShowNewEventForm(false)} className="bg-slate-700 hover:bg-slate-600 px-6 py-2 rounded-lg font-medium transition-colors">Cancel</button>
            </div>
          </form>
        </GlassCard>
      )}

      <BentoGrid>
        {events.map((evt) => (
          <BentoItem key={evt.id} className="col-span-1 md:col-span-2 lg:col-span-2">
            <GlassCard className="h-full flex flex-col hover:border-slate-600 transition-colors">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-xl text-slate-100">{evt.name}</h3>
                  <p className="text-sm text-slate-400 flex items-center gap-1 mt-1"><Calendar size={14}/> {evt.date}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Master Budget</p>
                  <p className="font-mono text-emerald-400 font-bold">${evt.budgetCap.toLocaleString()}</p>
                </div>
              </div>
              
              <p className="text-sm text-slate-300 mb-6 flex-1">{evt.description}</p>
              
              <div className="pt-4 border-t border-slate-800 mt-auto">
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Users size={14}/> Assigned Student Lead
                </label>
                <select 
                  value={evt.assignedLeadId || ''} 
                  onChange={(e) => updateEvent(evt.id, { assignedLeadId: e.target.value || null })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-sm outline-none focus:border-emerald-500 transition-colors"
                >
                  <option value="">-- Unassigned --</option>
                  {leadUsers.map(u => (
                    <option key={u.id} value={u.id}>{u.name}</option>
                  ))}
                </select>
              </div>
            </GlassCard>
          </BentoItem>
        ))}
        {events.length === 0 && (
          <div className="col-span-full py-12 text-center text-slate-500">
            No events created yet. Click "New Event" to start.
          </div>
        )}
      </BentoGrid>
    </div>
  );
}
