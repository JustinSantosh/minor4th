export interface EventStats {
  total_budget: number;
  spent: number;
  registrations: number;
}

export interface MarketingLead {
  id: number;
  college: string;
  status: 'Confirmed' | 'Interested' | 'Rejected' | 'Visited';
  contact: string;
}

export interface Sponsor {
  id: number;
  company: string;
  amount: number;
  status: 'MOU Signed' | 'Negotiating' | 'Contacted';
}

export interface VenueBooking {
  id: number;
  room: string;
  event: string;
  time: string;
}

export const initialMockData = {
  event_stats: {
    total_budget: 50000,
    spent: 32000,
    registrations: 450
  } as EventStats,
  marketing_leads: [
    { id: 1, college: "St. Xaviers", status: "Confirmed", contact: "John D." },
    { id: 2, college: "National Institute", status: "Interested", contact: "Sarah K." },
    { id: 3, college: "City College", status: "Visited", contact: "Mike T." },
    { id: 4, college: "State Univ", status: "Rejected", contact: "Emma W." }
  ] as MarketingLead[],
  sponsorship_pipeline: [
    { id: 1, company: "Red Bull", amount: 15000, status: "MOU Signed" },
    { id: 2, company: "Dell", amount: 10000, status: "Negotiating" },
    { id: 3, company: "AWS", amount: 25000, status: "Contacted" }
  ] as Sponsor[],
  venue_bookings: [
    { id: 1, room: "Main Auditorium", event: "Inauguration", time: "10:00 AM" },
    { id: 2, room: "Lab 101", event: "Hackathon", time: "12:30 PM" },
    { id: 3, room: "Seminar Hall B", event: "Guest Lecture", time: "02:00 PM" }
  ] as VenueBooking[]
};

export type MockData = typeof initialMockData;
