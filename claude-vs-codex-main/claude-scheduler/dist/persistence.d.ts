import { JobPersistenceData } from './types';
export declare class JobPersistence {
    private filePath;
    constructor(filePath?: string);
    saveJobs(jobs: Map<string, JobPersistenceData>): Promise<void>;
    loadJobs(): Promise<Map<string, JobPersistenceData>>;
    removeJob(jobId: string): Promise<void>;
    updateJobExecution(jobId: string, lastExecution: Date, nextExecution: Date): Promise<void>;
    ensureDirectoryExists(): Promise<void>;
}
//# sourceMappingURL=persistence.d.ts.map