import { JobScheduler } from './scheduler';
import { Job } from './types';

async function createExampleJobs(scheduler: JobScheduler): Promise<void> {
  // Example 1: Daily "Hello World" at 9 AM in New York timezone
  const nyJob: Job = {
    id: 'hello-world-ny',
    cron: '0 9 * * *', // Every day at 9:00 AM
    timezone: 'America/New_York',
    task: async () => {
      console.log('🌅 Hello World from New York! (9 AM Eastern Time)');
    }
  };

  // Example 2: Daily "Hello World" at 9 AM in Kolkata timezone
  const kolkataJob: Job = {
    id: 'hello-world-kolkata',
    cron: '0 9 * * *', // Every day at 9:00 AM
    timezone: 'Asia/Kolkata',
    task: async () => {
      console.log('🌅 Hello World from Kolkata! (9 AM Indian Standard Time)');
    }
  };

  // Example 3: Every Monday at 9 AM in UTC (as requested in requirements)
  const mondayJob: Job = {
    id: 'monday-reminder',
    cron: '0 9 * * 1', // Every Monday at 9:00 AM
    timezone: 'UTC',
    task: async () => {
      console.log('📅 Monday reminder: Start of a new week! (9 AM UTC)');
    }
  };

  // Example 4: Every 30 seconds for testing (remove in production)
  const testJob: Job = {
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

async function demonstrateSchedulerFeatures(scheduler: JobScheduler): Promise<void> {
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

async function main(): Promise<void> {
  console.log('🚀 Starting Claude Scheduler Demo\n');

  const scheduler = new JobScheduler({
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
    await new Promise(() => {}); // Run indefinitely

  } catch (error) {
    console.error('❌ Error running scheduler:', error);
    await scheduler.stop();
    process.exit(1);
  }
}

// Export for library usage
export { JobScheduler } from './scheduler';
export * from './types';
export { CronUtils } from './cron-utils';

// Run demo if this file is executed directly
if (require.main === module) {
  main().catch((error) => {
    console.error('❌ Unhandled error:', error);
    process.exit(1);
  });
}