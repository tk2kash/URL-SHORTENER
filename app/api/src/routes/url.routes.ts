import { FastifyInstance } from 'fastify';
import { urlService } from '../services/url.service';
import { z } from 'zod';
import { CreateUrlSchema } from '@project/shared';

export async function urlRoutes(fastify: FastifyInstance) {
  // Logic: Shorten
  fastify.post('/shorten', async (req, res) => {
  const result = CreateUrlSchema.safeParse(req.body);
    
    if (!result.success) {
      return res.status(400).send({ 
        error: "Invalid Data", 
        details: result.error.format() 
      });
    }

    const { url, customSlug } = result.data;
    const id = await urlService.shorten(url, customSlug);
    return { short_url: `${req.protocol}://${req.hostname}/${id}`, id };
  });

  // Logic: Redirect
  fastify.get('/:id', async (req, res) => {
    const { id } = req.params as { id: string };
    const url = await urlService.resolve(id);

    if (!url) return res.status(404).send({ error: 'Link expired or not found' });
    return res.redirect(url, 302);
  });
}
