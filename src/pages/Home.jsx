import React from 'react';
import { Link } from 'react-router-dom';

export default function Home(){
  return (
    <div>
      <h2 className="text-2xl font-bold">Welcome to Mint CRM</h2>
      <p className="mt-4">This is a public home page. Please <Link to="/login" className="text-blue-600">login</Link> to access the dashboard.</p>
    </div>
  )
}
