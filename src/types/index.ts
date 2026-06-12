export interface ApiResponse<T = undefined> {
  success: boolean;
  message: string;
  data?: T;
}

export interface AuthUser {
  id: string;
  email: string;
  name: string | null;
}

export interface PublicUser {
  id: string;
  email: string;
}

export interface ActionResult {
  success: boolean;
  message: string;
}

export interface MoodEntry {
  id: string;
  date: Date;
  mood: number;
  sleepHours: number;
  reflection: string | null;
  tags: string[];
}

