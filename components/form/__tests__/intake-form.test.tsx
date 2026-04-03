import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup, within } from '@testing-library/react';
import { IntakeForm } from '@/components/form/intake-form';
import { intakeQuestions } from '@/lib/intake-questions';

function getSubmitButton() {
  return screen.getAllByRole('button', { name: /iniciar conversa/i })[0]!;
}

function selectAllFirstOptions() {
  for (const q of intakeQuestions) {
    const options = screen.getAllByRole('radio', { name: q.options[0] });
    const target = options.find((el) =>
      el.closest('fieldset')?.querySelector('legend')?.textContent?.includes(q.text),
    ) ?? options[0]!;
    fireEvent.click(target);
  }
}

describe('IntakeForm', () => {
  afterEach(cleanup);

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

  it('shows progress counter', () => {
    const { container } = render(<IntakeForm onSubmit={() => {}} />);
    expect(
      within(container).getByText(`0 de ${intakeQuestions.length} respondidas`),
    ).toBeInTheDocument();
  });

  it('updates progress counter as questions are answered', () => {
    const { container } = render(<IntakeForm onSubmit={() => {}} />);
    const firstFieldset = container.querySelectorAll('fieldset')[0]!;
    const radio = within(firstFieldset).getByRole('radio', {
      name: intakeQuestions[0].options[0],
    });
    fireEvent.click(radio);

    expect(
      within(container).getByText(
        `1 de ${intakeQuestions.length} respondidas`,
      ),
    ).toBeInTheDocument();
  });

  it('calls onSubmit with answers when form is submitted', () => {
    const handleSubmit = vi.fn();
    const { container } = render(<IntakeForm onSubmit={handleSubmit} />);

    const fieldsets = container.querySelectorAll('fieldset');
    for (const fieldset of fieldsets) {
      const firstRadio = fieldset.querySelector('button[role="radio"]')!;
      fireEvent.click(firstRadio);
    }

    const submitBtn = container.querySelector('button[type="submit"]')!;
    expect(submitBtn).not.toBeDisabled();
    fireEvent.click(submitBtn);

    expect(handleSubmit).toHaveBeenCalledTimes(1);
    const submittedAnswers = handleSubmit.mock.calls[0][0];
    for (const q of intakeQuestions) {
      expect(submittedAnswers).toHaveProperty(q.id);
    }
  });

  it('marks selected option with aria-checked true', () => {
    const { container } = render(<IntakeForm onSubmit={() => {}} />);
    const firstFieldset = container.querySelectorAll('fieldset')[0]!;
    const radio = within(firstFieldset).getByRole('radio', {
      name: intakeQuestions[0].options[0],
    });

    expect(radio).toHaveAttribute('aria-checked', 'false');
    fireEvent.click(radio);
    expect(radio).toHaveAttribute('aria-checked', 'true');
  });

  it('wraps options in a radiogroup with aria-label', () => {
    const { container } = render(<IntakeForm onSubmit={() => {}} />);
    const radiogroups = container.querySelectorAll('[role="radiogroup"]');
    expect(radiogroups.length).toBe(intakeQuestions.length);

    for (let i = 0; i < intakeQuestions.length; i++) {
      expect(radiogroups[i]).toHaveAttribute(
        'aria-label',
        intakeQuestions[i].text,
      );
    }
  });
});
