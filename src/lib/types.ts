export interface WrappedDay {
  date: string; // YYYY-MM-DD
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface WrappedRepo {
  name: string;
  fullName: string;
  commits: number;
  share: number;
  language: string | null;
  languageColor: string | null;
  stars: number;
  isPrivate: boolean;
  linesAdded?: number;
}

export interface WrappedLanguage {
  name: string;
  color: string;
  commits: number;
  share: number;
}

export interface WrappedData {
  version: 1;
  generatedAt: string;
  year: number;
  source: "gh+local" | "gh" | "local" | "demo";
  user: {
    login: string;
    name: string;
    avatarUrl?: string;
    profileUrl?: string;
  };
  totals: {
    contributions: number;
    commits: number;
    pullRequests: number;
    reviews: number;
    issues: number;
    restrictedContributions: number;
    activeDays: number;
    totalDaysInPeriod: number;
    longestStreak: {
      days: number;
      startDate: string;
      endDate: string;
    };
    currentStreak: number;
    linesAdded?: number;
    linesDeleted?: number;
  };
  calendar: {
    days: WrappedDay[];
    peakDay: {
      date: string;
      count: number;
    };
    peakMonth: {
      month: string;
      monthIndex: number;
      count: number;
    };
    monthlyTotals: Array<{
      month: string;
      count: number;
    }>;
  };
  topRepos: WrappedRepo[];
  languages: WrappedLanguage[];
  rhythm: {
    byHour: number[];
    byWeekday: number[];
    peakHour: number;
    peakWindowLabel: string;
    peakWeekday: string;
    weekendShare: number;
    sampleSize: number;
    timezone: string;
  };
  personality: {
    archetype: string;
    tagline: string;
    summary: string;
    commitStyle?: {
      topPrefix: string | null;
      medianLength: number;
      sampleMessages: string[];
    };
  };
}

export type PosterMood = "cobalt" | "ember" | "electric" | "paper" | "dusk";
export type PosterEdition = "cobalt" | "electric" | "ember" | "paper";
export type LittTheme = PosterMood;
export type CardFormat = "story" | "portrait" | "landscape";
