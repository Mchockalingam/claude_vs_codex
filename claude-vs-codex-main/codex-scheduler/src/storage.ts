import { existsSync, mkdirSync, readFileSync, writeFileSync } from "fs";
import { dirname } from "path";
import { PersistedJob } from "./types";

export interface StorageSnapshot {
  version: number;
  jobs: PersistedJob[];
}

export class JsonStorage {
  private readonly path: string;

  constructor(path: string) {
    this.path = path;
  }

  load(): StorageSnapshot {
    try {
      if (!existsSync(this.path)) {
        return { version: 1, jobs: [] };
      }
      const raw = readFileSync(this.path, "utf8");
      const data = JSON.parse(raw) as StorageSnapshot;
      if (!data.version || !Array.isArray(data.jobs)) {
        throw new Error("Invalid storage format");
      }
      return data;
    } catch (err) {
      throw new Error(`Failed to load storage: ${(err as Error).message}`);
    }
  }

  save(snapshot: StorageSnapshot): void {
    try {
      const dir = dirname(this.path);
      if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
      const tempPath = this.path + ".tmp";
      writeFileSync(tempPath, JSON.stringify(snapshot, null, 2), "utf8");
      // Atomic-ish replace
      writeFileSync(this.path, readFileSync(tempPath));
    } catch (err) {
      throw new Error(`Failed to save storage: ${(err as Error).message}`);
    }
  }
}

