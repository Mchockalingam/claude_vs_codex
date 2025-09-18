import { parseCron, CronSpec, isDueAt, occurrencesBetween } from "./cron";
import { floorToMinute, nextMinute } from "./timezone";
import { JsonStorage } from "./storage";
import { Job, ListedJob, PersistedJob, TaskFn } from "./types";

type InternalJob = {
  id: string;
  cron: string;
  timezone: string;
  createdAt: Date;
  lastRunAt: Date | null;
  spec: CronSpec;
  task?: TaskFn;
};

export interface SchedulerOptions {
  tickSkewToleranceMs?: number; // tolerate small delays
  maxCatchUpExecutions?: number; // per job on startup
}

export class Scheduler {
  private readonly storage: JsonStorage;
  private readonly options: Required<SchedulerOptions>;
  private readonly jobs = new Map<string, InternalJob>();
  private readonly tasks = new Map<string, TaskFn>();
  private timer: NodeJS.Timeout | null = null;

  constructor(storagePath: string, options?: SchedulerOptions) {
    this.storage = new JsonStorage(storagePath);
    this.options = {
      tickSkewToleranceMs: options?.tickSkewToleranceMs ?? 2000,
      maxCatchUpExecutions: options?.maxCatchUpExecutions ?? 1000,
    };
  }

  start(): void {
    // Load persisted jobs
    const snapshot = this.storage.load();
    for (const pj of snapshot.jobs) {
      const existing = this.jobs.get(pj.id);
      const task = this.tasks.get(pj.id) ?? existing?.task;
      const spec = parseCron(pj.cron);
      this.jobs.set(pj.id, {
        id: pj.id,
        cron: pj.cron,
        timezone: pj.timezone,
        createdAt: new Date(pj.createdAt),
        lastRunAt: pj.lastRunAt ? new Date(pj.lastRunAt) : null,
        spec,
        task,
      });
    }

    // Catch up
    void this.catchUpAll();

    // Start ticking
    this.scheduleNextTick();
  }

  stop(): void {
    if (this.timer) clearTimeout(this.timer);
    this.timer = null;
  }

  registerTask(id: string, task: TaskFn): void {
    this.tasks.set(id, task);
    const j = this.jobs.get(id);
    if (j) j.task = task;
  }

  addJob(job: Job): void {
    if (this.jobs.has(job.id)) {
      throw new Error(`Job with id '${job.id}' already exists`);
    }
    const now = new Date();
    const internal: InternalJob = {
      id: job.id,
      cron: job.cron,
      timezone: job.timezone,
      createdAt: now,
      lastRunAt: null,
      spec: parseCron(job.cron),
      task: job.task,
    };
    this.jobs.set(job.id, internal);
    this.tasks.set(job.id, job.task);
    this.persist();
  }

  removeJob(id: string): void {
    if (!this.jobs.has(id)) return;
    this.jobs.delete(id);
    this.tasks.delete(id);
    this.persist();
  }

  listJobs(): ListedJob[] {
    return Array.from(this.jobs.values()).map((j) => ({
      id: j.id,
      cron: j.cron,
      timezone: j.timezone,
      createdAt: j.createdAt,
      lastRunAt: j.lastRunAt,
      hasTask: !!j.task,
    }));
  }

  private persist(): void {
    const jobs: PersistedJob[] = Array.from(this.jobs.values()).map((j) => ({
      id: j.id,
      cron: j.cron,
      timezone: j.timezone,
      createdAt: j.createdAt.toISOString(),
      lastRunAt: j.lastRunAt ? j.lastRunAt.toISOString() : null,
    }));
    this.storage.save({ version: 1, jobs });
  }

  private scheduleNextTick(): void {
    const now = new Date();
    const next = nextMinute(now);
    const delay = Math.max(0, next.getTime() - now.getTime());
    this.timer = setTimeout(() => void this.onTick(), delay);
  }

  private async onTick(): Promise<void> {
    try {
      const now = new Date();
      const current = floorToMinute(now);
      const skew = Math.abs(now.getTime() - current.getTime());
      if (skew > this.options.tickSkewToleranceMs) {
        // If we're too skewed, reschedule quickly
        this.scheduleNextTick();
        return;
      }

      for (const j of this.jobs.values()) {
        if (!j.task) continue; // task not registered yet
        if (j.lastRunAt && j.lastRunAt.getTime() === current.getTime()) continue; // already run at this minute
        if (isDueAt(current, j.timezone, j.spec)) {
          await this.runJob(j, current);
        }
      }
    } finally {
      this.scheduleNextTick();
    }
  }

  private async catchUpAll(): Promise<void> {
    const now = new Date();
    for (const j of this.jobs.values()) {
      if (!j.task) continue;
      const from = j.lastRunAt ?? j.createdAt;
      if (from.getTime() >= now.getTime()) continue;
      let count = 0;
      for (const when of occurrencesBetween(
        from,
        now,
        j.timezone,
        j.spec,
        this.options.maxCatchUpExecutions
      )) {
        await this.runJob(j, when);
        count += 1;
      }
      if (count > 0) {
        // persisted inside runJob; nothing else needed
      }
    }
  }

  private async runJob(j: InternalJob, scheduledFor: Date): Promise<void> {
    try {
      await j.task?.();
    } catch (err) {
      console.error(
        `[scheduler] Job '${j.id}' failed at ${scheduledFor.toISOString()}:`,
        (err as Error).message
      );
    } finally {
      j.lastRunAt = scheduledFor;
      this.persist();
    }
  }
}

