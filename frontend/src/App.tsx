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

  useEffect(() => {
    if (token) setView('admin');
  }, [token]);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    setToken(null);
    setView('home');
  };

  const handleCta = () => {
    setView('home');
    setTimeout(() => {
      document.getElementById('connect-form')?.scrollIntoView({ behavior: 'smooth' });
    }, 20);
  };

  return (
    <>
      <div className="container">
        <header className="topbar">
          <div className="brand">CEO Connect</div>
          <div className="nav-actions">
            <button className={`ghost ${view === 'home' ? 'active' : ''}`} onClick={() => setView('home')}>
              Home
            </button>
            <button className={`ghost ${view === 'admin' ? 'active' : ''}`} onClick={() => setView('admin')}>
              Admin
            </button>
          </div>
        </header>

        <Hero onCtaClick={handleCta} />
        <ConnectForm />

        {view === 'admin' && (
          <>
            {token ? (
              <AdminDashboard onLogout={handleLogout} />
            ) : (
              <AdminLogin onLogin={(t) => setToken(t)} />
            )}
          </>
        )}
      </div>
      <ToastContainer position="top-right" />
    </>
  );
}

export default App;
