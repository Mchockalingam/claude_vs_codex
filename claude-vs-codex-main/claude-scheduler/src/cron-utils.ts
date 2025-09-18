import * as cronParser from 'cron-parser';
import { DateTime } from 'luxon';

export class CronUtils {
  static getNextExecution(cronExpression: string, timezone: string, fromTime?: Date): Date {
    const options: cronParser.ParserOptions = {
      currentDate: fromTime || new Date(),
      tz: timezone,
    };

    try {
      const interval = cronParser.parseExpression(cronExpression, options);
      return interval.next().toDate();
    } catch (error) {
      throw new Error(`Invalid cron expression "${cronExpression}": ${error}`);
    }
  }

  static getPreviousExecution(cronExpression: string, timezone: string, fromTime?: Date): Date {
    const options: cronParser.ParserOptions = {
      currentDate: fromTime || new Date(),
      tz: timezone,
    };

    try {
      const interval = cronParser.parseExpression(cronExpression, options);
      return interval.prev().toDate();
    } catch (error) {
      throw new Error(`Invalid cron expression "${cronExpression}": ${error}`);
    }
  }

  static getMissedExecutions(
    cronExpression: string,
    timezone: string,
    lastExecution: Date,
    currentTime: Date = new Date()
  ): Date[] {
    const missedExecutions: Date[] = [];
    let checkTime = new Date(lastExecution.getTime() + 1000); // Start 1 second after last execution

    while (checkTime < currentTime) {
      try {
        const nextExecution = this.getNextExecution(cronExpression, timezone, checkTime);
        
        if (nextExecution <= currentTime) {
          missedExecutions.push(nextExecution);
          checkTime = new Date(nextExecution.getTime() + 1000);
        } else {
          break;
        }
      } catch (error) {
        break;
      }
    }

    return missedExecutions;
  }

  static isValidCronExpression(cronExpression: string): boolean {
    try {
      cronParser.parseExpression(cronExpression);
      return true;
    } catch {
      return false;
    }
  }

  static formatDateInTimezone(date: Date, timezone: string): string {
    return DateTime.fromJSDate(date)
      .setZone(timezone)
      .toFormat('yyyy-MM-dd HH:mm:ss ZZZZ');
  }
}