import { Scheduler } from "./scheduler";

async function main() {
  const scheduler = new Scheduler("./data/scheduler.json", {
    maxCatchUpExecutions: 500,
  });

  // Example tasks
  const helloTaskNy = async () => {
    console.log(`[example] Hello World from New York @ ${new Date().toISOString()}`);
  };
  const helloTaskIn = async () => {
    console.log(`[example] Hello World from Kolkata @ ${new Date().toISOString()}`);
  };

  // Register tasks (helps when reloading from persistence)
  scheduler.registerTask("hello-ny", helloTaskNy);
  scheduler.registerTask("hello-in", helloTaskIn);

  // Add jobs (idempotent across restarts thanks to persistence)
  try {
    scheduler.addJob({
      id: "hello-ny",
      cron: "0 9 * * *", // 9:00 every day
      timezone: "America/New_York",
      task: helloTaskNy,
    });
  } catch {}

  try {
    scheduler.addJob({
      id: "hello-in",
      cron: "0 9 * * *", // 9:00 every day
      timezone: "Asia/Kolkata",
      task: helloTaskIn,
    });
  } catch {}

  // Start the scheduler
  scheduler.start();

  // Introspect current jobs
  console.log("[example] Jobs:", scheduler.listJobs());
}

void main();

