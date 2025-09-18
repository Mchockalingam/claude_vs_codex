import * as fs from 'fs/promises';
import * as path from 'path';
import { JobPersistenceData } from './types';

export class JobPersistence {
  private filePath: string;

  constructor(filePath: string = './jobs.json') {
    this.filePath = path.resolve(filePath);
  }

  async saveJobs(jobs: Map<string, JobPersistenceData>): Promise<void> {
    try {
      const jobsArray = Array.from(jobs.entries()).map(([id, data]) => ({
        ...data,
        id,
      }));

      const jsonData = JSON.stringify(jobsArray, null, 2);
      await fs.writeFile(this.filePath, jsonData, 'utf8');
    } catch (error) {
      console.error('Failed to save jobs to persistence file:', error);
      throw new Error(`Failed to save jobs: ${error}`);
    }
  }

  async loadJobs(): Promise<Map<string, JobPersistenceData>> {
    try {
      const data = await fs.readFile(this.filePath, 'utf8');
      const jobsArray = JSON.parse(data) as (JobPersistenceData & { id: string })[];
      
      const jobsMap = new Map<string, JobPersistenceData>();
      
      for (const jobData of jobsArray) {
        const { id, ...persistenceData } = jobData;
        
        // Convert date strings back to Date objects
        if (persistenceData.lastExecution) {
          persistenceData.lastExecution = new Date(persistenceData.lastExecution);
        }
        if (persistenceData.nextExecution) {
          persistenceData.nextExecution = new Date(persistenceData.nextExecution);
        }
        if (persistenceData.created) {
          persistenceData.created = new Date(persistenceData.created);
        }
        
        jobsMap.set(id, { ...persistenceData, id });
      }
      
      return jobsMap;
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
        // File doesn't exist, return empty map
        return new Map();
      }
      
      console.error('Failed to load jobs from persistence file:', error);
      throw new Error(`Failed to load jobs: ${error}`);
    }
  }

  async removeJob(jobId: string): Promise<void> {
    try {
      const jobs = await this.loadJobs();
      jobs.delete(jobId);
      await this.saveJobs(jobs);
    } catch (error) {
      console.error(`Failed to remove job ${jobId} from persistence:`, error);
      throw error;
    }
  }

  async updateJobExecution(jobId: string, lastExecution: Date, nextExecution: Date): Promise<void> {
    try {
      const jobs = await this.loadJobs();
      const jobData = jobs.get(jobId);
      
      if (jobData) {
        jobData.lastExecution = lastExecution;
        jobData.nextExecution = nextExecution;
        await this.saveJobs(jobs);
      }
    } catch (error) {
      console.error(`Failed to update job execution for ${jobId}:`, error);
      throw error;
    }
  }

  async ensureDirectoryExists(): Promise<void> {
    try {
      const dir = path.dirname(this.filePath);
      await fs.mkdir(dir, { recursive: true });
    } catch (error) {
      console.error('Failed to create persistence directory:', error);
      throw error;
    }
  }
}