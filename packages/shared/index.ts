import { z } from 'zod';

// This is the single source of truth for a URL
export const CreateUrlSchema = z.object({
  url: z.string().url("That doesn't look like a valid URL."),
  customSlug: z.string().min(3).max(10).optional(),
});

// Extract the Type so the Frontend knows exactly what to send
export type CreateUrlInput = z.infer<typeof CreateUrlSchema>;