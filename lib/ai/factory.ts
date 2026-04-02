import type { ChatProvider } from '@/lib/ai/provider';
import { GoogleChatProvider } from '@/lib/ai/providers/google';
import { getAIRuntimeEnv } from '@/lib/env';

export function createChatProvider(): ChatProvider {
  const env = getAIRuntimeEnv();

  switch (env.AI_PROVIDER) {
    case 'google':
      return new GoogleChatProvider({
        apiKey: env.GOOGLE_GENERATIVE_AI_API_KEY,
        model: env.AI_MODEL,
      });
  }
}