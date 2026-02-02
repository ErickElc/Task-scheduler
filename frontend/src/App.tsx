import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts';
import { Header } from './components';
import { LoginPage, RegisterPage, HomePage } from './pages';
import './App.css';

/**
 * Main content with routing
 */
const AppContent: React.FC = () => {
  const { user, loading, logout } = useAuth();

  // Show loading spinner while checking auth
  if (loading) {
    return (
      <div className="app-loading">
        <div className="app-spinner" />
      </div>
    );
  }

  return (
    <>
      <Header
        isAuthenticated={!!user}
        userName={user?.name}
        onLogout={logout}
      />
      <main className="app-main">
        <Routes>
          {/* Public home page - no auth required */}
          <Route path="/" element={<HomePage />} />

          {/* Auth pages - redirect to home if already logged in */}
          <Route
            path="/login"
            element={user ? <Navigate to="/" replace /> : <LoginPage />}
          />
          <Route
            path="/register"
            element={user ? <Navigate to="/" replace /> : <RegisterPage />}
          />

          {/* Catch all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  );
};

/**
 * Main App component
 */
function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
