import { createLogger, transports, format } from "winston";
import { PROYECT } from "./env.js";

const createBaseLogger = (level, filename) => {
	const logger = createLogger({
		level,
		format: format.combine(
			format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
			format.printf(info => {
				return `${info.timestamp} ${info.message}`;
			})
		),
	});
	if (PROYECT.ENV !== "production")
		logger.add(
			new transports.Console({
				format: format.combine(
					format.printf(info => {
						return `${info.message}`;
					})
				),
			})
		);
	if (PROYECT.ENV !== "development")
		logger.add(new transports.File({ filename: `${PROYECT.PATH_VOLUME}/logs/${filename}` }));
	return logger;
};

export const loggerSystemError = createBaseLogger("error", "system-error.log");

export const loggerTokenUsage = createBaseLogger("info", "token-usage.log");
