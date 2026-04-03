import { describe, expect, it } from 'vitest';

import {
  CHAT_BOOTSTRAP_MESSAGE,
  isBootstrapMessage,
  stripBootstrapMessage,
  toPersistedChatHistory,
  toVisibleChatMessages,
} from '@/lib/ai/conversation-contract';

describe('conversation contract helpers', () => {
  it('recognizes the hidden bootstrap message', () => {
    expect(
      isBootstrapMessage({ role: 'user', content: CHAT_BOOTSTRAP_MESSAGE }),
    ).toBe(true);
  });

  it('does not recognize a regular user message as bootstrap', () => {
    expect(
      isBootstrapMessage({ role: 'user', content: 'Quero conversar.' }),
    ).toBe(false);
  });

  it('does not recognize an assistant message with bootstrap content', () => {
    expect(
      isBootstrapMessage({ role: 'assistant', content: CHAT_BOOTSTRAP_MESSAGE }),
    ).toBe(false);
  });

  it('returns false for null or undefined input', () => {
    expect(isBootstrapMessage(null)).toBe(false);
    expect(isBootstrapMessage(undefined)).toBe(false);
  });

  it('returns an empty array when stripping bootstrap from empty messages', () => {
    expect(stripBootstrapMessage([])).toEqual([]);
  });

  it('passes through messages that do not start with bootstrap', () => {
    const messages = [
      { role: 'user' as const, content: 'Preciso de ajuda.' },
      { role: 'assistant' as const, content: 'Estou aqui.' },
    ];

    expect(stripBootstrapMessage(messages)).toEqual(messages);
  });

  it('removes the hidden bootstrap message from visible chat history', () => {
    expect(
      toVisibleChatMessages([
        { role: 'user', content: CHAT_BOOTSTRAP_MESSAGE },
        { role: 'assistant', content: 'Oi, estou aqui para ouvir.' },
      ]),
    ).toEqual([{ role: 'assistant', content: 'Oi, estou aqui para ouvir.' }]);
  });

  it('returns all messages as visible when there is no bootstrap', () => {
    const messages = [
      { role: 'user' as const, content: 'Oi.' },
      { role: 'assistant' as const, content: 'Olá!' },
    ];

    expect(toVisibleChatMessages(messages)).toEqual(messages);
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

  it('persists a non-bootstrap conversation that already has a real user message', () => {
    const messages = [
      { role: 'user' as const, content: 'Preciso de orientação.' },
      { role: 'assistant' as const, content: 'Pode contar.' },
    ];

    expect(toPersistedChatHistory(messages)).toEqual(messages);
  });

  it('returns empty when the only visible messages are from the assistant', () => {
    expect(
      toPersistedChatHistory([
        { role: 'user', content: CHAT_BOOTSTRAP_MESSAGE },
        { role: 'assistant', content: 'Estou aqui.' },
        { role: 'assistant', content: 'Como posso ajudar?' },
      ]),
    ).toEqual([]);
  });
});