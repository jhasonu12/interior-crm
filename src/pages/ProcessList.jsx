import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/axios/axiosService';
import Swal from 'sweetalert2';

export default function ProcessList() {
  const navigate = useNavigate();
  const [processes, setProcesses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    setLoading(true);
    try {
      const res = await api.get('/process');
      setProcesses(res?.data || []);
    } catch (err) {
      console.error(err);
      Swal.fire({ icon: 'error', text: 'Failed to load processes' });
    } finally {
      setLoading(false);
    }
  }

  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      icon: 'warning',
      title: 'Confirm Delete',
      text: 'Are you sure?',
      showCancelButton: true,
      confirmButtonText: 'Delete',
    });

    if (!confirm.isConfirmed) return;

    try {
      await api.delete(`/process/${id}`);
      Swal.fire({ icon: 'success', text: 'Deleted successfully' });
      load();
    } catch (err) {
      console.error(err);
      Swal.fire({ icon: 'error', text: 'Delete failed' });
    }
  };

  if (loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="panel2 p-6 bg-white rounded shadow">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">Processes</h2>
        <button onClick={() => navigate('/dashboard/process/new')} className="btn btn-primary">
          + New Process
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left py-3 px-4">Title</th>
              <th className="text-left py-3 px-4">Number</th>
              <th className="text-left py-3 px-4">Order</th>
              <th className="text-left py-3 px-4">Status</th>
              <th className="text-left py-3 px-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {processes.map((item) => (
              <tr key={item._id} className="border-b hover:bg-gray-50">
                <td className="py-3 px-4">{item.title}</td>
                <td className="py-3 px-4">{item.number}</td>
                <td className="py-3 px-4">{item.order}</td>
                <td className="py-3 px-4">{item.status === 1 ? 'Published' : 'Draft'}</td>
                <td className="py-3 px-4">
                  <button
                    onClick={() => navigate(`/dashboard/process/${item._id}`)}
                    className="text-blue-600 mr-3 hover:underline"
                  >
                    Edit
                  </button>
                  <button onClick={() => handleDelete(item._id)} className="text-red-600 hover:underline">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {processes.length === 0 && <p className="text-gray-500 text-center py-6">No processes found</p>}
    </div>
  );
}
