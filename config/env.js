import "dotenv/config";

export const PROYECT = {
	ENV: process.env.NODE_ENV || "development",
	PUPPETEER_EXECUTABLE_PATH: process.env.PUPPETEER_EXECUTABLE_PATH || '/usr/bin/chromium',
	PATH_VOLUME: process.env.PATH_VOLUME || 'volume',
}

export const OPENAI = {
	API_KEY: process.env.OPENAI_API_KEY || '',
	MODEL: process.env.OPENAI_MODEL || '',
	TOKEN_LIMIT_INPUT: Number(process.env.TOKEN_LIMIT) || 100,
	TOKEN_LIMIT_OUTPUT: Number(process.env.TOKEN_LIMIT_OUTPUT) || 500,
	CARACTER_LIMIT_INPUT: Number(process.env.CARACTER_LIMIT_INPUT) || 300,
};

export const REDIS = {
	URL: process.env.REDIS_URL,
	EX_HISTORY: Number(process.env.REDIS_EXPIRE_SECONDS) || 3600,
	EX_RATE_LIMIT: Number(process.env.REDIS_EXPIRE_RATE_LIMIT) || 60,
	EX_BLACKLIST: Number(process.env.REDIS_EXPIRE_BLACKLIST) || 86400,
	HISTORY_LIMIT: Number(process.env.REDIS_HISTORY_LIMIT) || 10,
};