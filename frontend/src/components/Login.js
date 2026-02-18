import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Login({ onLogin }) {
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const toggleMode = () => {
    setIsLoginMode(!isLoginMode);
    setError('');
    setFormData({ username: '', email: '', password: '' });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const endpoint = isLoginMode ? '/api/auth/login' : '/api/auth/register';
      const data = isLoginMode ? { email: formData.email, password: formData.password } : formData;
      const res = await axios.post(endpoint, data);
      if (res.data.success) {
        onLogin(res.data.token, res.data.user);
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100" style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>
      <div className="card p-4 shadow" style={{minWidth: '320px', maxWidth: '420px', width: '100%'}}>
        <h2 className="mb-4 text-center">{isLoginMode ? 'Login' : 'Register'}</h2>
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleSubmit}>
          {!isLoginMode && (
            <div className="mb-3">
              <label htmlFor="username" className="form-label">Username</label>
              <input type="text" id="username" name="username" value={formData.username} onChange={handleChange} required={!isLoginMode} minLength={3} className="form-control" placeholder="Enter username"/>
            </div>
          )}
          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email address</label>
            <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className="form-control" placeholder="Enter email"/>
          </div>
          <div className="mb-4">
            <label htmlFor="password" className="form-label">Password</label>
            <input type="password" id="password" name="password" value={formData.password} onChange={handleChange} required minLength={6} className="form-control" placeholder="Enter password"/>
          </div>
          <button type="submit" className="btn btn-primary w-100" disabled={loading}>
            {loading ? 'Please wait...' : isLoginMode ? 'Login' : 'Register'}
          </button>
        </form>
        <p className="text-center mt-3 mb-0">
          {isLoginMode ? "Don't have an account? " : "Already have an account? "}
          <button type="button" onClick={toggleMode} className="btn btn-link p-0 align-baseline">
            {isLoginMode ? 'Register' : 'Login'}
          </button>
        </p>
      </div>
    </div>
  );
}

export default Login;
