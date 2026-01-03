import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import api from '../utils/axios/axiosService';
import Swal from 'sweetalert2';
import { Editor } from '@tinymce/tinymce-react';

export default function CmsForm(){
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(!!id);
  const [saving, setSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(!id);
  const empty = { addBy:'', title:'', description:'', title2:'', description2:'', image1:'', image2:'', slugUrl:'', seo:{}, status:0 };
  const [form, setForm] = useState(empty);
  const [editorKeyDesc, setEditorKeyDesc] = useState(0);
  const [editorKeyDesc2, setEditorKeyDesc2] = useState(0);

  const handleEditorChange = (content, langOrField, maybeField) => {
    // Support calls like handleEditorChange(content, 'description')
    // or handleEditorChange(content, 'hi', 'description2') as in your example.
    if (maybeField) {
      updateField(maybeField, content);
    } else if (langOrField) {
      updateField(langOrField, content);
    }
  };

  const breadcrumbItems = [ { label: 'CMS' }, { label: id ? 'Edit' : 'Create', link: id ? `/dashboard/cms/${id}` : '/dashboard/cms/new' } ];

  useEffect(()=>{ if(id) load(); },[id]);

  async function load(){
    setLoading(true);
    try{
      const res = await api.get(`/cms/${id}`);
      setForm(res?.data || empty);
      // If navigated from list with edit state, open directly in edit mode
      const startEdit = Boolean(location && location.state && location.state.edit);
      setIsEditing(startEdit ? true : false);
    }catch(err){ console.error(err); Swal.fire({ icon:'error', text:'Failed to load item' }); }
    finally{ setLoading(false); }
  }

  const updateField = (path, value) => {
    if(path.startsWith('seo.')){
      const k = path.split('.')[1];
      setForm(f=> ({ ...f, seo: { ...f.seo, [k]: value } }));
      return;
    }
    setForm(f=> ({ ...f, [path]: value }));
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

  const handleSubmit = async (e) => {
    e && e.preventDefault();
    if(!form.title || !form.slugUrl || !form.addBy) return Swal.fire({ icon:'error', text:'addBy, title and slugUrl are required' });
    setSaving(true);
    try{
      if(id) await api.put(`/cms/${id}`, form);
      else await api.post('/cms', form);
      Swal.fire({ icon:'success', text: id ? 'Updated' : 'Created' });
      navigate('/dashboard/cms');
    }catch(err){ console.error(err); Swal.fire({ icon:'error', text: err?.response?.data?.error || 'Save failed' }); }
    finally{ setSaving(false); }
  };

  if(loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="panel2 p-6 bg-white rounded shadow mx-auto">
      <div className="mb-4 text-sm text-gray-600">
        {breadcrumbItems.map((b, i)=> (
          <span key={i} className="mr-2">{b.label}{i < breadcrumbItems.length-1 && ' / '}</span>
        ))}
      </div>

      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">{id ? 'Edit CMS' : 'Create CMS'}</h3>
        <div>
          {!isEditing && id && <button onClick={()=>setIsEditing(true)} className="btn btn-primary mr-2">Edit</button>}
          {isEditing && <button onClick={()=>{ setIsEditing(false); if(id) load(); else navigate('/dashboard/cms'); }} className="btn">Cancel</button>}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block font-medium">Added By</label>
            <input className="form-input w-full" placeholder="Added By" value={form.addBy||''} onChange={e=>updateField('addBy', e.target.value)} disabled={!isEditing} />
          </div>

          <div>
            <label className="block font-medium">Title</label>
            <input className="form-input w-full" placeholder="Title" value={form.title||''} onChange={e=>updateField('title', e.target.value)} disabled={!isEditing} />
          </div>

          <div>
            <label className="block font-medium">Title 2</label>
            <input className="form-input w-full" placeholder="Title 2" value={form.title2||''} onChange={e=>updateField('title2', e.target.value)} disabled={!isEditing} />
          </div>

          <div>
            <label className="block font-medium">Slug URL</label>
            <input className="form-input w-full" placeholder="Slug URL" value={form.slugUrl||''} onChange={e=>updateField('slugUrl', e.target.value)} disabled={!isEditing} />
          </div>

          <div>
            <label className="block font-medium">Description</label>
            {isEditing ? (
              <div>
                <Editor
                  key={`desc-${editorKeyDesc}`}
                  apiKey="umcjopttvh46ojt8bh7rls0pqhpmvjzk5gv2lpvmnxh35zo0"
                  tinymceScriptSrc="https://cdn.tiny.cloud/1/umcjopttvh46ojt8bh7rls0pqhpmvjzk5gv2lpvmnxh35zo0/tinymce/6/tinymce.min.js"
                  value={form.description || ''}
                  init={{
                    inline: true,
                    extended_valid_elements: '*[*]',
                    valid_children: '+body[style]',
                    valid_classes: '*',
                    verify_html: false,
                    entity_encoding: 'raw',
                    cleanup: false,
                    convert_urls: false,
                    plugins: [
                      'anchor',
                      'autolink',
                      'charmap',
                      'codesample',
                      'emoticons',
                      'image',
                      'link',
                      'lists',
                      'media',
                      'searchreplace',
                      'table',
                      'visualblocks',
                      'wordcount',
                      'checklist',
                      'mediaembed',
                      'casechange',
                      'export',
                      'formatpainter',
                      'pageembed',
                      'a11ychecker',
                      'tinymcespellchecker',
                      'permanentpen',
                      'powerpaste',
                      'advtable',
                      'advcode',
                      'editimage',
                      'advtemplate',
                      'ai',
                      'mentions',
                      'tinycomments',
                      'tableofcontents',
                      'footnotes',
                      'mergetags',
                      'autocorrect',
                      'typography',
                      'inlinecss',
                      'markdown',
                      'importword',
                      'exportword',
                      'exportpdf'
                    ],
                    toolbar:
                      'undo redo | blocks fontfamily fontsize | bold italic underline strikethrough | link image media table mergetags | addcomment showcomments | spellcheckdialog a11ycheck typography | align lineheight | checklist numlist bullist indent outdent | emoticons charmap | removeformat',
                    tinycomments_mode: 'embedded',
                    tinycomments_author: 'Author name',
                    mergetags_list: [
                      { value: 'First.Name', title: 'First Name' },
                      { value: 'Email', title: 'Email' }
                    ],
                    ai_request: (request, respondWith) =>
                      respondWith.string(() => Promise.reject('See docs to implement AI Assistant')),
                  }}
                  onEditorChange={(content) => handleEditorChange(content, 'description')}
                />
              </div>
            ) : (
              <div className="form-input w-full" style={{ minHeight: 120 }} dangerouslySetInnerHTML={{ __html: form.description || '' }} />
            )}
          </div>

          <div>
            <label className="block font-medium">Description 2</label>
            {isEditing ? (
              <div>
                <Editor
                  key={`desc2-${editorKeyDesc2}`}
                  apiKey="umcjopttvh46ojt8bh7rls0pqhpmvjzk5gv2lpvmnxh35zo0"
                  tinymceScriptSrc="https://cdn.tiny.cloud/1/umcjopttvh46ojt8bh7rls0pqhpmvjzk5gv2lpvmnxh35zo0/tinymce/6/tinymce.min.js"
                  value={form.description2 || ''}
                  init={{
                    extended_valid_elements: '*[*]',
                    valid_children: '+body[style]',
                    valid_classes: '*',
                    verify_html: false,
                    entity_encoding: 'raw',
                    cleanup: false,
                    convert_urls: false,
                    plugins: [
                      'anchor',
                      'autolink',
                      'charmap',
                      'codesample',
                      'emoticons',
                      'image',
                      'link',
                      'lists',
                      'media',
                      'searchreplace',
                      'table',
                      'visualblocks',
                      'wordcount',
                      'checklist',
                      'mediaembed',
                      'casechange',
                      'export',
                      'formatpainter',
                      'pageembed',
                      'a11ychecker',
                      'tinymcespellchecker',
                      'permanentpen',
                      'powerpaste',
                      'advtable',
                      'advcode',
                      'editimage',
                      'advtemplate',
                      'ai',
                      'mentions',
                      'tinycomments',
                      'tableofcontents',
                      'footnotes',
                      'mergetags',
                      'autocorrect',
                      'typography',
                      'inlinecss',
                      'markdown',
                      'importword',
                      'exportword',
                      'exportpdf'
                    ],
                    toolbar:
                      'undo redo | blocks fontfamily fontsize | bold italic underline strikethrough | link image media table mergetags | addcomment showcomments | spellcheckdialog a11ycheck typography | align lineheight | checklist numlist bullist indent outdent | emoticons charmap | removeformat',
                    tinycomments_mode: 'embedded',
                    tinycomments_author: 'Author name',
                    mergetags_list: [
                      { value: 'First.Name', title: 'First Name' },
                      { value: 'Email', title: 'Email' }
                    ],
                    ai_request: (request, respondWith) =>
                      respondWith.string(() => Promise.reject('See docs to implement AI Assistant')),
                  }}
                  onEditorChange={(content) => handleEditorChange(content, 'hi', 'description2')}
                />
              </div>
            ) : (
              <div className="form-input w-full" style={{ minHeight: 120 }} dangerouslySetInnerHTML={{ __html: form.description2 || '' }} />
            )}
          </div>
          <div>
            <label className="block font-medium">Image 1</label>
            <div className="mt-2 flex items-center">
              {form.image1 && <img src={form.image1} alt="img1" className="h-20 w-20 rounded border mr-4 object-cover" />}
              <input className="form-input" type="file" accept="image/*" onChange={e=>handleUpload(e,'image1')} disabled={!isEditing} />
            </div>
          </div>
          <div>
            <label className="block font-medium">Image 2</label>
            <div className="mt-2 flex items-center">
              {form.image2 && <img src={form.image2} alt="img2" className="h-20 w-20 rounded border mr-4 object-cover" />}
              <input className="form-input" type="file" accept="image/*" onChange={e=>handleUpload(e,'image2')} disabled={!isEditing} />
            </div>
          </div>
        </div>


        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block font-medium">SEO Meta Title</label>
            <input className="form-input w-full" placeholder="SEO Meta Title" value={form.seo?.metaTitle||''} onChange={e=>updateField('seo.metaTitle', e.target.value)} disabled={!isEditing} />
          </div>
          <div>
            <label className="block font-medium">SEO Meta Description</label>
            <input className="form-input w-full" placeholder="SEO Meta Description" value={form.seo?.metaDescription||''} onChange={e=>updateField('seo.metaDescription', e.target.value)} disabled={!isEditing} />
          </div>
          <div>
            <label className="block font-medium">SEO Meta Keyword</label>
            <input className="form-input w-full" placeholder="SEO Meta Keyword" value={form.seo?.metaKeyword||''} onChange={e=>updateField('seo.metaKeyword', e.target.value)} disabled={!isEditing} />
          </div>
          <div>
            <label className="block font-medium">OG Title</label>
            <input className="form-input w-full" placeholder="OG Title" value={form.seo?.ogTitle||''} onChange={e=>updateField('seo.ogTitle', e.target.value)} disabled={!isEditing} />
          </div>
          <div>
            <label className="block font-medium">OG Description</label>
            <input className="form-input w-full" placeholder="OG Description" value={form.seo?.ogDescription||''} onChange={e=>updateField('seo.ogDescription', e.target.value)} disabled={!isEditing} />
          </div>
          <div>
            <label className="block font-medium">OG Image</label>
            <div className="mt-2 flex items-center">
              {form.seo?.ogImage && <img src={form.seo.ogImage} alt="og" className="h-20 w-20 rounded border mr-4 object-cover" />}
              <input className="form-input" type="file" accept="image/*" onChange={e=>handleUpload(e,'seo.ogImage')} disabled={!isEditing} />
            </div>
            <input className="form-input w-full mt-2" placeholder="OG Image URL" value={form.seo?.ogImage||''} onChange={e=>updateField('seo.ogImage', e.target.value)} disabled={!isEditing} />
          </div>
          <div>
            <label className="block font-medium">Status</label>
            <select className="form-input w-full" value={form.status||0} onChange={e=>updateField('status', Number(e.target.value))} disabled={!isEditing}>
              <option value={0}>Draft</option>
              <option value={1}>Published</option>
            </select>
          </div>
        </div>

        <div className="flex gap-2">
          <button className="btn btn-primary" type="submit" disabled={!isEditing || saving}>{saving ? 'Saving...' : (id ? 'Update' : 'Create')}</button>
          <button type="button" className="btn" onClick={()=>{ if(id) load(); else navigate('/dashboard/cms'); }}>Reload</button>
        </div>
      </form>
    </div>
  );
}
