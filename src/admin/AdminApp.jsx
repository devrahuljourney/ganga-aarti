import { useEffect, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { session } from '../lib/api';
import { ToastProvider } from './hooks/useToast';
import Login from './Login';
import AdminLayout from './AdminLayout';
import EnquiriesPage from './pages/EnquiriesPage';
import ContentPage from './pages/ContentPage';
import MediaPage from './pages/MediaPage';
import './admin.css';

export default function AdminApp() {
  const [authed, setAuthed] = useState(() => Boolean(session.get()));

  useEffect(() => {
    document.documentElement.lang = 'en';
    const logout = () => setAuthed(false);
    window.addEventListener('kj-logout', logout);
    return () => window.removeEventListener('kj-logout', logout);
  }, []);

  const signOut = () => {
    session.clear();
    setAuthed(false);
  };

  return (
    <ToastProvider>
      <div className="admin">
        {authed ? (
          <Routes>
            <Route element={<AdminLayout onSignOut={signOut} />}>
              <Route index element={<EnquiriesPage />} />
              <Route path="content" element={<ContentPage />} />
              <Route path="media" element={<MediaPage />} />
              <Route path="*" element={<Navigate to="/admin" replace />} />
            </Route>
          </Routes>
        ) : (
          <Login onSuccess={() => setAuthed(true)} />
        )}
      </div>
    </ToastProvider>
  );
}
