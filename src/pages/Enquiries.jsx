import React, { useEffect, useState } from 'react'
import api from '../utils/axios/axiosService'
import Breadcrumb from '../components/Breadcrumb/breadcrumb.jsx';

export default function Enquiries(){
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(()=>{
    let mounted = true
    setLoading(true)
    // try using configured api wrapper first
    api.get('/contact').then(r=>{
      if(mounted) setItems(r.data?.data || [])
    }).catch(async (err)=>{
      console.error('api.get /contact failed, falling back to direct fetch', err);
      try{
        const base = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';
        const u = base.replace(/\/+$/,'') + '/api/contact';
        const resp = await fetch(u);
        if(!resp.ok) throw new Error(await resp.text());
        const body = await resp.json();
        if(mounted) setItems(body?.data || []);
      }catch(fetchErr){
        console.error('fallback fetch failed', fetchErr);
      }
    }).finally(()=>setLoading(false))
    return ()=> mounted = false
  },[])
const breadcrumbItems = [
    { label: "CMS", link: "" },
    { label: "Expertise List", link: "/cms/expertise-list" },
  ];
  return (<>
      <Breadcrumb items={breadcrumbItems} />

    <div className="panel">
        <div className="mb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h5 className="text-lg font-semibold dark:text-white-light">
            Enquiries
          </h5>
          </div>
      {loading ? <div>Loading…</div> : (
        <div className="overflow-auto">
          <table className="min-w-full bg-white">
            <thead>
              <tr>
                <th className="px-4 py-2">Name</th>
                <th className="px-4 py-2">Email</th>
                <th className="px-4 py-2">Phone</th>
                <th className="px-4 py-2">Subject</th>
                <th className="px-4 py-2">Message</th>
                <th className="px-4 py-2">Created</th>
              </tr>
            </thead>
            <tbody>
              {items.map(it=> (
                <tr key={it._id} className="border-t">
                  <td className="px-4 py-2">{it.name}</td>
                  <td className="px-4 py-2">{it.email}</td>
                  <td className="px-4 py-2">{it.phone}</td>
                  <td className="px-4 py-2">{it.subject}</td>
                  <td className="px-4 py-2">{it.message}</td>
                  <td className="px-4 py-2">{new Date(it.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
 </> )
}
