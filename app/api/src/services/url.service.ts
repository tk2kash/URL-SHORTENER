import Redis from 'ioredis';
import { nanoid } from 'nanoid';
import { config } from '../config';

// Initialise Redis here
export const redis = new Redis(config.REDIS_URL);

export const urlService = {
  /**
   * Shortens a URL, using a custom slug if provided, 
   * otherwise generating a random ID.
   */
  async shorten(url: string, customSlug?: string): Promise<string> {

    const id = customSlug || nanoid(config.SHORT_ID_LENGTH);

    if (customSlug) {
      const existing = await redis.get(`url:${id}`);
      if (existing) {
        throw new Error('This custom alias is already taken.');
      }
    }

    await redis.set(`url:${id}`, url, 'EX', 86400); 
    
    return id;
  },

  /**
   * Retrieves the original URL from Redis.
   */
  async resolve(id: string): Promise<string | null> {
    return await redis.get(`url:${id}`);
  }
};