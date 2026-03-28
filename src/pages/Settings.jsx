import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext.jsx';
import { supabase } from '../utils/supabase.js';

export default function Settings() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleReset = async () => {
    if (!user || loading) return;
    setLoading(true);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(user.email);
      if (error) throw error;
      alert("Password reset email sent!");
    } catch (e) {
      alert(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="settings-page" style={{paddingTop: 'calc(var(--nav-height) + var(--space-2xl))', minHeight:'100vh'}}>
      <div className="container" style={{maxWidth: '600px'}}>
        <h1 style={{marginBottom:'var(--space-xl)'}}>Account Settings</h1>
        <div style={{background:'var(--bg-card)', padding:'var(--space-2xl)', borderRadius:'var(--radius-xl)', boxShadow:'var(--shadow-sm)', border:'1px solid var(--bg-tertiary)'}}>
          
          <div style={{marginBottom:'var(--space-xl)'}}>
            <h3>Profile Summary</h3>
            <p style={{color:'var(--text-secondary)'}}>Email: {user?.email}</p>
            <p style={{color:'var(--text-secondary)'}}>Role: {user?.role}</p>
          </div>

          <div style={{borderTop:'1px solid var(--bg-tertiary)', paddingTop:'var(--space-xl)', marginBottom:'var(--space-xl)'}}>
            <h3>Security</h3>
            <button onClick={handleReset} disabled={loading} className="clay-btn clay-btn-sm clay-btn-secondary" style={{marginTop:'var(--space-sm)'}}>
              {loading ? 'Sending...' : 'Send Password Reset Email'}
            </button>
          </div>

          <div style={{borderTop:'1px solid var(--bg-tertiary)', paddingTop:'var(--space-xl)'}}>
            <h3 style={{color:'var(--rose-dark)'}}>Danger Zone</h3>
            <button className="clay-btn clay-btn-sm clay-btn-secondary" style={{borderColor:'var(--rose-soft)', color:'var(--rose-dark)', marginTop:'var(--space-sm)'}}>
              Delete Account
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
