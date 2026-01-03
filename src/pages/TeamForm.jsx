import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import api from '../utils/axios/axiosService';
import Swal from 'sweetalert2';

export default function TeamForm(){
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(!!id);
  const [saving, setSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(!id);
  const empty = { name:'', role:'', image:'', bio:'', order:0, status:1 };
  const [form, setForm] = useState(empty);

  useEffect(()=>{ if(id) load(); }, [id]);

  async function load(){
    setLoading(true);
    try{ const res = await api.get(`/team/${id}`); setForm(res?.data || empty); const startEdit = Boolean(location && location.state && location.state.edit); setIsEditing(startEdit ? true : false); }
    catch(err){ console.error(err); Swal.fire({ icon:'error', text:'Failed to load team member' }); }
    finally{ setLoading(false); }
  }

  const updateField = (k, v) => setForm(f=>({ ...f, [k]: v }));

  const handleUpload = async (e) => {
    const f = e.target.files && e.target.files[0]; if(!f) return;
    const fd = new FormData(); fd.append('file', f);
    try{
      const res = await api.post('/uploads', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      const url = res?.data?.url || res?.data?.secure_url || res?.data?.result?.secure_url;
      if(url) updateField('image', url);
      else Swal.fire({ icon:'error', text:'Upload failed' });
    }catch(err){ console.error(err); Swal.fire({ icon:'error', text:'Upload failed' }); }
  };

  const handleSubmit = async (e) => {
    e && e.preventDefault();
    if(!form.name) return Swal.fire({ icon:'error', text:'Name is required' });
    setSaving(true);
    try{ if(id) await api.put(`/team/${id}`, form); else await api.post('/team', form); Swal.fire({ icon:'success', text: id ? 'Updated' : 'Created' }); navigate('/dashboard/team'); }
    catch(err){ console.error(err); Swal.fire({ icon:'error', text: err?.response?.data?.error || 'Save failed' }); }
    finally{ setSaving(false); }
  };

  if(loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="panel2 p-6 bg-white rounded shadow mx-auto">
      <div className="mb-4 text-sm text-gray-600">{id ? 'Edit Team Member' : 'Create Team Member'}</div>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">{id ? 'Edit Team Member' : 'Create Team Member'}</h3>
        <div>
          {!isEditing && id && <button onClick={()=>setIsEditing(true)} className="btn btn-primary mr-2">Edit</button>}
          {isEditing && <button onClick={()=>{ setIsEditing(false); if(id) load(); else navigate('/dashboard/team'); }} className="btn">Cancel</button>}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block font-medium">Name</label>
            <input className="form-input w-full" value={form.name||''} onChange={e=>updateField('name', e.target.value)} disabled={!isEditing} />
          </div>
          <div>
            <label className="block font-medium">Role</label>
            <input className="form-input w-full" value={form.role||''} onChange={e=>updateField('role', e.target.value)} disabled={!isEditing} />
          </div>
          <div className="md:col-span-2">
            <label className="block font-medium">Bio</label>
            <textarea className="form-input w-full" value={form.bio||''} onChange={e=>updateField('bio', e.target.value)} disabled={!isEditing} />
          </div>
          <div>
            <label className="block font-medium">Order</label>
            <input type="number" className="form-input w-full" value={form.order||0} onChange={e=>updateField('order', Number(e.target.value))} disabled={!isEditing} />
          </div>
          <div>
            <label className="block font-medium">Image</label>
            <div className="mt-2 flex items-center">
              {form.image && <img src={form.image} alt="img" className="h-20 w-20 rounded border mr-4 object-cover" />}
              <input className="form-input" type="file" accept="image/*" onChange={handleUpload} disabled={!isEditing} />
            </div>
          </div>
          <div>
            <label className="block font-medium">Status</label>
            <select className="form-input w-full" value={form.status||1} onChange={e=>updateField('status', Number(e.target.value))} disabled={!isEditing}>
              <option value={0}>Draft</option>
              <option value={1}>Published</option>
            </select>
          </div>
        </div>

        <div className="flex gap-2">
          <button className="btn btn-primary" type="submit" disabled={!isEditing || saving}>{saving ? 'Saving...' : (id ? 'Update' : 'Create')}</button>
          <button type="button" className="btn" onClick={()=>{ if(id) load(); else navigate('/dashboard/team'); }}>Reload</button>
        </div>
      </form>
    </div>
  );
}
