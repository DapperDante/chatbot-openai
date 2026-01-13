import "dotenv/config";

export const OPENAI = {
	API_KEY: process.env.OPENAI_API_KEY || '',
	MODEL: process.env.OPENAI_MODEL || '',
	TOKEN_LIMIT_INPUT: Number(process.env.TOKEN_LIMIT) || 100,
	TOKEN_LIMIT_OUTPUT: Number(process.env.TOKEN_LIMIT_OUTPUT) || 500,
	CARACTER_LIMIT_INPUT: Number(process.env.CARACTER_LIMIT_INPUT) || 300,
};

export const REDIS = {
	URL: process.env.REDIS_URL,
	EX: Number(process.env.REDIS_EXPIRE_SECONDS) || 3600,
	HISTORY_LIMIT: Number(process.env.REDIS_HISTORY_LIMIT) || 10,
};
