export interface Job {
    id: string;
    cron: string;
    timezone: string;
    task: () => Promise<void>;
}
export interface JobExecution {
    jobId: string;
    scheduledTime: Date;
    executedTime?: Date;
    success?: boolean;
    error?: string;
}
export interface JobPersistenceData {
    id: string;
    cron: string;
    timezone: string;
    lastExecution?: Date;
    nextExecution?: Date;
    created: Date;
}
export interface SchedulerConfig {
    persistenceFile?: string;
    checkInterval?: number;
    maxMissedJobs?: number;
}
//# sourceMappingURL=types.d.ts.map