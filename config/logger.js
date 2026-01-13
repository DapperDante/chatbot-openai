import { createLogger, transports, format } from "winston";

const createBaseLogger = (level, filename) => createLogger({
  level,
  format: format.combine(
    format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    format.printf(info => {
      return `${info.timestamp} ${info.message}`
    })
  ),
  transports: [
    new transports.Console({
      format: format.combine(
        format.printf(info => {
          return `${info.message}`;
        })
      )
    }),
    new transports.File({ filename: `logs/${filename}` }),
  ]
});

export const loggerSystemError = createBaseLogger('error', 'system-error.log');

export const loggerTokenUsage = createBaseLogger('info', 'token-usage.log');
