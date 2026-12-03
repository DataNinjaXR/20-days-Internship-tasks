import { describe, test, expect } from 'vitest';
import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Input from './Input';

describe('Input', () => {
  test('links label to input', () => {
    render(<Input label="Email" value="" onChange={() => {}} />);
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
  });

  test('updates value on type', async () => {
    const Wrapper = () => {
      const [v, setV] = useState('');
      return <Input label="Name" value={v} onChange={(e) => setV(e.target.value)} />;
    };
    render(<Wrapper />);
    const input = screen.getByLabelText(/name/i);
    await userEvent.type(input, 'John');
    expect(input).toHaveValue('John');
  });

  test('shows error with role alert and aria-invalid', () => {
    render(<Input label="Email" value="" onChange={() => {}} error="Email required" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Email required');
    expect(screen.getByLabelText(/email/i)).toHaveAttribute('aria-invalid', 'true');
  });

  test('shows help text and error together', () => {
    render(
      <Input
        label="Password"
        value=""
        onChange={() => {}}
        helpText="Min 8 chars"
        error="Too short"
      />
    );
    expect(screen.getByText('Min 8 chars')).toBeInTheDocument();
    expect(screen.getByRole('alert')).toHaveTextContent('Too short');
  });

  test('marks field as required', () => {
    render(<Input label="Email" value="" onChange={() => {}} required />);
    expect(screen.getByLabelText(/email/i)).toBeRequired();
  });
});