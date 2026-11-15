import { TeamReportPeriod } from '../dto/team-report-period.enum';
import {
  TeamActivityCell,
  TeamDeal,
  TeamRep,
  TeamRepCycles,
  TeamRepProfile,
  TeamRepStanding,
  TeamReport,
} from '../dto/team-report.dto';
import { TeamSkill } from '../dto/team-skill.enum';

const REPS: TeamRep[] = [
  { id: 'user-2', name: 'Daniel Reyes' },
  { id: 'user-1', name: 'Olivia Hart' },
  { id: 'user-3', name: 'Priya Nair' },
  { id: 'user-4', name: 'Tom Becker' },
];

const SKILLS: Record<string, number[]> = {
  'user-2': [72, 84, 78, 91, 66, 88],
  'user-1': [88, 79, 85, 70, 92, 74],
  'user-3': [64, 90, 82, 76, 80, 69],
  'user-4': [81, 58, 62, 55, 71, 60],
};

const COMPANIES = [
  'Acme Corp',
  'Northwind',
  'Globex',
  'Initech',
  'Bluefin Analytics',
  'Lumen Grid',
  'Pinecrest Health',
  'Redwood Freight',
  'Silverline Media',
  'Tidewater Labs',
  'Brightpath Schools',
  'Copperleaf Foods',
  'Ironbridge Capital',
  'Kestrel Air',
  'Meridian Clinics',
  'Harbor Supply',
];

const DEAL_SIZE: Record<string, number> = {
  'user-2': 1.35,
  'user-1': 1.1,
  'user-3': 1,
  'user-4': 0.7,
};

const CYCLE_MEDIAN: Record<string, number> = {
  'user-2': 38,
  'user-1': 31,
  'user-3': 44,
  'user-4': 52,
};

const MONTHLY_RANKS: Record<string, number[]> = {
  'user-2': [2, 1, 1, 2, 1, 1, 1, 2, 1, 1, 1, 1],
  'user-1': [1, 2, 3, 1, 2, 2, 3, 1, 2, 2, 3, 2],
  'user-3': [3, 3, 2, 3, 3, 4, 2, 3, 3, 3, 2, 3],
  'user-4': [4, 4, 4, 4, 4, 3, 4, 4, 4, 4, 4, 4],
};

const MONTHLY_WINS: Record<string, Record<number, string>> = {
  'user-2': { 1: 'Acme Corp', 4: 'Ironbridge Capital', 8: 'Globex' },
  'user-1': { 0: 'Northwind', 3: 'Pinecrest Health', 7: 'Meridian Clinics' },
  'user-3': { 2: 'Initech', 6: 'Tidewater Labs', 10: 'Lumen Grid' },
  'user-4': { 5: 'Redwood Freight' },
};

const WEEKLY_RANKS: Record<string, number[]> = {
  'user-2': [2, 2, 1, 1, 1, 2, 1, 1, 1, 1, 2, 1, 1],
  'user-1': [1, 1, 2, 3, 2, 1, 2, 2, 2, 2, 1, 2, 2],
  'user-3': [3, 3, 3, 2, 3, 3, 3, 4, 4, 3, 3, 3, 4],
  'user-4': [4, 4, 4, 4, 4, 4, 4, 3, 3, 4, 4, 4, 3],
};

const WEEKLY_WINS: Record<string, Record<number, string>> = {
  'user-2': { 2: 'Acme Corp', 6: 'Globex' },
  'user-1': { 0: 'Northwind', 10: 'Bluefin Analytics' },
  'user-3': { 3: 'Initech' },
  'user-4': { 7: 'Kestrel Air', 12: 'Harbor Supply' },
};

const HOURS = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19];

const HOUR_LOAD = [0.45, 0.8, 1, 0.95, 0.55, 0.6, 0.9, 1, 0.85, 0.65, 0.35, 0.15];

const WEEKDAY_LOAD = [0.9, 1.1, 1.05, 1, 0.72, 0.12, 0.05];

const PERIODS: Record<TeamReportPeriod, { scale: number; deals: number; seed: number }> = {
  [TeamReportPeriod.Quarter]: { scale: 1, deals: 6, seed: 11 },
  [TeamReportPeriod.HalfYear]: { scale: 2.1, deals: 9, seed: 23 },
  [TeamReportPeriod.Year]: { scale: 4.2, deals: 12, seed: 37 },
};

function seeded(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

function monthStart(offset: number): string {
  return new Date(Date.UTC(2025, 11 + offset, 1)).toISOString();
}

function weekStart(offset: number): string {
  return new Date(Date.UTC(2026, 7, 10 + offset * 7)).toISOString();
}

function createProfiles(random: () => number): TeamRepProfile[] {
  const skills = Object.values(TeamSkill);
  return REPS.map((rep) => ({
    repId: rep.id,
    skills: skills.map((skill, index) => ({
      skill,
      score: Math.min(98, Math.round(SKILLS[rep.id][index] + (random() - 0.5) * 8)),
    })),
  }));
}

function createDeals(random: () => number, perRep: number): TeamDeal[] {
  return REPS.flatMap((rep, repIndex) =>
    Array.from({ length: perRep }, (_, index) => {
      const cycleDays = Math.round(CYCLE_MEDIAN[rep.id] * (0.45 + random() * 1.2));
      const amount =
        Math.round(((6000 + cycleDays * 820 + random() * 14000) * DEAL_SIZE[rep.id]) / 100) * 100;
      return {
        id: `team-deal-${rep.id}-${index}`,
        repId: rep.id,
        company: COMPANIES[(repIndex * 5 + index * 3) % COMPANIES.length],
        amount,
        cycleDays,
        meetings: Math.max(1, Math.round(cycleDays / 9 + random() * 3)),
      };
    }),
  );
}

function createCycles(random: () => number, perRep: number): TeamRepCycles[] {
  const sample = (median: number, count: number) =>
    Array.from({ length: count }, (_, index) =>
      index === count - 1 ? Math.round(median * 2.3) : Math.round(median * (0.55 + random() * 0.9)),
    );
  return REPS.map((rep) => ({
    repId: rep.id,
    current: sample(CYCLE_MEDIAN[rep.id], perRep + 6),
    previous: sample(CYCLE_MEDIAN[rep.id] * 1.12, perRep + 4),
  }));
}

function createStandings(period: TeamReportPeriod): TeamRepStanding[] {
  return REPS.map((rep) => {
    if (period === TeamReportPeriod.Quarter) {
      return {
        repId: rep.id,
        points: WEEKLY_RANKS[rep.id].map((rank, index) => ({
          at: weekStart(index),
          rank,
          wonDeal: WEEKLY_WINS[rep.id][index] ?? null,
        })),
      };
    }
    const from = period === TeamReportPeriod.HalfYear ? 6 : 0;
    return {
      repId: rep.id,
      points: MONTHLY_RANKS[rep.id].slice(from).map((rank, index) => ({
        at: monthStart(from + index),
        rank,
        wonDeal: MONTHLY_WINS[rep.id][from + index] ?? null,
      })),
    };
  });
}

function createActivity(random: () => number, scale: number): TeamActivityCell[] {
  return WEEKDAY_LOAD.flatMap((dayLoad, dayIndex) =>
    HOURS.map((hour, hourIndex) => ({
      weekday: dayIndex + 1,
      hour,
      count: Math.round(64 * scale * dayLoad * HOUR_LOAD[hourIndex] * (0.85 + random() * 0.3)),
    })),
  );
}

function createReport(period: TeamReportPeriod): TeamReport {
  const { scale, deals, seed } = PERIODS[period];
  const random = seeded(seed);
  return {
    period,
    currency: 'USD',
    reps: REPS,
    profiles: createProfiles(random),
    deals: createDeals(random, deals),
    cycles: createCycles(random, deals),
    standings: createStandings(period),
    activity: createActivity(random, scale),
  };
}

export function createTeamReportFixtures(): Record<TeamReportPeriod, TeamReport> {
  return {
    [TeamReportPeriod.Quarter]: createReport(TeamReportPeriod.Quarter),
    [TeamReportPeriod.HalfYear]: createReport(TeamReportPeriod.HalfYear),
    [TeamReportPeriod.Year]: createReport(TeamReportPeriod.Year),
  };
}
