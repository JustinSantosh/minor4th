import React, { createContext, useContext, useState, ReactNode } from 'react';

// Types
export interface Event {
  id: string;
  name: string;
  date: string;
  description: string;
  assignedLeadId: string | null;
  budgetCap: number;
}

export interface Task {
  id: string;
  eventId: string;
  title: string;
  description: string;
  assignedTeam: 'marketing' | 'sponsorship' | 'hospitality';
  isComplete: boolean;
  dueDate: string;
}

export interface Registration {
  id: string;
  participantId: string;
  eventId: string;
}

interface DataContextType {
  events: Event[];
  addEvent: (event: Omit<Event, 'id'>) => void;
  updateEvent: (id: string, updates: Partial<Event>) => void;
  deleteEvent: (id: string) => void;
  
  tasks: Task[];
  addTask: (task: Omit<Task, 'id' | 'isComplete'>) => void;
  toggleTaskCompletion: (id: string) => void;
  
  registrations: Registration[];
  registerForEvent: (participantId: string, eventId: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

const initialEvents: Event[] = [
  { id: 'evt-1', name: 'Main Inauguration', date: '2024-03-15', description: 'Opening ceremony for the tech fest.', assignedLeadId: 'u2', budgetCap: 15000 },
  { id: 'evt-2', name: 'AI Hackathon', date: '2024-03-16', description: '48-hour coding challenge.', assignedLeadId: null, budgetCap: 30000 },
];

const initialTasks: Task[] = [
  { id: 'tsk-1', eventId: 'evt-1', title: 'Confirm Chief Guest', description: 'Follow up with Dr. Smith for inauguration', assignedTeam: 'hospitality', isComplete: true, dueDate: '2024-03-10' },
  { id: 'tsk-2', eventId: 'evt-1', title: 'Post Social Handles', description: 'Release the main poster on Instagram', assignedTeam: 'marketing', isComplete: false, dueDate: '2024-03-12' },
  { id: 'tsk-3', eventId: 'evt-2', title: 'Finalize AWS Server Credits', description: 'Sign the MOU with AWS Rep', assignedTeam: 'sponsorship', isComplete: false, dueDate: '2024-03-14' },
];

export function DataProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useState<Event[]>(initialEvents);
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [registrations, setRegistrations] = useState<Registration[]>([
    { id: 'reg-1', participantId: 'u6', eventId: 'evt-1' }
  ]);

  const addEvent = (eventFields: Omit<Event, 'id'>) => {
    const newEvent = { ...eventFields, id: `evt-${Date.now()}` };
    setEvents([...events, newEvent]);
  };

  const updateEvent = (id: string, updates: Partial<Event>) => {
    setEvents(events.map(e => e.id === id ? { ...e, ...updates } : e));
  };

  const deleteEvent = (id: string) => {
    setEvents(events.filter(e => e.id !== id));
  };

  const addTask = (taskFields: Omit<Task, 'id' | 'isComplete'>) => {
    const newTask = { ...taskFields, id: `tsk-${Date.now()}`, isComplete: false };
    setTasks([...tasks, newTask]);
  };

  const toggleTaskCompletion = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, isComplete: !t.isComplete } : t));
  };

  const registerForEvent = (participantId: string, eventId: string) => {
    // Check if already registered
    if (!registrations.find(r => r.participantId === participantId && r.eventId === eventId)) {
      setRegistrations([...registrations, { id: `reg-${Date.now()}`, participantId, eventId }]);
    }
  };

  return (
    <DataContext.Provider value={{
      events, addEvent, updateEvent, deleteEvent,
      tasks, addTask, toggleTaskCompletion,
      registrations, registerForEvent
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
