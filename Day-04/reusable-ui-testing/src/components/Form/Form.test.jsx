import { describe, test, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Form from './Form';

const addUser = async (name, email) => {
  await userEvent.type(screen.getByLabelText(/^name/i), name);
  await userEvent.type(screen.getByLabelText(/^email/i), email);
  await userEvent.click(screen.getByRole('button', { name: /add user/i }));
};

describe('Form — validation', () => {
  test('shows required errors on empty submit', async () => {
    render(<Form />);
    await userEvent.click(screen.getByRole('button', { name: /add user/i }));
    expect(screen.getByText('Name is required')).toBeInTheDocument();
    expect(screen.getByText('Email is required')).toBeInTheDocument();
  });

  test('rejects invalid email', async () => {
    render(<Form />);
    await addUser('Alice', 'not-an-email');
    expect(screen.getByText('Please enter a valid email address')).toBeInTheDocument();
  });

  test('rejects too-short name', async () => {
    render(<Form />);
    await addUser('A', 'a@b.com');
    expect(screen.getByText('Name must be at least 2 characters')).toBeInTheDocument();
  });

  test('clears error while typing', async () => {
    render(<Form />);
    await userEvent.click(screen.getByRole('button', { name: /add user/i }));
    expect(screen.getByText('Name is required')).toBeInTheDocument();
    await userEvent.type(screen.getByLabelText(/^name/i), 'A');
    expect(screen.queryByText('Name is required')).not.toBeInTheDocument();
  });

  test('adds user when valid', async () => {
    render(<Form />);
    await addUser('Alice', 'alice@test.com');
    const table = screen.getByRole('table');
    expect(within(table).getByText('Alice')).toBeInTheDocument();
    expect(within(table).getByText('alice@test.com')).toBeInTheDocument();
    expect(screen.getByText('User List (1)')).toBeInTheDocument();
  });

  test('resets fields after submit', async () => {
    render(<Form />);
    await addUser('Alice', 'alice@test.com');
    expect(screen.getByLabelText(/^name/i)).toHaveValue('');
    expect(screen.getByLabelText(/^email/i)).toHaveValue('');
  });
});

describe('Form — filtering', () => {
  const seed = async () => {
    render(<Form />);
    await addUser('Alice', 'alice@test.com');
    await addUser('Bob', 'bob@test.com');
  };

  test('filters by name', async () => {
    await seed();
    await userEvent.type(screen.getByLabelText(/filter users/i), 'alice');
    const table = screen.getByRole('table');
    expect(within(table).getByText('Alice')).toBeInTheDocument();
    expect(within(table).queryByText('Bob')).not.toBeInTheDocument();
  });

  test('filters by email', async () => {
    await seed();
    await userEvent.type(screen.getByLabelText(/filter users/i), 'bob@');
    const table = screen.getByRole('table');
    expect(within(table).getByText('Bob')).toBeInTheDocument();
    expect(within(table).queryByText('Alice')).not.toBeInTheDocument();
  });

  test('is case-insensitive', async () => {
    await seed();
    await userEvent.type(screen.getByLabelText(/filter users/i), 'ALICE');
    const table = screen.getByRole('table');
    expect(within(table).getByText('Alice')).toBeInTheDocument();
  });

  test('shows no-match message', async () => {
    await seed();
    await userEvent.type(screen.getByLabelText(/filter users/i), 'zzz');
    expect(screen.getByText('No users match your filter')).toBeInTheDocument();
  });

  test('updates list count when filtered', async () => {
    await seed();
    expect(screen.getByText('User List (2)')).toBeInTheDocument();
    await userEvent.type(screen.getByLabelText(/filter users/i), 'alice');
    expect(screen.getByText('User List (1)')).toBeInTheDocument();
  });
});