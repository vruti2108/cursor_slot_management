import { useState } from 'react';
import { useForm } from 'react-hook-form';
import api from '../api';
import './Form.css';
import { toast } from 'react-toastify';

interface Props {
  onLogin: (token: string) => void;
}

interface LoginValues {
  email: string;
  password: string;
}

const AdminLogin = ({ onLogin }: Props) => {
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit } = useForm<LoginValues>();

  const onSubmit = async (values: LoginValues) => {
    setLoading(true);
    try {
      const res = await api.post('/auth/login', values);
      localStorage.setItem('adminToken', res.data.token);
      toast.success('Logged in');
      onLogin(res.data.token);
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-full">
      <section className="card form-card-full">
        <div className="form-header">
          <div>
            <p className="eyebrow">Admin</p>
            <h2>ExceLink Dashboard Login</h2>
            <p className="subtitle">Sign in to manage connection requests</p>
          </div>
        </div>
        <form className="form-grid" onSubmit={handleSubmit(onSubmit)}>
          <div className="field">
            <label>Email</label>
            <input placeholder="admin@ceo.com" {...register('email', { required: true })} />
          </div>
          <div className="field">
            <label>Password</label>
            <input type="password" placeholder="••••••" {...register('password', { required: true })} />
          </div>
          <div className="actions">
            <button className="primary" type="submit" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
};

export default AdminLogin;

