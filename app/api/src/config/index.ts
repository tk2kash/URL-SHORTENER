import {z} from "zod";

const envSchema = z.object({
    // Server
    PORT: z.string().default("3000").transform(Number),
    NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
    
    // Logging
    LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace']).default('info'),

    // Infrastructure
    REDIS_URL: z.string().url().default("redis://localhost:6379"),
    PROMETHEUS_URL: z.string().url().default("http://localhost:9090"),

    // App Logic
    SHORT_ID_LENGTH: z.string().default('6').transform(Number),

});

const _env = envSchema.safeParse(process.env);

if(!_env.success) {
    console.error("Invalid environment variables", _env.error.format());
    throw new Error("Invalid environment variables");
}

export const config = _env.data;