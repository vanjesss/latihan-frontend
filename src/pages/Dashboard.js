import React, { useEffect, useState } from 'react';
import { Table, Button, Container, Alert, Spinner } from 'react-bootstrap';
import api from '../api/api';
import FormModal from '../components/FormModal';

function Dashboard() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ title: '', description: '' });
  const [show, setShow] = useState(false);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const resetForm = () => {
    setForm({ title: '', description: '' });
    setEditId(null);
  };

  const fetchData = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.get('/items');
      setItems(res.data);
    } catch (err) {
      const msg = err?.response?.data?.message || 'Gagal memuat data';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setError('');
    setSuccess('');
    try {
      if (editId) {
        await api.put(`/items/${editId}`, form);
        setSuccess('Data berhasil diperbarui');
      } else {
        await api.post('/items', form);
        setSuccess('Data berhasil ditambahkan');
      }
      resetForm();
      setShow(false);
      fetchData();
    } catch (err) {
      const msg = err?.response?.data?.message || 'Gagal menyimpan data';
      setError(msg);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Hapus data ini?')) return;
    setError('');
    setSuccess('');
    try {
      await api.delete(`/items/${id}`);
      setSuccess('Data berhasil dihapus');
      fetchData();
    } catch (err) {
      const msg = err?.response?.data?.message || 'Gagal menghapus data';
      setError(msg);
    }
  };

  const handleEdit = (item) => {
    setForm({ title: item.title, description: item.description });
    setEditId(item.id || item._id);
    setShow(true);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <Container className="py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Dashboard</h3>
        <Button onClick={() => setShow(true)}>Tambah Data</Button>
      </div>

      {error && <Alert variant="danger">{error}</Alert>}
      {success && <Alert variant="success">{success}</Alert>}

      {loading ? (
        <div className="d-flex align-items-center">
          <Spinner animation="border" size="sm" className="me-2" />
          Memuat data...
        </div>
      ) : (
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>#</th>
              <th>Judul</th>
              <th>Deskripsi</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {items.length ? (
              items.map((item, i) => (
                <tr key={item.id || item._id || i}>
                  <td>{i + 1}</td>
                  <td>{item.title}</td>
                  <td>{item.description}</td>
                  <td>
                    <Button
                      size="sm"
                      variant="warning"
                      className="me-2"
                      onClick={() => handleEdit(item)}
                    >
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => handleDelete(item.id || item._id)}
                    >
                      Hapus
                    </Button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center text-muted">Belum ada data</td>
              </tr>
            )}
          </tbody>
        </Table>
      )}

      <FormModal
        show={show}
        onHide={() => { setShow(false); resetForm(); }}
        title={editId ? 'Edit Data' : 'Tambah Data'}
        form={form}
        setForm={setForm}
        onSubmit={handleSave}
        submitting={false}
      />
    </Container>
  );
}

export default Dashboard;
