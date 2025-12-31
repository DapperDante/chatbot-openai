import "dotenv/config";

export const OPENAI = {
  API_KEY: process.env.OPENAI_API_KEY,
  MODEL: process.env.OPENAI_MODEL,
}

export const REDIS = {
  URL: process.env.REDIS_URL,
  EX: process.env.REDIS_EXPIRE_SECONDS,
} 