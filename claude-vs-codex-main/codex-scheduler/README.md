**Lightweight TypeScript Job Scheduler**

- Cron-style expressions (5 fields)
- Timezone-aware via IANA names (e.g., `America/New_York`)
- JSON persistence with catch-up on restart
- Clean, typed API and example jobs

Requirements: Node.js (with ICU data, typical default). No external deps.

Project structure:
- `src/cron.ts` — cron parsing and matching
- `src/timezone.ts` — timezone helpers
- `src/storage.ts` — JSON storage for jobs
- `src/scheduler.ts` — `Scheduler` implementation
- `src/example.ts` — two sample jobs

Usage:
1) Review `tsconfig.json` and compile with your local TypeScript (`tsc`) or run with `ts-node` if available.
2) Run the example (pseudo):
   - `npx tsc` (or your `tsc`)
   - `node dist/example.js`

API:
- `interface Job { id: string; cron: string; timezone: string; task: () => Promise<void>; }`
- `scheduler.addJob(job: Job)` — add a new job and persist it
- `scheduler.removeJob(id: string)` — remove a job and persist
- `scheduler.listJobs()` — list current jobs with metadata
- `scheduler.registerTask(id: string, task)` — attach a runtime task to a persisted job
- `scheduler.start()` / `scheduler.stop()` — control the scheduler

Cron details:
- Fields: minute (0-59), hour (0-23), day-of-month (1-31), month (1-12 or names), day-of-week (0-6 or names, Sun=0)
- Supports `*`, lists (e.g., `1,15,30`), ranges (e.g., `1-5`), and steps (e.g., `*/5`, `1-10/2`)
- DOM and DOW follow standard crontab OR semantics when both are specified

Timezone behavior:
- Matching occurs by evaluating the UTC clock against local wall-clock fields in each job’s timezone using `Intl.DateTimeFormat`
- DST is handled by the platform ICU data; evaluation happens at minute resolution

Persistence and catch-up:
- Jobs persist to `./data/scheduler.json`
- On startup, the scheduler finds missed run times (up to `maxCatchUpExecutions`, default 1000) and executes tasks in order
- Tasks are not serialized; re-bind with `registerTask` or `addJob`

Notes:
- If you remove `dist/` or run without compiling, ensure your environment has TypeScript tooling.
- Adjust catch-up cap via the `Scheduler` constructor options if needed.

