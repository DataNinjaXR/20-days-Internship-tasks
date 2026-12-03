import { useState } from 'react';
import Button from '../Button/Button';
import Input from '../Input/Input';
import Table from '../Table/Table';
import './Form.css';

const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

const Form = () => {
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [errors, setErrors] = useState({});
  const [users, setUsers] = useState([]);
  const [filter, setFilter] = useState('');

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => (prev[field] ? { ...prev, [field]: '' } : prev));
  };

  const validate = () => {
    const next = {};
    if (!formData.name.trim()) next.name = 'Name is required';
    else if (formData.name.trim().length < 2)
      next.name = 'Name must be at least 2 characters';

    if (!formData.email.trim()) next.email = 'Email is required';
    else if (!isEmail(formData.email))
      next.email = 'Please enter a valid email address';
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = validate();
    if (Object.keys(next).length) {
      setErrors(next);
      return;
    }

    setUsers((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: formData.name.trim(),
        email: formData.email.trim(),
      },
    ]);
    setFormData({ name: '', email: '' });
    setErrors({});
  };

  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(filter.toLowerCase()) ||
      u.email.toLowerCase().includes(filter.toLowerCase())
  );

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
  ];

  return (
    <div className="form-container">
      <section aria-labelledby="form-heading">
        <h2 id="form-heading">Add User</h2>
        <form onSubmit={handleSubmit} noValidate>
          <Input
            label="Name"
            id="name"
            value={formData.name}
            onChange={handleChange('name')}
            error={errors.name}
            required
            placeholder="Enter full name"
          />
          <Input
            label="Email"
            id="email"
            type="email"
            value={formData.email}
            onChange={handleChange('email')}
            error={errors.email}
            required
            placeholder="Enter email"
          />
          <Button type="submit">Add User</Button>
        </form>
      </section>

      <section aria-labelledby="list-heading">
        <h2 id="list-heading">User List ({filtered.length})</h2>
        <Input
          label="Filter users"
          id="filter"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Search by name or email"
          helpText="Type to filter the list below"
        />
        <Table
          columns={columns}
          data={filtered}
          caption="Registered Users"
          emptyMessage={filter ? 'No users match your filter' : 'No users added yet'}
        />
      </section>
    </div>
  );
};

export default Form;