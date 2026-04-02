import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ChatMessage } from '@/components/chat/chat-message';

describe('ChatMessage', () => {
  it('renders user message content', () => {
    render(
      <ChatMessage message={{ role: 'user', content: 'Olá, preciso de ajuda' }} />,
    );
    expect(screen.getByText('Olá, preciso de ajuda')).toBeInTheDocument();
  });

  it('renders assistant message content', () => {
    render(
      <ChatMessage
        message={{ role: 'assistant', content: 'Estou aqui para ouvir você' }}
      />,
    );
    expect(
      screen.getByText('Estou aqui para ouvir você'),
    ).toBeInTheDocument();
  });

  it('aligns user messages to the right', () => {
    const { container } = render(
      <ChatMessage message={{ role: 'user', content: 'Test' }} />,
    );
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper.className).toContain('justify-end');
  });

  it('aligns assistant messages to the left', () => {
    const { container } = render(
      <ChatMessage message={{ role: 'assistant', content: 'Test' }} />,
    );
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper.className).toContain('justify-start');
  });
});
