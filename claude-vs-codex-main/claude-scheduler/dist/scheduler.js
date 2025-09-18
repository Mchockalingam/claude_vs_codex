"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JobScheduler = void 0;
const cron_utils_1 = require("./cron-utils");
const persistence_1 = require("./persistence");
class JobScheduler {
    jobs = new Map();
    jobData = new Map();
    timers = new Map();
    persistence;
    config;
    isRunning = false;
    constructor(config = {}) {
        this.config = {
            persistenceFile: config.persistenceFile || './jobs.json',
            checkInterval: config.checkInterval || 60000, // 1 minute
            maxMissedJobs: config.maxMissedJobs || 100,
        };
        this.persistence = new persistence_1.JobPersistence(this.config.persistenceFile);
    }
    async start() {
        if (this.isRunning) {
            console.warn('Scheduler is already running');
            return;
        }
        console.log('Starting job scheduler...');
        this.isRunning = true;
        await this.persistence.ensureDirectoryExists();
        await this.loadPersistedJobs();
        await this.processMissedJobs();
        this.scheduleAllJobs();
        console.log(`Scheduler started with ${this.jobs.size} jobs`);
    }
    async stop() {
        if (!this.isRunning) {
            console.warn('Scheduler is not running');
            return;
        }
        console.log('Stopping job scheduler...');
        this.isRunning = false;
        // Clear all timers
        for (const timer of this.timers.values()) {
            clearTimeout(timer);
        }
        this.timers.clear();
        // Save current state
        await this.persistence.saveJobs(this.jobData);
        console.log('Scheduler stopped');
    }
    addJob(job) {
        if (!cron_utils_1.CronUtils.isValidCronExpression(job.cron)) {
            throw new Error(`Invalid cron expression: ${job.cron}`);
        }
        if (this.jobs.has(job.id)) {
            throw new Error(`Job with id "${job.id}" already exists`);
        }
        const now = new Date();
        const nextExecution = cron_utils_1.CronUtils.getNextExecution(job.cron, job.timezone, now);
        // Store job and its persistence data
        this.jobs.set(job.id, job);
        this.jobData.set(job.id, {
            id: job.id,
            cron: job.cron,
            timezone: job.timezone,
            nextExecution,
            created: now,
        });
        // Schedule the job if scheduler is running
        if (this.isRunning) {
            this.scheduleJob(job.id);
        }
        // Persist to disk
        this.persistence.saveJobs(this.jobData).catch(error => {
            console.error(`Failed to persist job ${job.id}:`, error);
        });
        console.log(`Job "${job.id}" added, next execution: ${cron_utils_1.CronUtils.formatDateInTimezone(nextExecution, job.timezone)}`);
    }
    removeJob(id) {
        const job = this.jobs.get(id);
        if (!job) {
            return false;
        }
        // Clear the timer
        const timer = this.timers.get(id);
        if (timer) {
            clearTimeout(timer);
            this.timers.delete(id);
        }
        // Remove from memory
        this.jobs.delete(id);
        this.jobData.delete(id);
        // Remove from persistence
        this.persistence.removeJob(id).catch(error => {
            console.error(`Failed to remove job ${id} from persistence:`, error);
        });
        console.log(`Job "${id}" removed`);
        return true;
    }
    listJobs() {
        return Array.from(this.jobs.values());
    }
    getJobStatus(id) {
        const job = this.jobs.get(id);
        const data = this.jobData.get(id);
        if (!job || !data) {
            return { exists: false };
        }
        return {
            exists: true,
            nextExecution: data.nextExecution,
            lastExecution: data.lastExecution,
            timezone: data.timezone,
        };
    }
    async loadPersistedJobs() {
        try {
            this.jobData = await this.persistence.loadJobs();
            console.log(`Loaded ${this.jobData.size} persisted jobs`);
        }
        catch (error) {
            console.error('Failed to load persisted jobs:', error);
            this.jobData = new Map();
        }
    }
    async processMissedJobs() {
        const now = new Date();
        const missedExecutions = [];
        for (const [jobId, data] of this.jobData.entries()) {
            if (!data.lastExecution) {
                // New job, no missed executions
                continue;
            }
            try {
                const missed = cron_utils_1.CronUtils.getMissedExecutions(data.cron, data.timezone, data.lastExecution, now);
                // Limit the number of missed executions to prevent overwhelming the system
                const limitedMissed = missed.slice(-this.config.maxMissedJobs);
                for (const missedTime of limitedMissed) {
                    missedExecutions.push({
                        jobId,
                        scheduledTime: missedTime,
                    });
                }
                if (missed.length > 0) {
                    console.log(`Found ${missed.length} missed executions for job "${jobId}"`);
                }
            }
            catch (error) {
                console.error(`Failed to calculate missed executions for job ${jobId}:`, error);
            }
        }
        // Execute missed jobs
        if (missedExecutions.length > 0) {
            console.log(`Executing ${missedExecutions.length} missed job executions...`);
            await this.executeMissedJobs(missedExecutions);
        }
    }
    async executeMissedJobs(missedExecutions) {
        const executionPromises = missedExecutions.map(async (execution) => {
            const job = this.jobs.get(execution.jobId);
            if (!job) {
                console.warn(`Job ${execution.jobId} not found for missed execution`);
                return;
            }
            try {
                console.log(`Executing missed job "${execution.jobId}" (scheduled for ${execution.scheduledTime})`);
                await job.task();
                // Update last execution time
                const data = this.jobData.get(execution.jobId);
                if (data) {
                    data.lastExecution = execution.scheduledTime;
                }
            }
            catch (error) {
                console.error(`Failed to execute missed job "${execution.jobId}":`, error);
            }
        });
        await Promise.all(executionPromises);
    }
    scheduleAllJobs() {
        for (const jobId of this.jobs.keys()) {
            this.scheduleJob(jobId);
        }
    }
    scheduleJob(jobId) {
        const job = this.jobs.get(jobId);
        const data = this.jobData.get(jobId);
        if (!job || !data) {
            console.error(`Job or data not found for ${jobId}`);
            return;
        }
        // Clear existing timer
        const existingTimer = this.timers.get(jobId);
        if (existingTimer) {
            clearTimeout(existingTimer);
        }
        const now = new Date();
        const nextExecution = data.nextExecution || cron_utils_1.CronUtils.getNextExecution(job.cron, job.timezone, now);
        const delay = Math.max(0, nextExecution.getTime() - now.getTime());
        const timer = setTimeout(async () => {
            await this.executeJob(jobId);
        }, delay);
        this.timers.set(jobId, timer);
        // Update next execution time
        data.nextExecution = nextExecution;
        console.log(`Scheduled job "${jobId}" to run in ${Math.round(delay / 1000)}s at ${cron_utils_1.CronUtils.formatDateInTimezone(nextExecution, job.timezone)}`);
    }
    async executeJob(jobId) {
        const job = this.jobs.get(jobId);
        const data = this.jobData.get(jobId);
        if (!job || !data) {
            console.error(`Job or data not found for execution: ${jobId}`);
            return;
        }
        const executionTime = new Date();
        console.log(`Executing job "${jobId}" at ${cron_utils_1.CronUtils.formatDateInTimezone(executionTime, job.timezone)}`);
        try {
            await job.task();
            console.log(`Job "${jobId}" completed successfully`);
        }
        catch (error) {
            console.error(`Job "${jobId}" failed:`, error);
        }
        // Update execution times
        const nextExecution = cron_utils_1.CronUtils.getNextExecution(job.cron, job.timezone, executionTime);
        data.lastExecution = executionTime;
        data.nextExecution = nextExecution;
        // Persist the updated execution times
        this.persistence.updateJobExecution(jobId, executionTime, nextExecution).catch(error => {
            console.error(`Failed to update execution times for job ${jobId}:`, error);
        });
        // Schedule next execution
        this.scheduleJob(jobId);
    }
}
exports.JobScheduler = JobScheduler;
//# sourceMappingURL=scheduler.js.map