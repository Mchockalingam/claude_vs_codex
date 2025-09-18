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
exports.CronUtils = void 0;
const cronParser = __importStar(require("cron-parser"));
const luxon_1 = require("luxon");
class CronUtils {
    static getNextExecution(cronExpression, timezone, fromTime) {
        const options = {
            currentDate: fromTime || new Date(),
            tz: timezone,
        };
        try {
            const interval = cronParser.parseExpression(cronExpression, options);
            return interval.next().toDate();
        }
        catch (error) {
            throw new Error(`Invalid cron expression "${cronExpression}": ${error}`);
        }
    }
    static getPreviousExecution(cronExpression, timezone, fromTime) {
        const options = {
            currentDate: fromTime || new Date(),
            tz: timezone,
        };
        try {
            const interval = cronParser.parseExpression(cronExpression, options);
            return interval.prev().toDate();
        }
        catch (error) {
            throw new Error(`Invalid cron expression "${cronExpression}": ${error}`);
        }
    }
    static getMissedExecutions(cronExpression, timezone, lastExecution, currentTime = new Date()) {
        const missedExecutions = [];
        let checkTime = new Date(lastExecution.getTime() + 1000); // Start 1 second after last execution
        while (checkTime < currentTime) {
            try {
                const nextExecution = this.getNextExecution(cronExpression, timezone, checkTime);
                if (nextExecution <= currentTime) {
                    missedExecutions.push(nextExecution);
                    checkTime = new Date(nextExecution.getTime() + 1000);
                }
                else {
                    break;
                }
            }
            catch (error) {
                break;
            }
        }
        return missedExecutions;
    }
    static isValidCronExpression(cronExpression) {
        try {
            cronParser.parseExpression(cronExpression);
            return true;
        }
        catch {
            return false;
        }
    }
    static formatDateInTimezone(date, timezone) {
        return luxon_1.DateTime.fromJSDate(date)
            .setZone(timezone)
            .toFormat('yyyy-MM-dd HH:mm:ss ZZZZ');
    }
}
exports.CronUtils = CronUtils;
//# sourceMappingURL=cron-utils.js.map