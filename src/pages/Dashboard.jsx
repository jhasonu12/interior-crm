import React from 'react';
import { useAuth } from '../auth/AuthProvider';

export default function Dashboard(){
  const auth = useAuth();
  return (
    <div>
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Dashboard</h2>
        <div>
          <span className="mr-4">{auth.user?.name}</span>
          <button className="px-3 py-1 bg-red-500 text-white rounded" onClick={() => auth.logout()}>Logout</button>
        </div>
      </div>
      <p className="mt-4">Protected content goes here.</p>
    </div>
  )
}
