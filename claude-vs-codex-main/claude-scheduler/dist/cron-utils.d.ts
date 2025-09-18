export declare class CronUtils {
    static getNextExecution(cronExpression: string, timezone: string, fromTime?: Date): Date;
    static getPreviousExecution(cronExpression: string, timezone: string, fromTime?: Date): Date;
    static getMissedExecutions(cronExpression: string, timezone: string, lastExecution: Date, currentTime?: Date): Date[];
    static isValidCronExpression(cronExpression: string): boolean;
    static formatDateInTimezone(date: Date, timezone: string): string;
}
//# sourceMappingURL=cron-utils.d.ts.map