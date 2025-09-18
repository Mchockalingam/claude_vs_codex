export interface Job {
  id: string;
  cron: string; // standard 5-field cron: m h dom mon dow
  timezone: string; // IANA TZ like "America/New_York"
  task: () => Promise<void>;
}

export interface PersistedJob {
  id: string;
  cron: string;
  timezone: string;
  createdAt: string; // ISO
  lastRunAt: string | null; // ISO or null
}

export interface ListedJob {
  id: string;
  cron: string;
  timezone: string;
  createdAt: Date;
  lastRunAt: Date | null;
  hasTask: boolean;
}

export type TaskFn = () => Promise<void>;

