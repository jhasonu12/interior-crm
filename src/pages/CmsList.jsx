import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../utils/axios/axiosService";
import moment from "moment";
import Breadcrumb from "../components/Breadcrumb/breadcrumb";
import Pagination from "../components/Pagination/pagination";
import Swal from "sweetalert2";
import { useAuth } from "../context/AuthContext";

export default function CmsList() {
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [limit, setLimit] = useState(10);

  const { user } = useAuth();
  const permissions = user?.foundRole?.permission?.[0] || {};
  const canCreate = permissions?.cms?.includes("create");
  const canEdit = permissions?.cms?.includes("update");

  const navigate = useNavigate();

  useEffect(() => {
    fetchList();
  }, []);

  const fetchList = async () => {
    setLoading(true);
    try {
      const res = await api.get("/cms");
      const data = res?.data || [];
      setItems(data);
      // client-side pagination calculation
      setTotalPages(Math.max(1, Math.ceil(data.length / limit)));
      setCurrentPage(1);
    } catch (err) {
      console.error(err);
      Swal.fire({ icon: "error", text: "Failed to load CMS items" });
      setItems([]);
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const ok = await Swal.fire({ title: "Confirm", text: "Delete this item?", icon: "warning", showCancelButton: true }).then((r) => r.isConfirmed);
    if (!ok) return;
    try {
      await api.delete(`/cms/${id}`);
      Swal.fire({ icon: "success", text: "Deleted" });
      fetchList();
    } catch (err) {
      console.error(err);
      Swal.fire({ icon: "error", text: "Delete failed" });
    }
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleLimitChange = (newLimit) => {
    setLimit(newLimit);
    setTotalPages(Math.max(1, Math.ceil(items.length / newLimit)));
    setCurrentPage(1);
  };

  const filtered = items.filter((it) => {
    if (status !== "" && String(it.status) !== String(status)) return false;
    if (!searchTerm) return true;
    const s = searchTerm.toLowerCase();
    return (it.title || "").toLowerCase().includes(s) || (it.title2 || "").toLowerCase().includes(s) || (it.slugUrl || "").toLowerCase().includes(s);
  });

  const totalItems = filtered.length;
  const visible = filtered.slice((currentPage - 1) * limit, currentPage * limit);
  const breadcrumbItems = [ { label: 'CMS' }, { label: 'CMS List', link: '/dashboard/cms' } ];

  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      <div className="panel p-6 bg-white rounded shadow mx-auto">
        <div className="mb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h5 className="text-lg font-semibold dark:text-white-light">CMS List</h5>

          <div className="w-full sm:w-auto">
            <div className="flex gap-2">
              <select value={status} onChange={(e)=>setStatus(e.target.value)} className="form-input">
                <option value="">All</option>
                <option value="1">Published</option>
                <option value="0">Draft</option>
              </select>
              <input placeholder="Search" value={searchTerm} onChange={(e)=>setSearchTerm(e.target.value)} className="form-input" />
              <button className="btn" onClick={()=>{ setCurrentPage(1); }}>Search</button>
            </div>
          </div>

          
            <button className="btn btn-primary w-full sm:w-auto" onClick={()=>navigate('/dashboard/cms/new')}>New</button>
        
        </div>

        <div className="mb-5 overflow-x-auto">
          <div className="table-responsive">
            {loading ? (
              <div className="flex justify-center items-center py-10">
                <div className="spinner-border animate-spin border-4 border-t-4 border-gray-200 rounded-full w-8 h-8"></div>
              </div>
            ) : (
              <table className="min-w-[600px] w-full text-sm text-left">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Title</th>
                    <th>Slug</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th className="text-center">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {visible && visible.length > 0 ? (
                    visible.map((it, idx) => (
                      <tr key={it._id}>
                        <td className="font-bold">{(currentPage-1)*limit + idx + 1}</td>
                        <td className="whitespace-nowrap">{it.title}</td>
                        <td>{it.slugUrl}</td>
                        <td>{moment(it.createdAt).format('DD-MM-YYYY')}</td>
                        <td>
                          {it.status === 1 ? (
                            <span className="badge rounded-full bg-success/20 text-success">Published</span>
                          ) : (
                            <span className="badge rounded-full bg-danger/20 text-danger">Draft</span>
                          )}
                        </td>
                        <td className="text-center">
                          
                            <Link to={`/dashboard/cms/${it._id}`} state={{ edit: true }} className="mx-2">Edit</Link>
                        
                          <button className="btn btn-sm" onClick={()=>handleDelete(it._id)}>Delete</button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="9" className="text-center py-4">No CMS Found</td>
                    </tr>
                  )}
                </tbody>
              </table>
            )}
          </div>
        </div>

        <Pagination currentPage={currentPage} totalPages={Math.max(1, Math.ceil(totalItems/limit))} onPageChange={handlePageChange} onLimitChange={handleLimitChange} limit={limit} totalItems={totalItems} />
      </div>
    </>
  );
}
