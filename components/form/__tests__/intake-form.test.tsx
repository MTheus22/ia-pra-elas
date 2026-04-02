import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { IntakeForm } from '@/components/form/intake-form';
import { intakeQuestions } from '@/lib/intake-questions';

function getSubmitButton() {
  return screen.getAllByRole('button', { name: /iniciar conversa/i })[0]!;
}

function selectAllFirstOptions() {
  for (const q of intakeQuestions) {
    const options = screen.getAllByRole('radio', { name: q.options[0] });
    // Find the option scoped to this question (may share text with other questions)
    const target = options.find((el) =>
      el.closest('fieldset')?.querySelector('legend')?.textContent?.includes(q.text),
    ) ?? options[0]!;
    fireEvent.click(target);
  }
}

describe('IntakeForm', () => {
  it('renders all questions', () => {
    render(<IntakeForm onSubmit={() => {}} />);

    for (const q of intakeQuestions) {
      const matches = screen.getAllByText(new RegExp(q.text));
      expect(matches.length).toBeGreaterThan(0);
    }
  });

  it('renders all options for each question', () => {
    render(<IntakeForm onSubmit={() => {}} />);

    for (const q of intakeQuestions) {
      for (const opt of q.options) {
        const labels = screen.getAllByText(opt);
        expect(labels.length).toBeGreaterThan(0);
      }
    }
  });

  it('submit button starts disabled', () => {
    render(<IntakeForm onSubmit={() => {}} />);
    expect(getSubmitButton()).toBeDisabled();
  });

  it('enables submit button when all questions are answered', () => {
    render(<IntakeForm onSubmit={() => {}} />);
    selectAllFirstOptions();
    expect(getSubmitButton()).not.toBeDisabled();
  });

  it('calls onSubmit with answers when form is submitted', () => {
    const handleSubmit = vi.fn();
    const { container } = render(<IntakeForm onSubmit={handleSubmit} />);

    // Use container-scoped queries to avoid stale screen references
    const fieldsets = container.querySelectorAll('fieldset');
    for (const fieldset of fieldsets) {
      const firstRadio = fieldset.querySelector('button[role="radio"]')!;
      fireEvent.click(firstRadio);
    }

    const submitBtn = container.querySelector('button[type="submit"]')!;
    expect(submitBtn).not.toBeDisabled();
    fireEvent.click(submitBtn);

    expect(handleSubmit).toHaveBeenCalledTimes(1);
  });
});
