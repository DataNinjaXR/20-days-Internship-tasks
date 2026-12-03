import { describe, test, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import Table from './Table';

const columns = [
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
];
const data = [
  { id: 1, name: 'Alice', email: 'alice@test.com' },
  { id: 2, name: 'Bob', email: 'bob@test.com' },
];

describe('Table', () => {
  test('renders column headers', () => {
    render(<Table columns={columns} data={data} />);
    expect(screen.getByRole('columnheader', { name: /name/i })).toBeInTheDocument();
    expect(screen.getByRole('columnheader', { name: /email/i })).toBeInTheDocument();
  });

  test('renders correct row count', () => {
    render(<Table columns={columns} data={data} />);
    expect(screen.getAllByRole('row')).toHaveLength(3);
  });

  test('shows empty message when no data', () => {
    render(<Table columns={columns} data={[]} emptyMessage="No users found" />);
    expect(screen.getByText('No users found')).toBeInTheDocument();
  });

  test('renders caption', () => {
    render(<Table columns={columns} data={data} caption="Users" />);
    expect(screen.getByText('Users')).toBeInTheDocument();
  });

  test('supports custom render per column', () => {
    const cols = [
      { key: 'name', label: 'Name' },
      { key: 'email', label: 'Email', render: (r) => <em>{r.email}</em> },
    ];
    render(<Table columns={cols} data={data} />);
    const table = screen.getByRole('table');
    expect(within(table).getByText('alice@test.com').tagName).toBe('EM');
  });
});