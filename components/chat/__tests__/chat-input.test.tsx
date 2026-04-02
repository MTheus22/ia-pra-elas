import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ChatInput } from '@/components/chat/chat-input';

function getTextarea(container: HTMLElement) {
  return container.querySelector('textarea')!;
}

function getForm(container: HTMLElement) {
  return container.querySelector('form')!;
}

function getSendButton() {
  return screen.getAllByRole('button', { name: /enviar mensagem/i })[0]!;
}

describe('ChatInput', () => {
  it('renders textarea and send button', () => {
    render(<ChatInput onSend={() => {}} />);
    expect(screen.getAllByPlaceholderText('Escreva sua mensagem…').length).toBeGreaterThan(0);
    expect(getSendButton()).toBeInTheDocument();
  });

  it('send button is disabled when input is empty', () => {
    render(<ChatInput onSend={() => {}} />);
    expect(getSendButton()).toBeDisabled();
  });

  it('calls onSend with trimmed content on submit', () => {
    const handleSend = vi.fn();
    const { container } = render(<ChatInput onSend={handleSend} />);

    fireEvent.change(getTextarea(container), { target: { value: '  Olá  ' } });
    fireEvent.submit(getForm(container));

    expect(handleSend).toHaveBeenCalledWith('Olá');
  });

  it('clears input after sending', () => {
    const { container } = render(<ChatInput onSend={() => {}} />);

    const textarea = getTextarea(container);
    fireEvent.change(textarea, { target: { value: 'Olá' } });
    fireEvent.submit(getForm(container));

    expect(textarea.value).toBe('');
  });

  it('does not send whitespace-only messages', () => {
    const handleSend = vi.fn();
    const { container } = render(<ChatInput onSend={handleSend} />);

    fireEvent.change(getTextarea(container), { target: { value: '   ' } });
    fireEvent.submit(getForm(container));

    expect(handleSend).not.toHaveBeenCalled();
  });

  it('disables textarea when disabled prop is true', () => {
    const { container } = render(<ChatInput onSend={() => {}} disabled />);
    expect(getTextarea(container)).toBeDisabled();
  });
});
