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
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.JobPersistence = void 0;
const fs = __importStar(require("fs/promises"));
const path = __importStar(require("path"));
class JobPersistence {
    filePath;
    constructor(filePath = './jobs.json') {
        this.filePath = path.resolve(filePath);
    }
    async saveJobs(jobs) {
        try {
            const jobsArray = Array.from(jobs.entries()).map(([id, data]) => ({
                ...data,
                id,
            }));
            const jsonData = JSON.stringify(jobsArray, null, 2);
            await fs.writeFile(this.filePath, jsonData, 'utf8');
        }
        catch (error) {
            console.error('Failed to save jobs to persistence file:', error);
            throw new Error(`Failed to save jobs: ${error}`);
        }
    }
    async loadJobs() {
        try {
            const data = await fs.readFile(this.filePath, 'utf8');
            const jobsArray = JSON.parse(data);
            const jobsMap = new Map();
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
        }
        catch (error) {
            if (error.code === 'ENOENT') {
                // File doesn't exist, return empty map
                return new Map();
            }
            console.error('Failed to load jobs from persistence file:', error);
            throw new Error(`Failed to load jobs: ${error}`);
        }
    }
    async removeJob(jobId) {
        try {
            const jobs = await this.loadJobs();
            jobs.delete(jobId);
            await this.saveJobs(jobs);
        }
        catch (error) {
            console.error(`Failed to remove job ${jobId} from persistence:`, error);
            throw error;
        }
    }
    async updateJobExecution(jobId, lastExecution, nextExecution) {
        try {
            const jobs = await this.loadJobs();
            const jobData = jobs.get(jobId);
            if (jobData) {
                jobData.lastExecution = lastExecution;
                jobData.nextExecution = nextExecution;
                await this.saveJobs(jobs);
            }
        }
        catch (error) {
            console.error(`Failed to update job execution for ${jobId}:`, error);
            throw error;
        }
    }
    async ensureDirectoryExists() {
        try {
            const dir = path.dirname(this.filePath);
            await fs.mkdir(dir, { recursive: true });
        }
        catch (error) {
            console.error('Failed to create persistence directory:', error);
            throw error;
        }
    }
}
exports.JobPersistence = JobPersistence;
//# sourceMappingURL=persistence.js.map