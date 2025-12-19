import { useEffect, useState } from 'react';
import './App.css';
import Hero from './components/Hero';
import ConnectForm from './components/ConnectForm';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

type View = 'home' | 'admin';

function App() {
  const [view, setView] = useState<View>('home');
  const [token, setToken] = useState<string | null>(localStorage.getItem('adminToken'));
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (token) setView('admin');
  }, [token]);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    setToken(null);
    setView('home');
    setShowForm(false);
  };

  const handleCta = () => {
    setShowForm(true);
  };

  const handleAdminClick = () => {
    setView('admin');
    setShowForm(false);
  };

  const handleHomeClick = () => {
    setView('home');
    setShowForm(false);
  };

  return (
    <>
      {view === 'home' ? (
        <div className="full-screen home-screen">
          <header className="topbar">
            <div className="brand">ExceLink</div>
            <div className="nav-actions">
              <button className={`ghost active`} onClick={handleHomeClick}>
                Home
              </button>
              <button className="ghost" onClick={handleAdminClick}>
                Admin
              </button>
            </div>
          </header>
          <Hero onCtaClick={handleCta} />
          {showForm && (
            <div className="form-overlay">
              <ConnectForm onClose={() => setShowForm(false)} />
            </div>
          )}
        </div>
      ) : (
        <div className="full-screen admin-screen">
          <header className="topbar">
            <div className="brand">ExceLink</div>
            <div className="nav-actions">
              <button className="ghost" onClick={handleHomeClick}>
                Home
              </button>
              <button className={`ghost active`} onClick={handleAdminClick}>
                Admin
              </button>
            </div>
          </header>
          {token ? (
            <AdminDashboard onLogout={handleLogout} />
          ) : (
            <AdminLogin onLogin={(t) => setToken(t)} />
          )}
        </div>
      )}
      <ToastContainer position="top-center" />
    </>
  );
}

export default App;
