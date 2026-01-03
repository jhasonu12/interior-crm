import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import api from '../utils/axios/axiosService';
import Swal from 'sweetalert2';
import { uploadImage } from '../utils/uploadImage';

export default function ProjectForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(!!id);
  const [saving, setSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(!id);
  const empty = { title: '', count: 0, classes: '', image: '', status: 1, order: 0, category: '' };
  const [form, setForm] = useState(empty);
  const [categories, setCategories] = useState([]);

  useEffect(() => { loadCategories(); if (id) load(); }, [id]);

  async function loadCategories() {
    try {
      const res = await api.get('/categories');
      setCategories(res?.data || []);
    } catch (err) {
      Swal.fire({ icon: 'error', text: 'Failed to load categories' });
    }
  }

  async function load() {
    setLoading(true);
    try {
      const res = await api.get(`/projects/${id}`);
      setForm(res?.data || empty);
      const startEdit = Boolean(location && location.state && location.state.edit);
      setIsEditing(startEdit ? true : false);
    } catch (err) {
      Swal.fire({ icon: 'error', text: 'Failed to load project' });
    } finally {
      setLoading(false);
    }
  }


  const updateField = (path, value) => {
    setForm((f) => ({ ...f, [path]: value }));
  };

  // Image upload handler
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      Swal.fire({ title: 'Uploading...', allowOutsideClick: false, didOpen: () => Swal.showLoading() });
      const url = await uploadImage(file);
      setForm((f) => ({ ...f, image: url }));
      Swal.close();
      Swal.fire({ icon: 'success', text: 'Image uploaded!' });
    } catch (err) {
      Swal.close();
      Swal.fire({ icon: 'error', text: 'Image upload failed' });
    }
  };

  const handleSubmit = async (e) => {
    e && e.preventDefault();
    if (!form.title || !form.category) return Swal.fire({ icon: 'error', text: 'Title and category are required' });
    setSaving(true);
    try {
      if (id) await api.put(`/projects/${id}`, form);
      else await api.post('/projects', form);
      Swal.fire({ icon: 'success', text: id ? 'Updated' : 'Created' });
      navigate('/dashboard/projects');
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
        <h3 className="text-lg font-semibold">{id ? 'Edit Project' : 'Create Project'}</h3>
        <div>
          {!isEditing && id && <button onClick={() => setIsEditing(true)} className="btn btn-primary mr-2">Edit</button>}
          {isEditing && <button onClick={() => { setIsEditing(false); if (id) load(); else navigate('/dashboard/projects'); }} className="btn">Cancel</button>}
        </div>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block font-medium">Title</label>
            <input className="form-input w-full" placeholder="Title" value={form.title || ''} onChange={e => updateField('title', e.target.value)} disabled={!isEditing} />
          </div>
          <div>
            <label className="block font-medium">Category</label>
            <select className="form-input w-full" value={form.category || ''} onChange={e => updateField('category', e.target.value)} disabled={!isEditing}>
              <option value="">Select category</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>{cat.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block font-medium">Count</label>
            <input className="form-input w-full" type="number" placeholder="Count" value={form.count || 0} onChange={e => updateField('count', Number(e.target.value))} disabled={!isEditing} />
          </div>
          <div>
            <label className="block font-medium">Classes</label>
            <input className="form-input w-full" placeholder="Classes" value={form.classes || ''} onChange={e => updateField('classes', e.target.value)} disabled={!isEditing} />
          </div>

          <div>
            <label className="block font-medium">Project Image</label>
            <div className="flex gap-2 items-center">
              <input
                type="file"
                accept="image/*"
                className="form-input"
                onChange={handleImageUpload}
                disabled={!isEditing}
              />
              {form.image && (
                <a href={form.image} target="_blank" rel="noopener noreferrer">
                  <img src={form.image} alt="Project" style={{ width: 60, height: 40, objectFit: 'cover', borderRadius: 4 }} />
                </a>
              )}
            </div>
            <input className="form-input w-full mt-2" placeholder="Image URL" value={form.image || ''} onChange={e => updateField('image', e.target.value)} disabled={!isEditing} />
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
          <button type="button" className="btn" onClick={() => { if (id) load(); else navigate('/dashboard/projects'); }}>Reload</button>
        </div>
      </form>
    </div>
  );
}
