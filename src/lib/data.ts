import type { Drill, Session, HydratedSession } from './definitions';

// In-memory store to simulate a database.
let drills: Drill[] = [
  { id: 'drill_001', name: 'Full-Court Layups', description: 'Players form two lines at one baseline and practice layups on the opposite basket.', duration: 10, category: 'Warm-up' },
  { id: 'drill_002', name: 'Two-Ball Dribbling', description: 'Players dribble two basketballs simultaneously, focusing on control and coordination.', duration: 15, category: 'Dribbling' },
  { id: 'drill_003', name: 'Star Shooting', description: 'Players shoot from 5 spots around the perimeter, moving in a star pattern.', duration: 20, category: 'Shooting' },
  { id: 'drill_004', name: 'Defensive Slides', description: 'Players practice defensive slides along the baseline and free-throw line.', duration: 10, category: 'Defense' },
  { id: 'drill_005', name: '3-on-2 Fast Break', description: 'Offense tries to score in a fast break situation against two defenders.', duration: 20, category: 'Game Situation' },
  { id: 'drill_006', name: 'Free Throw Ladder', description: 'Players shoot free throws. Make one, take a step back. Miss one, take a step forward.', duration: 10, category: 'Shooting' },
  { id: 'drill_007', name: 'Pick and Roll Basics', description: 'Practice the fundamentals of setting a screen and rolling to the basket.', duration: 15, category: 'Playmaking' },
  { id: 'drill_008', name: 'Static Stretching', description: 'Hold various stretches for 30 seconds each to improve flexibility and aid recovery.', duration: 5, category: 'Cool-down' },
];

let sessions: Session[] = [
  {
    id: 'ses_001',
    title: 'U14s Tuesday Practice',
    date: '2024-10-08T18:00:00.000Z',
    objective: 'Focus on dribbling under pressure and finishing at the rim.',
    drills: ['drill_001', 'drill_002', 'drill_005'],
  },
  {
    id: 'ses_002',
    title: 'Varsity Shooting Clinic',
    date: '2024-10-10T19:30:00.000Z',
    objective: 'Improve shooting accuracy from mid-range and the three-point line.',
    drills: ['drill_003', 'drill_006'],
  },
  {
    id: 'ses_003',
    title: 'Pre-Game Warmup',
    date: '2024-10-12T17:00:00.000Z',
    objective: 'Get players physically and mentally ready for the game.',
    drills: ['drill_001', 'drill_004'],
  },
];

// --- API Functions ---

// DRILLS
export function getAllDrills(): Drill[] {
  return drills;
}

export function getDrillById(id: string): Drill | undefined {
  return drills.find(d => d.id === id);
}

// SESSIONS
export function getAllSessions(): HydratedSession[] {
  return sessions.map(hydrateSession).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getSessionById(id: string): HydratedSession | undefined {
  const session = sessions.find(s => s.id === id);
  return session ? hydrateSession(session) : undefined;
}

export function createSession(data: Omit<Session, 'id'>): HydratedSession {
  const newSession: Session = {
    id: `ses_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
    ...data,
  };
  sessions.push(newSession);
  return hydrateSession(newSession);
}

export function updateSession(id: string, data: Partial<Omit<Session, 'id'>>): HydratedSession | undefined {
  const sessionIndex = sessions.findIndex(s => s.id === id);
  if (sessionIndex === -1) {
    return undefined;
  }
  sessions[sessionIndex] = { ...sessions[sessionIndex], ...data };
  return hydrateSession(sessions[sessionIndex]);
}

export function deleteSession(id: string): boolean {
  const initialLength = sessions.length;
  sessions = sessions.filter(s => s.id !== id);
  return sessions.length < initialLength;
}


// --- Helper Functions ---
function hydrateSession(session: Session): HydratedSession {
  const sessionDrills = session.drills
    .map(drillId => getDrillById(drillId))
    .filter((d): d is Drill => d !== undefined);
  
  const totalDuration = sessionDrills.reduce((total, drill) => total + drill.duration, 0);

  return {
    ...session,
    drills: sessionDrills,
    totalDuration,
  };
}
