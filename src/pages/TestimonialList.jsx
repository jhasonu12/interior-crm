import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../utils/axios/axiosService';
import Breadcrumb from '../components/Breadcrumb/breadcrumb';
import Pagination from '../components/Pagination/pagination';
import Swal from 'sweetalert2';

export default function TestimonialList(){
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const navigate = useNavigate();

  useEffect(()=>{ fetchList(); }, []);

  const fetchList = async ()=>{
    setLoading(true);
    try{
      const res = await api.get('/testimonials');
      setItems(res?.data || []);
    }catch(err){ console.error(err); Swal.fire({ icon:'error', text:'Failed to load testimonials' }); }
    finally{ setLoading(false); }
  };

  const handleDelete = async (id) => {
    const ok = await Swal.fire({ title: 'Confirm', text: 'Delete this testimonial?', icon: 'warning', showCancelButton:true }).then(r=>r.isConfirmed);
    if(!ok) return;
    try{ await api.delete(`/testimonials/${id}`); Swal.fire({ icon:'success', text:'Deleted' }); fetchList(); }
    catch(err){ console.error(err); Swal.fire({ icon:'error', text:'Delete failed' }); }
  };

  const totalItems = items.length;
  const visible = items.slice((currentPage-1)*limit, currentPage*limit);
  const breadcrumbItems = [{ label: 'Testimonials' }, { label: 'List', link: '/dashboard/testimonials' }];

  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      <div className="panel p-6 bg-white rounded shadow mx-auto">
        <div className="mb-5 flex justify-between items-center">
          <h5 className="text-lg font-semibold">Testimonials</h5>
          <div>
            <button className="btn btn-primary" onClick={()=>navigate('/dashboard/testimonials/new')}>New</button>
          </div>
        </div>

        <div className="overflow-x-auto">
          {loading ? (
            <div className="py-10 text-center">Loading...</div>
          ) : (
            <table className="min-w-[600px] w-full text-sm text-left">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Position</th>
                  <th>Quote</th>
                  <th>Rating</th>
                  <th>Date</th>
                  <th className="text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                {visible && visible.length > 0 ? visible.map((it, idx)=>(
                  <tr key={it._id}>
                    <td className="font-bold">{(currentPage-1)*limit + idx + 1}</td>
                    <td>{it.name}</td>
                    <td>{it.position || '-'}</td>
                    <td className="max-w-xl truncate">{it.quote || '-'}</td>
                    <td>{it.rating || '-'}</td>
                    <td>{new Date(it.createdAt).toLocaleDateString()}</td>
                    <td className="text-center">
                      <Link to={`/dashboard/testimonials/${it._id}`} state={{ edit: true }} className="mx-2">Edit</Link>
                      <button className="btn btn-sm" onClick={()=>handleDelete(it._id)}>Delete</button>
                    </td>
                  </tr>
                )) : (
                  <tr><td colSpan="7" className="text-center py-4">No testimonials found</td></tr>
                )}
              </tbody>
            </table>
          )}
        </div>

        <Pagination currentPage={currentPage} totalPages={Math.max(1, Math.ceil(totalItems/limit))} onPageChange={setCurrentPage} onLimitChange={(l)=>{ setLimit(l); setCurrentPage(1); }} limit={limit} totalItems={totalItems} />
      </div>
    </>
  );
}
