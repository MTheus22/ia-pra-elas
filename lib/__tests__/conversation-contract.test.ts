import { describe, expect, it } from 'vitest';

import {
  CHAT_BOOTSTRAP_MESSAGE,
  isBootstrapMessage,
  toPersistedChatHistory,
  toVisibleChatMessages,
} from '@/lib/ai/conversation-contract';

describe('conversation contract helpers', () => {
  it('recognizes the hidden bootstrap message', () => {
    expect(
      isBootstrapMessage({ role: 'user', content: CHAT_BOOTSTRAP_MESSAGE }),
    ).toBe(true);
  });

  it('removes the hidden bootstrap message from visible chat history', () => {
    expect(
      toVisibleChatMessages([
        { role: 'user', content: CHAT_BOOTSTRAP_MESSAGE },
        { role: 'assistant', content: 'Oi, estou aqui para ouvir.' },
      ]),
    ).toEqual([{ role: 'assistant', content: 'Oi, estou aqui para ouvir.' }]);
  });

  it('does not persist a conversation without a real user message', () => {
    expect(
      toPersistedChatHistory([
        { role: 'user', content: CHAT_BOOTSTRAP_MESSAGE },
        { role: 'assistant', content: 'Oi, estou aqui para ouvir.' },
      ]),
    ).toEqual([]);
  });

  it('persists only the visible conversation once the user replies for real', () => {
    expect(
      toPersistedChatHistory([
        { role: 'user', content: CHAT_BOOTSTRAP_MESSAGE },
        { role: 'assistant', content: 'Oi, estou aqui para ouvir.' },
        { role: 'user', content: 'Quero entender se isso é normal.' },
        { role: 'assistant', content: 'Podemos olhar isso juntas.' },
      ]),
    ).toEqual([
      { role: 'assistant', content: 'Oi, estou aqui para ouvir.' },
      { role: 'user', content: 'Quero entender se isso é normal.' },
      { role: 'assistant', content: 'Podemos olhar isso juntas.' },
    ]);
  });
});