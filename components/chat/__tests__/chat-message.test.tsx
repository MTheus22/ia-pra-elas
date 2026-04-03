import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { ChatMessage } from '@/components/chat/chat-message';

describe('ChatMessage', () => {
  afterEach(cleanup);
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

  it('labels user messages for screen readers', () => {
    render(
      <ChatMessage message={{ role: 'user', content: 'Test' }} />,
    );
    expect(screen.getByLabelText('Sua mensagem')).toBeInTheDocument();
  });

  it('labels assistant messages for screen readers', () => {
    render(
      <ChatMessage message={{ role: 'assistant', content: 'Test' }} />,
    );
    expect(
      screen.getByLabelText('Mensagem da assistente'),
    ).toBeInTheDocument();
  });
});
