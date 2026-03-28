import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../utils/supabase.js';

export default function Login() {
  const [isLoginView, setIsLoginView] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  
  // Login Form
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // Register Form
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      navigate('/dashboard'); // AuthProvider will pick it up
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    try {
      const { data, error } = await supabase.auth.signUp({
        email: regEmail,
        password: regPassword,
        options: { data: { full_name: regName } }
      });
      if (error) throw error;
      
      if (data?.session) {
        navigate('/dashboard');
      } else {
        alert("Account created successfully! Please check your email inbox to verify your account before logging in.");
        setIsLoginView(true);
      }
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleAuth = async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: window.location.origin }
      });
      if (error) throw error;
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  return (
    <div className="login-page">
      <style>{`
        .auth-container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: var(--nav-height) var(--space-xl) var(--space-xl);
          position: relative;
          z-index: 10;
        }

        .auth-card {
          width: 100%;
          max-width: 450px;
          background: var(--bg-card);
          padding: var(--space-3xl);
          border-radius: var(--radius-2xl);
          box-shadow: var(--shadow-2xl);
          border: 1px solid rgba(255, 255, 255, 0.5);
          backdrop-filter: blur(10px);
        }

        .auth-header {
          text-align: center;
          margin-bottom: var(--space-2xl);
        }

        .auth-header h2 {
          font-size: var(--fs-h2);
          margin-bottom: var(--space-xs);
          color: var(--text-primary);
        }

        .auth-header p {
          color: var(--text-secondary);
        }

        .auth-form { display: flex; flex-direction: column; gap: var(--space-lg); }
        .clay-input-group { display: flex; flex-direction: column; gap: var(--space-xs); }
        .clay-input-group label { font-size: var(--fs-sm); font-weight: 600; color: var(--text-primary); }
        
        .clay-input {
          padding: 14px 16px;
          border-radius: var(--radius-lg);
          border: 1px solid var(--bg-tertiary);
          background: var(--bg-secondary);
          color: var(--text-primary);
          font-family: inherit;
          font-size: 1rem;
          transition: all 0.2s ease;
        }
        
        .clay-input:focus {
          outline: none;
          border-color: var(--clay-accent-light);
          box-shadow: 0 0 0 3px rgba(119, 136, 153, 0.1);
        }

        .auth-divider {
          display: flex; align-items: center; text-align: center; margin: var(--space-xl) 0; color: var(--text-tertiary); font-size: var(--fs-sm);
        }
        .auth-divider::before, .auth-divider::after { content: ''; flex: 1; border-bottom: 1px solid var(--bg-tertiary); }
        .auth-divider:not(:empty)::before { margin-right: .25em; }
        .auth-divider:not(:empty)::after { margin-left: .25em; }

        .auth-switch {
          text-align: center; margin-top: var(--space-xl); font-size: var(--fs-sm); color: var(--text-secondary);
        }
        .auth-switch button {
          background: none; border: none; color: var(--clay-accent-dark); font-weight: 600; cursor: pointer; padding: 0; margin-left: 4px; font-family: inherit; font-size: inherit; outline: none; transition: color 0.2s;
        }
        .auth-switch button:hover { color: var(--slate-dark); text-decoration: underline; }
      `}</style>
      
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <h2>{isLoginView ? 'Welcome Back 👋' : 'Create Account ✨'}</h2>
            <p>{isLoginView ? 'Log in to continue your impact journey.' : 'Join the VolunteerMatch community.'}</p>
          </div>
          
          {errorMsg && (
            <div style={{background: 'rgba(255,0,0,0.1)', color: 'red', padding: '12px', borderRadius: '8px', marginBottom: '16px', fontSize: '14px'}}>
              {errorMsg}
            </div>
          )}

          {isLoginView ? (
            <form className="auth-form" onSubmit={handleLogin}>
              <div className="clay-input-group">
                <label>Email Address</label>
                <input type="email" required className="clay-input" value={email} onChange={e=>setEmail(e.target.value)} />
              </div>
              <div className="clay-input-group">
                <label>Password</label>
                <input type="password" required className="clay-input" value={password} onChange={e=>setPassword(e.target.value)} />
              </div>
              <button type="submit" className="clay-btn clay-btn-primary" style={{width: '100%'}} disabled={loading}>
                {loading ? 'Logging in...' : 'Log In'}
              </button>
            </form>
          ) : (
            <form className="auth-form" onSubmit={handleRegister}>
              <div className="clay-input-group">
                <label>Full Name</label>
                <input type="text" required className="clay-input" value={regName} onChange={e=>setRegName(e.target.value)} />
              </div>
              <div className="clay-input-group">
                <label>Email Address</label>
                <input type="email" required className="clay-input" value={regEmail} onChange={e=>setRegEmail(e.target.value)} />
              </div>
              <div className="clay-input-group">
                <label>Password</label>
                <input type="password" required className="clay-input" value={regPassword} onChange={e=>setRegPassword(e.target.value)} />
              </div>
              <button type="submit" className="clay-btn clay-btn-primary" style={{width: '100%'}} disabled={loading}>
                {loading ? 'Creating Account...' : 'Create Account'}
              </button>
            </form>
          )}

          <div className="auth-divider">or continue with</div>
          
          <button 
            type="button" 
            className="clay-btn clay-btn-secondary" 
            style={{width: '100%', display: 'flex', justifyContent: 'center', gap: '8px'}}
            onClick={handleGoogleAuth}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Google
          </button>

          <div className="auth-switch">
            {isLoginView ? (
              <>Don't have an account? <button onClick={() => setIsLoginView(false)}>Sign up</button></>
            ) : (
              <>Already have an account? <button onClick={() => setIsLoginView(true)}>Log in</button></>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
