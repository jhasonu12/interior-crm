import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import api from '../utils/axios/axiosService';
import Swal from 'sweetalert2';

export default function CategoryForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(!!id);
  const [saving, setSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(!id);
  const empty = { name: '', slug: '', order: 0, status: 1 };
  const [form, setForm] = useState(empty);

  useEffect(() => { if (id) load(); }, [id]);

  async function load() {
    setLoading(true);
    try {
      const res = await api.get(`/categories/${id}`);
      setForm(res?.data || empty);
      const startEdit = Boolean(location && location.state && location.state.edit);
      setIsEditing(startEdit ? true : false);
    } catch (err) {
      Swal.fire({ icon: 'error', text: 'Failed to load category' });
    } finally {
      setLoading(false);
    }
  }

  const updateField = (path, value) => {
    setForm((f) => ({ ...f, [path]: value }));
  };

  const handleSubmit = async (e) => {
    e && e.preventDefault();
    if (!form.name || !form.slug) return Swal.fire({ icon: 'error', text: 'Name and slug are required' });
    setSaving(true);
    try {
      if (id) await api.put(`/categories/${id}`, form);
      else await api.post('/categories', form);
      Swal.fire({ icon: 'success', text: id ? 'Updated' : 'Created' });
      navigate('/dashboard/categories');
    } catch (err) {
      Swal.fire({ icon: 'error', text: err?.response?.data?.error || 'Save failed' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="panel2 p-6 bg-white rounded shadow mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">{id ? 'Edit Category' : 'Create Category'}</h3>
        <div>
          {!isEditing && id && <button onClick={() => setIsEditing(true)} className="btn btn-primary mr-2">Edit</button>}
          {isEditing && <button onClick={() => { setIsEditing(false); if (id) load(); else navigate('/dashboard/categories'); }} className="btn">Cancel</button>}
        </div>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block font-medium">Name</label>
            <input className="form-input w-full" placeholder="Name" value={form.name || ''} onChange={e => updateField('name', e.target.value)} disabled={!isEditing} />
          </div>
          <div>
            <label className="block font-medium">Slug</label>
            <input className="form-input w-full" placeholder="Slug" value={form.slug || ''} onChange={e => updateField('slug', e.target.value)} disabled={!isEditing} />
          </div>
          <div>
            <label className="block font-medium">Order</label>
            <input className="form-input w-full" type="number" placeholder="Order" value={form.order || 0} onChange={e => updateField('order', Number(e.target.value))} disabled={!isEditing} />
          </div>
          <div>
            <label className="block font-medium">Status</label>
            <select className="form-input w-full" value={form.status || 1} onChange={e => updateField('status', Number(e.target.value))} disabled={!isEditing}>
              <option value={0}>Draft</option>
              <option value={1}>Published</option>
            </select>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-primary" type="submit" disabled={!isEditing || saving}>{saving ? 'Saving...' : (id ? 'Update' : 'Create')}</button>
          <button type="button" className="btn" onClick={() => { if (id) load(); else navigate('/dashboard/categories'); }}>Reload</button>
        </div>
      </form>
    </div>
  );
}
