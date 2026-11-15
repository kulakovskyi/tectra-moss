import { TeamReportPeriod } from './team-report-period.enum';
import { TeamSkill } from './team-skill.enum';

export interface TeamRep {
  id: string;
  name: string;
}

export interface TeamSkillScore {
  skill: TeamSkill;
  score: number;
}

export interface TeamRepProfile {
  repId: string;
  skills: TeamSkillScore[];
}

export interface TeamDeal {
  id: string;
  repId: string;
  company: string;
  amount: number;
  cycleDays: number;
  meetings: number;
}

export interface TeamRepCycles {
  repId: string;
  current: number[];
  previous: number[];
}

export interface TeamStandingPoint {
  at: string;
  rank: number;
  wonDeal: string | null;
}

export interface TeamRepStanding {
  repId: string;
  points: TeamStandingPoint[];
}

export interface TeamActivityCell {
  weekday: number;
  hour: number;
  count: number;
}

export interface TeamReport {
  period: TeamReportPeriod;
  currency: string;
  reps: TeamRep[];
  profiles: TeamRepProfile[];
  deals: TeamDeal[];
  cycles: TeamRepCycles[];
  standings: TeamRepStanding[];
  activity: TeamActivityCell[];
}
