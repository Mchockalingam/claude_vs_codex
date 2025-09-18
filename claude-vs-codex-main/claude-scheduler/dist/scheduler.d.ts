import { Job, SchedulerConfig } from './types';
export declare class JobScheduler {
    private jobs;
    private jobData;
    private timers;
    private persistence;
    private config;
    private isRunning;
    constructor(config?: SchedulerConfig);
    start(): Promise<void>;
    stop(): Promise<void>;
    addJob(job: Job): void;
    removeJob(id: string): boolean;
    listJobs(): Job[];
    getJobStatus(id: string): {
        exists: boolean;
        nextExecution?: Date;
        lastExecution?: Date;
        timezone?: string;
    };
    private loadPersistedJobs;
    private processMissedJobs;
    private executeMissedJobs;
    private scheduleAllJobs;
    private scheduleJob;
    private executeJob;
}
//# sourceMappingURL=scheduler.d.ts.map