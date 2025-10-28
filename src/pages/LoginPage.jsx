import React from 'react';
import { useNavigate } from 'react-router-dom';

function LoginPage() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      background: '#f4f4f4',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h2>Log In</h2>
      <form onSubmit={handleSubmit} style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        width: 300
      }}>
        <input type="email" placeholder="Email" required style={{ padding: 10, borderRadius: 6, border: '1px solid #ccc' }} />
        <input type="password" placeholder="Password" required style={{ padding: 10, borderRadius: 6, border: '1px solid #ccc' }} />
        <button type="submit" style={{
          padding: 12,
          background: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: 6,
          cursor: 'pointer'
        }}>
          Log In
        </button>
      </form>
      <p style={{ marginTop: 20 }}>
        Don’t have an account?{' '}
        <button
          onClick={() => navigate('/get-started')}
          style={{ color: '#007bff', background: 'none', border: 'none', cursor: 'pointer' }}
        >
          Get Started
        </button>
      </p>
    </div>
  );
}

export default LoginPage;
