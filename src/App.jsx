import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import AuthProvider from './auth/AuthProvider'
import CategoryList from './pages/CategoryList'
import CategoryForm from './pages/CategoryForm'
import ProjectList from './pages/ProjectList'
import ProjectForm from './pages/ProjectForm'
import PrivateRoute from './components/PrivateRoute'
import PublicRoute from './components/PublicRoute'
import Home from './pages/Home'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import CompanyProfile from './pages/CompanyProfile'
import Enquiries from './pages/Enquiries'
import CmsList from './pages/CmsList'
import CmsForm from './pages/CmsForm'
import TestimonialList from './pages/TestimonialList'
import TestimonialForm from './pages/TestimonialForm'
import TeamList from './pages/TeamList'
import TeamForm from './pages/TeamForm'
import ProcessList from './pages/ProcessList'
import ProcessForm from './pages/ProcessForm'
import MainLayout from './layouts/MainLayout'
import { useAuth } from './context/AuthContext'

const RootRedirect = () => {
  const { isAuthenticated } = useAuth()
  
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }
  return <Navigate to="/login" replace />
}

export default function App(){
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="app">
          <Routes>
            <Route path="/" element={<RootRedirect />} />
            <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
            <Route path="/dashboard" element={<PrivateRoute><MainLayout><Dashboard /></MainLayout></PrivateRoute>} />
            <Route path="/dashboard/company-profile" element={<PrivateRoute><MainLayout><CompanyProfile /></MainLayout></PrivateRoute>} />
            <Route path="/dashboard/enquiries" element={<PrivateRoute><MainLayout><Enquiries /></MainLayout></PrivateRoute>} />
            <Route path="/dashboard/cms" element={<PrivateRoute><MainLayout><CmsList /></MainLayout></PrivateRoute>} />
            <Route path="/dashboard/cms/new" element={<PrivateRoute><MainLayout><CmsForm /></MainLayout></PrivateRoute>} />
            <Route path="/dashboard/cms/:id" element={<PrivateRoute><MainLayout><CmsForm /></MainLayout></PrivateRoute>} />
            <Route path="/dashboard/testimonials" element={<PrivateRoute><MainLayout><TestimonialList /></MainLayout></PrivateRoute>} />
            <Route path="/dashboard/testimonials/new" element={<PrivateRoute><MainLayout><TestimonialForm /></MainLayout></PrivateRoute>} />
            <Route path="/dashboard/testimonials/:id" element={<PrivateRoute><MainLayout><TestimonialForm /></MainLayout></PrivateRoute>} />
            <Route path="/dashboard/team" element={<PrivateRoute><MainLayout><TeamList /></MainLayout></PrivateRoute>} />
            <Route path="/dashboard/team/new" element={<PrivateRoute><MainLayout><TeamForm /></MainLayout></PrivateRoute>} />
            <Route path="/dashboard/team/:id" element={<PrivateRoute><MainLayout><TeamForm /></MainLayout></PrivateRoute>} />
            <Route path="/dashboard/process" element={<PrivateRoute><MainLayout><ProcessList /></MainLayout></PrivateRoute>} />
            <Route path="/dashboard/process/new" element={<PrivateRoute><MainLayout><ProcessForm /></MainLayout></PrivateRoute>} />
            <Route path="/dashboard/process/:id" element={<PrivateRoute><MainLayout><ProcessForm /></MainLayout></PrivateRoute>} />
              <Route path="/dashboard/categories" element={<PrivateRoute><MainLayout><CategoryList /></MainLayout></PrivateRoute>} />
              <Route path="/dashboard/categories/new" element={<PrivateRoute><MainLayout><CategoryForm /></MainLayout></PrivateRoute>} />
              <Route path="/dashboard/categories/:id" element={<PrivateRoute><MainLayout><CategoryForm /></MainLayout></PrivateRoute>} />
                      <Route path="/dashboard/projects" element={<PrivateRoute><MainLayout><ProjectList /></MainLayout></PrivateRoute>} />
                      <Route path="/dashboard/projects/new" element={<PrivateRoute><MainLayout><ProjectForm /></MainLayout></PrivateRoute>} />
                      <Route path="/dashboard/projects/:id" element={<PrivateRoute><MainLayout><ProjectForm /></MainLayout></PrivateRoute>} />
          </Routes>
        </div>
      </BrowserRouter>
    </AuthProvider>
  )
}
