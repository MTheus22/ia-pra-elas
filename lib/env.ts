import { z } from 'zod';

import { AIConfigError } from '@/lib/ai/errors';

const aiRuntimeEnvSchema = z.object({
  AI_PROVIDER: z.enum(['google']).default('google'),
  AI_MODEL: z.string().trim().min(1).default('gemini-2.5-flash'),
  GOOGLE_GENERATIVE_AI_API_KEY: z.string().trim().min(1),
});

export type AIRuntimeEnv = z.infer<typeof aiRuntimeEnvSchema>;

export function getAIRuntimeEnv(): AIRuntimeEnv {
  const parsed = aiRuntimeEnvSchema.safeParse({
    AI_PROVIDER: process.env.AI_PROVIDER,
    AI_MODEL: process.env.AI_MODEL,
    GOOGLE_GENERATIVE_AI_API_KEY: process.env.GOOGLE_GENERATIVE_AI_API_KEY,
  });

  if (!parsed.success) {
    throw new AIConfigError('Missing AI environment variables.');
  }

  return parsed.data;
}