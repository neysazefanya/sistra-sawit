import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Loading from './components/Loading';
import MainLayout from './layouts/MainLayout';
import './index.css';

// Lazy loading components
const Login = lazy(() => import('./pages/auth/Login'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Shipments = lazy(() => import('./pages/Shipments'));    
const Blocks = lazy(() => import('./pages/Blocks'));          
const Reports = lazy(() => import('./pages/Reports'));        
const Settings = lazy(() => import('./pages/Settings'));      
const About = lazy(() => import('./pages/About'));            
const Profile = lazy(() => import('./pages/Profile')); 

function App() {
  // Cek status login dari localStorage
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

  // Komponen wrapper untuk halaman yang butuh MainLayout
  const PageWrapper = ({ children }) => (
    <MainLayout>
      <Suspense fallback={<Loading />}>
        {children}
      </Suspense>
    </MainLayout>
  );

  return (
    <BrowserRouter>
      <Suspense fallback={<Loading />}>
        <Routes>
          {/* Halaman Login */}
          <Route 
            path="/login" 
            element={isLoggedIn ? <Navigate to="/" replace /> : <Login />} 
          />
          
          {/* Halaman Dashboard */}
          <Route 
            path="/" 
            element={
              isLoggedIn ? (
                <PageWrapper>
                  <Dashboard />
                </PageWrapper>
              ) : (
                <Navigate to="/login" replace />
              )
            } 
          />

          {/* Halaman Profile - PERBAIKAN DI SINI */}
          <Route 
            path="/profile" 
            element={
              isLoggedIn ? (
                <PageWrapper>
                  <Profile />
                </PageWrapper>
              ) : (
                <Navigate to="/login" replace />
              )
            } 
          />

          {/* Halaman Pengiriman */}
          <Route 
            path="/shipments" 
            element={
              isLoggedIn ? (
                <PageWrapper>
                  <Shipments />
                </PageWrapper>
              ) : (
                <Navigate to="/login" replace />
              )
            } 
          />

          {/* Halaman Blok Lahan */}
          <Route 
            path="/blocks" 
            element={
              isLoggedIn ? (
                <PageWrapper>
                  <Blocks />
                </PageWrapper>
              ) : (
                <Navigate to="/login" replace />
              )
            } 
          />

          {/* Halaman Laporan */}
          <Route 
            path="/reports" 
            element={
              isLoggedIn ? (
                <PageWrapper>
                  <Reports />
                </PageWrapper>
              ) : (
                <Navigate to="/login" replace />
              )
            } 
          />

          {/* Halaman Pengaturan */}
          <Route 
            path="/settings" 
            element={
              isLoggedIn ? (
                <PageWrapper>
                  <Settings />
                </PageWrapper>
              ) : (
                <Navigate to="/login" replace />
              )
            } 
          />

          {/* Halaman Tentang */}
          <Route 
            path="/about" 
            element={
              isLoggedIn ? (
                <PageWrapper>
                  <About />
                </PageWrapper>
              ) : (
                <Navigate to="/login" replace />
              )
            } 
          />
          
          {/* 404 - Redirect */}
          <Route 
            path="*" 
            element={<Navigate to={isLoggedIn ? "/" : "/login"} replace />} 
          />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;