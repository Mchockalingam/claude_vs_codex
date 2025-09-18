"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CronUtils = exports.JobScheduler = void 0;
const scheduler_1 = require("./scheduler");
async function createExampleJobs(scheduler) {
    // Example 1: Daily "Hello World" at 9 AM in New York timezone
    const nyJob = {
        id: 'hello-world-ny',
        cron: '0 9 * * *', // Every day at 9:00 AM
        timezone: 'America/New_York',
        task: async () => {
            console.log('🌅 Hello World from New York! (9 AM Eastern Time)');
        }
    };
    // Example 2: Daily "Hello World" at 9 AM in Kolkata timezone
    const kolkataJob = {
        id: 'hello-world-kolkata',
        cron: '0 9 * * *', // Every day at 9:00 AM
        timezone: 'Asia/Kolkata',
        task: async () => {
            console.log('🌅 Hello World from Kolkata! (9 AM Indian Standard Time)');
        }
    };
    // Example 3: Every Monday at 9 AM in UTC (as requested in requirements)
    const mondayJob = {
        id: 'monday-reminder',
        cron: '0 9 * * 1', // Every Monday at 9:00 AM
        timezone: 'UTC',
        task: async () => {
            console.log('📅 Monday reminder: Start of a new week! (9 AM UTC)');
        }
    };
    // Example 4: Every 30 seconds for testing (remove in production)
    const testJob = {
        id: 'test-frequent',
        cron: '*/30 * * * * *', // Every 30 seconds
        timezone: 'America/New_York',
        task: async () => {
            const now = new Date();
            console.log(`⏰ Test job executed at ${now.toISOString()}`);
        }
    };
    // Add all jobs to the scheduler
    scheduler.addJob(nyJob);
    scheduler.addJob(kolkataJob);
    scheduler.addJob(mondayJob);
    scheduler.addJob(testJob);
    console.log('\n📋 Added example jobs:');
    console.log('1. Daily "Hello World" at 9 AM Eastern Time (New York)');
    console.log('2. Daily "Hello World" at 9 AM Indian Standard Time (Kolkata)');
    console.log('3. Weekly reminder every Monday at 9 AM UTC');
    console.log('4. Test job every 30 seconds (for demonstration)\n');
}
async function demonstrateSchedulerFeatures(scheduler) {
    console.log('🔍 Demonstrating scheduler features:\n');
    // List all jobs
    console.log('📝 Current jobs:');
    const jobs = scheduler.listJobs();
    jobs.forEach((job) => {
        const status = scheduler.getJobStatus(job.id);
        console.log(`  - ${job.id}: ${job.cron} (${job.timezone})`);
        if (status.nextExecution) {
            console.log(`    Next execution: ${status.nextExecution.toISOString()}`);
        }
    });
    console.log();
    // Wait a bit to see some executions
    console.log('⏳ Waiting 65 seconds to see job executions...\n');
    await new Promise(resolve => setTimeout(resolve, 65000));
    // Demonstrate job removal
    console.log('🗑️  Removing test job...');
    const removed = scheduler.removeJob('test-frequent');
    console.log(`Test job removed: ${removed}\n`);
    // Show remaining jobs
    console.log('📝 Remaining jobs after removal:');
    const remainingJobs = scheduler.listJobs();
    remainingJobs.forEach((job) => {
        console.log(`  - ${job.id}: ${job.cron} (${job.timezone})`);
    });
    console.log();
}
async function main() {
    console.log('🚀 Starting Claude Scheduler Demo\n');
    const scheduler = new scheduler_1.JobScheduler({
        persistenceFile: './demo-jobs.json',
        checkInterval: 60000, // Check every minute
        maxMissedJobs: 50,
    });
    try {
        // Start the scheduler
        await scheduler.start();
        // Add example jobs
        await createExampleJobs(scheduler);
        // Demonstrate features
        await demonstrateSchedulerFeatures(scheduler);
        // Keep running to show scheduled executions
        console.log('🔄 Scheduler is running. Press Ctrl+C to stop...\n');
        // Setup graceful shutdown
        process.on('SIGINT', async () => {
            console.log('\n\n🛑 Shutting down gracefully...');
            await scheduler.stop();
            process.exit(0);
        });
        process.on('SIGTERM', async () => {
            console.log('\n\n🛑 Shutting down gracefully...');
            await scheduler.stop();
            process.exit(0);
        });
        // Keep the process alive
        await new Promise(() => { }); // Run indefinitely
    }
    catch (error) {
        console.error('❌ Error running scheduler:', error);
        await scheduler.stop();
        process.exit(1);
    }
}
// Export for library usage
var scheduler_2 = require("./scheduler");
Object.defineProperty(exports, "JobScheduler", { enumerable: true, get: function () { return scheduler_2.JobScheduler; } });
__exportStar(require("./types"), exports);
var cron_utils_1 = require("./cron-utils");
Object.defineProperty(exports, "CronUtils", { enumerable: true, get: function () { return cron_utils_1.CronUtils; } });
// Run demo if this file is executed directly
if (require.main === module) {
    main().catch((error) => {
        console.error('❌ Unhandled error:', error);
        process.exit(1);
    });
}
//# sourceMappingURL=index.js.map