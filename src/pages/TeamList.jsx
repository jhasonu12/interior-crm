import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../utils/axios/axiosService';
import Breadcrumb from '../components/Breadcrumb/breadcrumb';
import Pagination from '../components/Pagination/pagination';
import Swal from 'sweetalert2';

export default function TeamList(){
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const navigate = useNavigate();

  useEffect(()=>{ fetchList(); }, []);

  const fetchList = async ()=>{
    setLoading(true);
    try{
      const res = await api.get('/team');
      setItems(res?.data || []);
    }catch(err){ console.error(err); Swal.fire({ icon:'error', text:'Failed to load team members' }); }
    finally{ setLoading(false); }
  };

  const handleDelete = async (id) => {
    const ok = await Swal.fire({ title: 'Confirm', text: 'Delete this team member?', icon: 'warning', showCancelButton:true }).then(r=>r.isConfirmed);
    if(!ok) return;
    try{ await api.delete(`/team/${id}`); Swal.fire({ icon:'success', text:'Deleted' }); fetchList(); }
    catch(err){ console.error(err); Swal.fire({ icon:'error', text:'Delete failed' }); }
  };

  const totalItems = items.length;
  const visible = items.slice((currentPage-1)*limit, currentPage*limit);
  const breadcrumbItems = [{ label: 'Team' }, { label: 'List', link: '/dashboard/team' }];

  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      <div className="panel p-6 bg-white rounded shadow mx-auto">
        <div className="mb-5 flex justify-between items-center">
          <h5 className="text-lg font-semibold">Team Members</h5>
          <div>
            <button className="btn btn-primary" onClick={()=>navigate('/dashboard/team/new')}>New</button>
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
                  <th>Role</th>
                  <th>Image</th>
                  <th>Date</th>
                  <th className="text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                {visible && visible.length > 0 ? visible.map((it, idx)=>(
                  <tr key={it._id}>
                    <td className="font-bold">{(currentPage-1)*limit + idx + 1}</td>
                    <td>{it.name}</td>
                    <td>{it.role || '-'}</td>
                    <td>{it.image ? <img className="w-10 h-10 object-contain" src={it.image} alt={it.name} /> : '-'}</td>
                    <td>{new Date(it.createdAt).toLocaleDateString()}</td>
                    <td className="text-center">
                      <Link to={`/dashboard/team/${it._id}`} state={{ edit: true }} className="mx-2">Edit</Link>
                      <button className="btn btn-sm" onClick={()=>handleDelete(it._id)}>Delete</button>
                    </td>
                  </tr>
                )) : (
                  <tr><td colSpan="6" className="text-center py-4">No team members found</td></tr>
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
