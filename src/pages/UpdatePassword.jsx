import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../utils/supabase.js';

export default function UpdatePassword() {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const navigate = useNavigate();

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (password !== confirm) {
      return setErrorMsg("Passwords do not match.");
    }
    
    setLoading(true);
    setErrorMsg('');
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      
      alert("Password updated successfully!");
      navigate('/dashboard');
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="update-password-page" style={{paddingTop: 'calc(var(--nav-height) + var(--space-4xl))', minHeight: '100vh'}}>
      <style>{`
        .auth-card {
          width: 100%; max-width: 450px; margin: 0 auto;
          background: var(--bg-card); padding: var(--space-3xl);
          border-radius: var(--radius-2xl); box-shadow: var(--shadow-2xl);
          border: 1px solid rgba(255, 255, 255, 0.5);
          backdrop-filter: blur(10px);
        }
        .clay-input-group { display: flex; flex-direction: column; gap: var(--space-xs); margin-bottom: var(--space-lg); }
        .clay-input-group label { font-size: var(--fs-sm); font-weight: 600; color: var(--text-primary); }
        .clay-input {
          padding: 14px 16px; border-radius: var(--radius-lg); border: 1px solid var(--bg-tertiary);
          background: var(--bg-secondary); color: var(--text-primary); font-family: inherit;
          font-size: 1rem; transition: all 0.2s ease;
        }
        .clay-input:focus { outline: none; border-color: var(--clay-accent-light); box-shadow: 0 0 0 3px rgba(119, 136, 153, 0.1); }
      `}</style>
      
      <div className="container">
        <div className="auth-card">
          <div style={{textAlign: 'center', marginBottom: 'var(--space-2xl)'}}>
            <h2 style={{fontSize: 'var(--fs-h2)', marginBottom: '8px'}}>Secure Your Account</h2>
            <p style={{color: 'var(--text-secondary)'}}>Enter a new, strong password below.</p>
          </div>
          
          {errorMsg && <div style={{background: 'rgba(255,0,0,0.1)', color: 'red', padding: '12px', borderRadius: '8px', marginBottom: '16px', fontSize: '14px'}}>{errorMsg}</div>}
          
          <form onSubmit={handleUpdate}>
            <div className="clay-input-group">
              <label>New Password</label>
              <input type="password" required className="clay-input" value={password} onChange={e=>setPassword(e.target.value)} minLength="6" />
            </div>
            <div className="clay-input-group">
              <label>Confirm Password</label>
              <input type="password" required className="clay-input" value={confirm} onChange={e=>setConfirm(e.target.value)} minLength="6" />
            </div>
            <button type="submit" disabled={loading} className="clay-btn clay-btn-primary" style={{width: '100%', marginTop:'16px'}}>
              {loading ? 'Updating...' : 'Update Password'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
