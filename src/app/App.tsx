import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { BankProvider, useBankContext } from '@/app/contexts/BankContext';
import { Toaster } from '@/app/components/ui/sonner';

// Auth
import { Login } from '@/app/components/auth/Login';
import { Register } from '@/app/components/auth/Register';

// Shared
import { Header } from '@/app/components/shared/Header';

// Client
import { Dashboard } from '@/app/components/client/Dashboard';
import { Depot } from '@/app/components/client/Depot';
import { Chatbot } from '@/app/components/client/Chatbot';
import { Comptes } from '@/app/components/client/Comptes';
import { Cartes } from '@/app/components/client/Cartes';
import { Virement } from '@/app/components/client/Virement';
import { Retrait } from '@/app/components/client/Retrait';
import { Credit } from '@/app/components/client/Credit';
import { Profile } from '@/app/components/client/Profile';

// Admin
import { AdminDashboard } from '@/app/components/admin/AdminDashboard';

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const { currentUser } = useBankContext();
  return currentUser ? <>{children}</> : <Navigate to="/login" />;
}

function AdminRoute({ children }: { children: React.ReactNode }) {
  const { currentUser } = useBankContext();
  return currentUser?.role === 'admin' ? <>{children}</> : <Navigate to="/dashboard" />;
}

function AppContent() {
  const { currentUser } = useBankContext();

  return (
    <div className="min-h-screen bg-gray-50">
      {currentUser && <Header />}
      <main className={currentUser ? 'container mx-auto px-4 py-8' : ''}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/comptes"
            element={
              <PrivateRoute>
                <Comptes />
              </PrivateRoute>
            }
          />
          <Route
            path="/cartes"
            element={
              <PrivateRoute>
                <Cartes />
              </PrivateRoute>
            }
          />
          <Route
            path="/depot"
            element={
              <PrivateRoute>
                <Depot />
              </PrivateRoute>
            }
          />
          <Route
            path="/retrait"
            element={
              <PrivateRoute>
                <Retrait />
              </PrivateRoute>
            }
          />
          <Route
            path="/virement"
            element={
              <PrivateRoute>
                <Virement />
              </PrivateRoute>
            }
          />
          <Route
            path="/credit"
            element={
              <PrivateRoute>
                <Credit />
              </PrivateRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <PrivateRoute>
                <Profile />
              </PrivateRoute>
            }
          />
          <Route
            path="/chatbot"
            element={
              <PrivateRoute>
                <Chatbot />
              </PrivateRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            }
          />
          <Route path="/" element={<Navigate to="/login" />} />
        </Routes>
      </main>
      <Toaster richColors position="top-right" />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <BankProvider>
        <AppContent />
      </BankProvider>
    </BrowserRouter>
  );
}
