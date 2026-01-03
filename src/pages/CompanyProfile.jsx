import React, { useEffect, useState } from 'react';
import api from '../utils/axios/axiosService';
import Swal from 'sweetalert2';

export default function CompanyProfile(){
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState({
    name: '',
    tagline: '',
    description: '',
    email: '',
    phone: '',
    website: '',
    address: { line1:'', line2:'', city:'', state:'', zip:'', country:'' },
    logoUrl: '',
    socialLinks: [{ platform:'', url:'' }],
    openingHours: '',
    metadata: '',
  });

  const breadcrumbItems = [ { label: 'CMS' }, { label: 'Company Profile', link: '/cms/company-profile' } ];

  useEffect(()=>{
    let mounted = true;
    async function load(){
      try{
        const res = await api.get('/company');
        const data = res?.data?.data || res?.data || null;
        if(data && mounted){
          setForm(prev => ({
            ...prev,
            name: data.name || '',
            tagline: data.tagline || '',
            description: data.description || '',
            email: data.email || '',
            phone: data.phone || '',
            website: data.website || '',
            address: data.address || prev.address,
            logoUrl: data.logoUrl || '',
            socialLinks: Array.isArray(data.socialLinks) && data.socialLinks.length ? data.socialLinks : prev.socialLinks,
            openingHours: data.openingHours || '',
            metadata: data.metadata ? JSON.stringify(data.metadata, null, 2) : prev.metadata,
          }));
        }
      }catch(err){
        console.error('load company profile', err);
      }finally{ if(mounted) setLoading(false); }
    }
    load();
    return ()=>{ mounted = false };
  },[]);

  const updateField = (path, value) => {
    if(path.startsWith('address.')){
      const key = path.split('.')[1];
      setForm(f=> ({ ...f, address: { ...f.address, [key]: value } }));
      return;
    }
    setForm(f=> ({ ...f, [path]: value }));
  };

  const SOCIAL_OPTIONS = [
    { value: 'facebook', label: 'Facebook' },
    { value: 'instagram', label: 'Instagram' },
    { value: 'youtube', label: 'YouTube' },
    { value: 'twitter', label: 'Twitter' },
    { value: 'linkedin', label: 'LinkedIn' },
    { value: 'pinterest', label: 'Pinterest' },
    { value: 'other', label: 'Other' },
  ];

  const handleSocialChange = (idx, key, value) => {
    setForm(f=>{
      const arr = [...f.socialLinks]; arr[idx] = { ...arr[idx], [key]: value };
      return { ...f, socialLinks: arr };
    });
  };

  const addSocial = () => setForm(f=> ({ ...f, socialLinks:[...f.socialLinks, { platform: SOCIAL_OPTIONS[0].value, url:'' }] }));
  const removeSocial = (i) => setForm(f=> ({ ...f, socialLinks: f.socialLinks.filter((_,idx)=>idx!==i) }));

  const handleImageChange = async (e) => {
    const f = e.target.files && e.target.files[0];
    if(!f) return;
    if(!isEditing) return;
    try{
      const fd = new FormData();
      fd.append('file', f);
      const res = await api.post('/uploads', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      const url = res?.data?.url || res?.data?.secure_url || res?.data?.result?.secure_url;
      if(url) setForm(prev => ({ ...prev, logoUrl: url }));
      else Swal.fire({ icon:'error', text:'Upload failed' });
    }catch(err){
      console.error('upload', err);
      Swal.fire({ icon:'error', text:'Upload failed' });
    }
  };

  const validate = ()=>{
    if(!form.name) return 'Name is required';
    return null;
  };

  const handleSubmit = async (e)=>{
    e && e.preventDefault();
    const err = validate();
    if(err) return Swal.fire({ icon:'error', text:err });
    setSaving(true);
    try{
      let meta = form.metadata;
      try { meta = meta ? JSON.parse(meta) : undefined; } catch(e){ meta = form.metadata }
      const payload = { ...form, metadata: meta };
      await api.post('/company', payload);
      Swal.fire({ icon:'success', text: 'Company profile saved' });
      setIsEditing(false);
    }catch(err){
      console.error('save', err);
      Swal.fire({ icon:'error', text: err?.response?.data?.message || 'Save failed' });
    }finally{ setSaving(false); }
  };

  if(loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="panel p-6 bg-white rounded shadow mx-auto">
      <div className="mb-4 text-sm text-gray-600">
        {breadcrumbItems.map((b, i)=> (
          <span key={i} className="mr-2">{b.label}{i < breadcrumbItems.length-1 && ' / '}</span>
        ))}
      </div>

      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Company Profile</h3>
        <div>
          {!isEditing && <button onClick={()=>setIsEditing(true)} className="btn btn-primary mr-2">Edit</button>}
          {isEditing && <button onClick={()=>{ setIsEditing(false); window.location.reload(); }} className="btn">Cancel</button>}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="block font-medium">Name *</label>
            <input className="form-input w-full" value={form.name} onChange={e=>updateField('name', e.target.value)} disabled={!isEditing} />
          </div>

          <div>
            <label className="block font-medium">Tagline</label>
            <input className="form-input w-full" value={form.tagline} onChange={e=>updateField('tagline', e.target.value)} disabled={!isEditing} />
          </div>
        </div>

        <div>
          <label className="block font-medium">Description</label>
          <textarea className="form-input w-full" rows={4} value={form.description} onChange={e=>updateField('description', e.target.value)} disabled={!isEditing} />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="block font-medium">Email</label>
            <input type="email" className="form-input w-full" value={form.email} onChange={e=>updateField('email', e.target.value)} disabled={!isEditing} />
          </div>
          <div>
            <label className="block font-medium">Phone</label>
            <input className="form-input w-full" value={form.phone} onChange={e=>updateField('phone', e.target.value)} disabled={!isEditing} />
          </div>
        </div>

        <div>
          <label className="block font-medium">Website</label>
          <input className="form-input w-full" value={form.website} onChange={e=>updateField('website', e.target.value)} disabled={!isEditing} />
        </div>

        <fieldset className="p-3 border rounded">
          <legend className="font-medium">Address</legend>
          <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
            <input placeholder="Line 1" className="form-input" value={form.address?.line1||''} onChange={e=>updateField('address.line1', e.target.value)} disabled={!isEditing} />
            <input placeholder="Line 2" className="form-input" value={form.address?.line2||''} onChange={e=>updateField('address.line2', e.target.value)} disabled={!isEditing} />
            <input placeholder="City" className="form-input" value={form.address?.city||''} onChange={e=>updateField('address.city', e.target.value)} disabled={!isEditing} />
            <input placeholder="State" className="form-input" value={form.address?.state||''} onChange={e=>updateField('address.state', e.target.value)} disabled={!isEditing} />
            <input placeholder="ZIP" className="form-input" value={form.address?.zip||''} onChange={e=>updateField('address.zip', e.target.value)} disabled={!isEditing} />
            <input placeholder="Country" className="form-input" value={form.address?.country||''} onChange={e=>updateField('address.country', e.target.value)} disabled={!isEditing} />
          </div>
        </fieldset>

        <div>
          <label className="block font-medium">Logo</label>
          <div className="mt-2 flex items-center">
            {form.logoUrl && <img src={form.logoUrl} alt="Logo" className="h-20 w-20 rounded border mr-4 object-cover" />}
            <input type="file" accept="image/*" className="form-input" onChange={handleImageChange} disabled={!isEditing} />
          </div>
        </div>

        <div>
          <label className="block font-medium">Social Links</label>
          <div className="space-y-2">
            {form.socialLinks.map((s, idx)=> (
              <div key={idx} className="flex gap-2">
                <select className="form-input w-30" value={s.platform||SOCIAL_OPTIONS[0].value} onChange={e=>handleSocialChange(idx,'platform', e.target.value)} disabled={!isEditing}>
                  {SOCIAL_OPTIONS.map(opt=> <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                </select>
                <input placeholder="URL" className="form-input w-40" value={s.url||''} onChange={e=>handleSocialChange(idx,'url', e.target.value)} disabled={!isEditing} />
                {isEditing && <button type="button" className="btn btn-sm" onClick={()=>removeSocial(idx)}>Remove</button>}
              </div>
            ))}
            {isEditing && <button type="button" className="btn" onClick={addSocial}>Add link</button>}
          </div>
        </div>

        <div>
          <label className="block font-medium">Opening Hours</label>
          <input className="form-input w-full" value={form.openingHours||''} onChange={e=>updateField('openingHours', e.target.value)} disabled={!isEditing} />
        </div>

        <div>
          <label className="block font-medium">Metadata (JSON)</label>
          <textarea className="form-input w-full" rows={4} value={form.metadata||''} onChange={e=>updateField('metadata', e.target.value)} disabled={!isEditing} />
        </div>

        <div className="flex gap-2">
          <button className="btn btn-primary" type="submit" disabled={!isEditing || saving}>{saving ? 'Saving...' : 'Save'}</button>
          <button type="button" className="btn" onClick={()=>window.location.reload()}>Reload</button>
        </div>
      </form>
    </div>
  );
}
