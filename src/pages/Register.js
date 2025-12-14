import React, { useState } from 'react';
import api from '../api/api';
import { useNavigate, Link } from 'react-router-dom';
import { Form, Button, Card, Container, Alert } from 'react-bootstrap';

function Register() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password) {
      alert('Semua field wajib diisi!');
      return;
    }

    setError('');
    setLoading(true);
    try {
      await api.post('/auth/register', form);
      alert('Registrasi berhasil! Silakan login.');
      navigate('/login');
    } catch (err) {
      const msg =
        err?.response?.data?.message || 'Registrasi gagal';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center vh-100">
      <Card style={{ width: '420px' }} className="p-4 shadow-sm">
        <h4 className="text-center mb-3">Register</h4>
        {error && <Alert variant="danger">{error}</Alert>}
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Control
              name="name"
              placeholder="Nama Lengkap"
              value={form.name}
              onChange={handleChange}
              required
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Control
              name="email"
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Control
              name="password"
              type="password"
              placeholder="Password (min 6 karakter)"
              value={form.password}
              onChange={handleChange}
              minLength={6}
              required
            />
          </Form.Group>
          <Button type="submit" className="w-100" disabled={loading}>
            {loading ? 'Mendaftar...' : 'Register'}
          </Button>
        </Form>
        <div className="text-center mt-3">
          Sudah punya akun? <Link to="/login">Login</Link>
        </div>
      </Card>
    </Container>
  );
}

export default Register;
