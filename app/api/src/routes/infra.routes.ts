import { FastifyInstance } from 'fastify';
import { register } from 'prom-client';
import { redis } from '../services/url.service';

export async function infraRoutes(fastify: FastifyInstance) {
    // Health Check
    fastify.get('/healthz', async () => ({ status: 'UP' }));

    fastify.get('/readyz', async (_req, res) => {
        const status = await redis.ping();
        return status === 'PONG'
            ?{status: 'READY'}
            : res.status(503).send({status: 'NOT READY'});
    });

    // Metrics for Prometheus
    fastify.get('/metrics', async (_req, res) => {
        res.header('Content-Type', register.contentType);
        return register.metrics();
    });
}
