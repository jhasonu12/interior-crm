import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import api from '../utils/axios/axiosService';
import Swal from 'sweetalert2';

export default function ProcessForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(!!id);
  const [saving, setSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(!id);
  const empty = { title: '', description: '', number: '', order: 0, status: 1 };
  const [form, setForm] = useState(empty);

  const breadcrumbItems = [
    { label: 'Process' },
    { label: id ? 'Edit' : 'Create', link: id ? `/dashboard/process/${id}` : '/dashboard/process/new' },
  ];

  useEffect(() => {
    if (id) load();
  }, [id]);

  async function load() {
    setLoading(true);
    try {
      const res = await api.get(`/process/${id}`);
      setForm(res?.data || empty);
      const startEdit = Boolean(location && location.state && location.state.edit);
      setIsEditing(startEdit ? true : false);
    } catch (err) {
      console.error(err);
      Swal.fire({ icon: 'error', text: 'Failed to load process' });
    } finally {
      setLoading(false);
    }
  }

  const updateField = (path, value) => {
    setForm((f) => ({ ...f, [path]: value }));
  };

  const handleSubmit = async (e) => {
    e && e.preventDefault();
    if (!form.title || !form.description || !form.number) {
      return Swal.fire({ icon: 'error', text: 'Title, description, and number are required' });
    }

    setSaving(true);
    try {
      if (id) await api.put(`/process/${id}`, form);
      else await api.post('/process', form);
      Swal.fire({ icon: 'success', text: id ? 'Updated' : 'Created' });
      navigate('/dashboard/process');
    } catch (err) {
      console.error(err);
      Swal.fire({ icon: 'error', text: err?.response?.data?.error || 'Save failed' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="panel2 p-6 bg-white rounded shadow mx-auto">
      <div className="mb-4 text-sm text-gray-600">
        {breadcrumbItems.map((b, i) => (
          <span key={i} className="mr-2">
            {b.label}
            {i < breadcrumbItems.length - 1 && ' / '}
          </span>
        ))}
      </div>

      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">{id ? 'Edit Process' : 'Create Process'}</h3>
        <div>
          {!isEditing && id && (
            <button onClick={() => setIsEditing(true)} className="btn btn-primary mr-2">
              Edit
            </button>
          )}
          {isEditing && (
            <button
              onClick={() => {
                setIsEditing(false);
                if (id) load();
                else navigate('/dashboard/process');
              }}
              className="btn"
            >
              Cancel
            </button>
          )}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block font-medium">Title</label>
            <input
              className="form-input w-full"
              placeholder="e.g., Concept"
              value={form.title || ''}
              onChange={(e) => updateField('title', e.target.value)}
              disabled={!isEditing}
            />
          </div>

          <div>
            <label className="block font-medium">Number</label>
            <input
              className="form-input w-full"
              placeholder="e.g., 01."
              value={form.number || ''}
              onChange={(e) => updateField('number', e.target.value)}
              disabled={!isEditing}
            />
          </div>

          <div>
            <label className="block font-medium">Order</label>
            <input
              className="form-input w-full"
              type="number"
              placeholder="Order"
              value={form.order || 0}
              onChange={(e) => updateField('order', Number(e.target.value))}
              disabled={!isEditing}
            />
          </div>

          <div>
            <label className="block font-medium">Status</label>
            <select
              className="form-input w-full"
              value={form.status || 1}
              onChange={(e) => updateField('status', Number(e.target.value))}
              disabled={!isEditing}
            >
              <option value={0}>Draft</option>
              <option value={1}>Published</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block font-medium">Description</label>
            <textarea
              className="form-input w-full"
              placeholder="Process description"
              rows={4}
              value={form.description || ''}
              onChange={(e) => updateField('description', e.target.value)}
              disabled={!isEditing}
            />
          </div>
        </div>

        <div className="flex gap-2">
          <button className="btn btn-primary" type="submit" disabled={!isEditing || saving}>
            {saving ? 'Saving...' : id ? 'Update' : 'Create'}
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => {
              if (id) load();
              else navigate('/dashboard/process');
            }}
          >
            Reload
          </button>
        </div>
      </form>
    </div>
  );
}
