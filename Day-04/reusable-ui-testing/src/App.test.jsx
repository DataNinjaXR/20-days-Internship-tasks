import { describe, test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App';

describe('App', () => {
  test('renders heading and form', () => {
    render(<App />);
    expect(
      screen.getByRole('heading', { name: /reusable ui components demo/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /add user/i })
    ).toBeInTheDocument();
  });
});