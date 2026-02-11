import Fastify from "fastify";
import { config } from "./config";
import Redis from "ioredis";
import {collectDefaultMetrics } from "prom-client";
import { urlRoutes } from "./routes/url.routes";
import { infraRoutes } from "./routes/infra.routes";


export const fastify = Fastify({
    logger: { 
        level: config.LOG_LEVEL,
        transport: config.NODE_ENV === "development" ? {
            target: 'pino-pretty',
            options: {
                translateTime: 'HH:MM:ss Z',
                ignore: 'pid,hostname',
                colorize: true
            }
        } : undefined
    }
});

export const redis = new Redis(config.REDIS_URL);

// Standardised Metrics
collectDefaultMetrics({ prefix: 'url_shortener_' });

// Register Routes
fastify.register(infraRoutes);
fastify.register(urlRoutes);

// Graceful Shutdown
const signals: NodeJS.Signals[] = ['SIGINT', 'SIGTERM'];
signals.forEach((signal) => {
  process.on(signal, async () => {
    fastify.log.info(`Received ${signal}, closing server...`);
    await fastify.close();
    await redis.quit();
    process.exit(0);
  });
});

fastify.listen({ port: config.PORT, host: '0.0.0.0' });
