export type Role = 'faculty' | 'lead' | 'marketing' | 'sponsorship' | 'hospitality' | 'participant';

export interface User {
  id: string;
  name: string;
  role: Role;
  team?: 'marketing' | 'sponsorship' | 'hospitality';
}

export const mockUsers: Record<Role, User> = {
  faculty: { id: 'u1', name: 'Dr. Smith (Super Admin)', role: 'faculty' },
  lead: { id: 'u2', name: 'Alex (Project Manager)', role: 'lead' },
  marketing: { id: 'u3', name: 'Sam (Marketing OC)', role: 'marketing', team: 'marketing' },
  sponsorship: { id: 'u4', name: 'Jordan (Sponsorship OC)', role: 'sponsorship', team: 'sponsorship' },
  hospitality: { id: 'u5', name: 'Casey (Venue OC)', role: 'hospitality', team: 'hospitality' },
  participant: { id: 'u6', name: 'Taylor (Participant)', role: 'participant' },
};
