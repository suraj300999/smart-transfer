
export type Drill = {
  id: string;
  name: string;
  description: string;
  duration: number; // in minutes
  category: 'Warm-up' | 'Dribbling' | 'Shooting' | 'Defense' | 'Playmaking' | 'Game Situation' | 'Cool-down';
};

export type Session = {
  id: string;
  title: string;
  date: string; // ISO 8601 format
  objective: string;
  drills: string[]; // Array of drill IDs
};

export type HydratedSession = Omit<Session, 'drills'> & {
  drills: Drill[];
  totalDuration: number;
};
