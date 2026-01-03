import React, { useEffect, useState } from 'react';
import api from '../utils/axios/axiosService';
import Swal from 'sweetalert2';

export default function CmsAdmin(){
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const empty = {
    addBy: '', title: '', description: '', title2:'', description2:'', image1:'', image2:'', slugUrl:'', seo: { metaTitle:'', metaDescription:'', metaKeyword:'', ogTitle:'', ogDescription:'', ogImage:'' }, status:0
  };
  const [form, setForm] = useState(empty);

  useEffect(()=>{ load(); },[]);

  async function load(){
    setLoading(true);
    try{
      const res = await api.get('/cms');
      setItems(res?.data || []);
    }catch(err){
      console.error(err);
      Swal.fire({ icon:'error', text:'Failed to load CMS items' });
    }finally{ setLoading(false); }
  }

  const updateField = (path, value) => {
    if(path.startsWith('seo.')){
      const k = path.split('.')[1];
      setForm(f=> ({ ...f, seo: { ...f.seo, [k]: value } }));
      return;
    }
    setForm(f=> ({ ...f, [path]: value }));
  };

  const handleEdit = (it) => {
    setForm({ ...it, seo: it.seo||{} });
    setEditingId(it._id);
    setIsEditing(true);
  };

  const handleDelete = async (id) => {
    const ok = await Swal.fire({ title:'Confirm', text:'Delete this item?', icon:'warning', showCancelButton:true }).then(r=>r.isConfirmed);
    if(!ok) return;
    try{
      await api.delete(`/cms/${id}`);
      Swal.fire({ icon:'success', text:'Deleted' });
      load();
    }catch(err){ console.error(err); Swal.fire({ icon:'error', text:'Delete failed' }); }
  };

  const handleSubmit = async (e) => {
    e && e.preventDefault();
    if(!form.title || !form.slugUrl || !form.addBy) return Swal.fire({ icon:'error', text:'addBy, title and slugUrl are required' });
    setSaving(true);
    try{
      if(isEditing && editingId){
        await api.put(`/cms/${editingId}`, form);
        Swal.fire({ icon:'success', text:'Updated' });
      }else{
        await api.post('/cms', form);
        Swal.fire({ icon:'success', text:'Created' });
      }
      setForm(empty); setIsEditing(false); setEditingId(null); load();
    }catch(err){ console.error(err); Swal.fire({ icon:'error', text: err?.response?.data?.error || 'Save failed' }); }
    finally{ setSaving(false); }
  };

  const handleUpload = async (e, key) => {
    const f = e.target.files && e.target.files[0]; if(!f) return;
    const fd = new FormData(); fd.append('file', f);
    try{
      const res = await api.post('/uploads', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      const url = res?.data?.url || res?.data?.secure_url || res?.data?.result?.secure_url;
      if(url) updateField(key, url);
      else Swal.fire({ icon:'error', text:'Upload failed' });
    }catch(err){ console.error(err); Swal.fire({ icon:'error', text:'Upload failed' }); }
  };

  return (
    <div className="panel2 p-6 bg-white rounded shadow mx-auto">
      <div className="mb-4 flex justify-between items-center">
        <h3 className="text-lg font-semibold">CMS Admin</h3>
        <div>
          {!isEditing && <button className="btn btn-primary" onClick={()=>{ setForm(empty); setIsEditing(true); setEditingId(null); }}>New</button>}
          {isEditing && <button className="btn" onClick={()=>{ setIsEditing(false); setForm(empty); setEditingId(null); }}>Cancel</button>}
        </div>
      </div>

      {isEditing && (
        <form onSubmit={handleSubmit} className="space-y-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input className="form-input" placeholder="Added By" value={form.addBy||''} onChange={e=>updateField('addBy', e.target.value)} />
            <input className="form-input" placeholder="Title" value={form.title||''} onChange={e=>updateField('title', e.target.value)} />
            <input className="form-input" placeholder="Title 2" value={form.title2||''} onChange={e=>updateField('title2', e.target.value)} />
            <input className="form-input" placeholder="Slug URL" value={form.slugUrl||''} onChange={e=>updateField('slugUrl', e.target.value)} />
            <textarea className="form-input" placeholder="Description" rows={3} value={form.description||''} onChange={e=>updateField('description', e.target.value)} />
            <textarea className="form-input" placeholder="Description 2" rows={3} value={form.description2||''} onChange={e=>updateField('description2', e.target.value)} />
            <div>
              <label className="block text-sm">Image 1</label>
              <input type="file" accept="image/*" onChange={e=>handleUpload(e,'image1')} />
              {form.image1 && <img src={form.image1} alt="img1" className="h-20 mt-2" />}
            </div>
            <div>
              <label className="block text-sm">Image 2</label>
              <input type="file" accept="image/*" onChange={e=>handleUpload(e,'image2')} />
              {form.image2 && <img src={form.image2} alt="img2" className="h-20 mt-2" />}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input className="form-input" placeholder="SEO Meta Title" value={form.seo?.metaTitle||''} onChange={e=>updateField('seo.metaTitle', e.target.value)} />
            <input className="form-input" placeholder="SEO Meta Keyword" value={form.seo?.metaKeyword||''} onChange={e=>updateField('seo.metaKeyword', e.target.value)} />
            <input className="form-input" placeholder="OG Image URL" value={form.seo?.ogImage||''} onChange={e=>updateField('seo.ogImage', e.target.value)} />
            <select className="form-input" value={form.status||0} onChange={e=>updateField('status', Number(e.target.value))}>
              <option value={0}>Draft</option>
              <option value={1}>Published</option>
            </select>
          </div>

          <div className="flex gap-2">
            <button className="btn btn-primary" type="submit" disabled={saving}>{saving ? 'Saving...' : (editingId ? 'Update' : 'Create')}</button>
            <button type="button" className="btn" onClick={()=>{ setIsEditing(false); setForm(empty); setEditingId(null); }}>Close</button>
          </div>
        </form>
      )}

      <div>
        {loading ? <div>Loading...</div> : (
          <table className="w-full table-auto">
            <thead>
              <tr>
                <th className="text-left">Title</th>
                <th>Slug</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map(it=> (
                <tr key={it._id} className="border-t">
                  <td className="py-2">{it.title}</td>
                  <td>{it.slugUrl}</td>
                  <td>{it.status === 1 ? 'Published' : 'Draft'}</td>
                  <td>
                    <button className="btn btn-sm mr-2" onClick={()=>handleEdit(it)}>Edit</button>
                    <button className="btn btn-sm" onClick={()=>handleDelete(it._id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
