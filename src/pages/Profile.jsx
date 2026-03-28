import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext.jsx';
import { supabase } from '../utils/supabase.js';
import TrustScore from '../components/TrustScore.jsx';

export default function Profile() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  
  const [fullName, setFullName] = useState(user?.full_name || '');
  const [phone, setPhone] = useState(user?.phone_number || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [skills, setSkills] = useState(user?.skills?.join(', ') || '');
  
  const [errorMsg, setErrorMsg] = useState('');

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    const skillsArray = skills.split(',').map(s => s.trim()).filter(Boolean);
    
    try {
      const { error } = await supabase.from('users').update({
        full_name: fullName,
        phone_number: phone,
        bio: bio,
        skills: skillsArray,
        profile_completed: true
      }).eq('id', user.id);
      
      if (error) throw error;
      
      // Force reload to get updated context (or just navigate, the layout will re-render)
      navigate('/dashboard');
      window.location.reload(); 
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profile-page" style={{paddingTop: 'calc(var(--nav-height) + var(--space-xl))', minHeight: '100vh'}}>
      <div className="container" style={{maxWidth: '600px'}}>
        <div style={{textAlign: 'center', marginBottom: 'var(--space-2xl)'}}>
          <h1 className="gradient-text" style={{fontSize: 'var(--fs-h2)', marginBottom: 'var(--space-sm)'}}>Complete Your Profile</h1>
          <p style={{color: 'var(--text-secondary)'}}>Tell us a bit about yourself so we can match you with the best opportunities.</p>
        </div>

        {/* TRUST & VERIFICATION PANEL */}
        <div style={{
          background: 'var(--bg-secondary)', 
          padding: 'var(--space-2xl)', 
          borderRadius: 'var(--radius-xl)', 
          boxShadow: 'var(--shadow-inset)',
          marginBottom: 'var(--space-3xl)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 'var(--space-xl)'
        }}>
          <div>
            <h3 style={{marginBottom: 'var(--space-xs)'}}>Volunteer Trust Profile</h3>
            <p style={{color:'var(--text-secondary)', fontSize:'var(--fs-sm)', marginBottom:'var(--space-md)'}}>
              Your verification status enhances your match rate.
            </p>
            <div style={{display:'flex', gap:'var(--space-md)'}}>
              <div className="clay-pill">
                <span style={{color:'var(--clay-accent-dark)'}}>🏆</span> 12 Events
              </div>
              <div className="clay-pill">
                <span className="verified-badge" style={{margin:0, width:'18px', height:'18px', fontSize:'10px', animation:'none'}}>✓</span> ID Verified
              </div>
            </div>
          </div>
          
          <div style={{background: 'var(--bg-card)', padding: 'var(--space-md) var(--space-xl)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)'}}>
            <TrustScore score={user?.profile_completed ? 92 : 45} label="Trust Score" />
          </div>
        </div>

        {errorMsg && <div style={{background:'rgba(255,0,0,0.1)', color:'red', padding:'12px', borderRadius:'8px', marginBottom:'16px'}}>{errorMsg}</div>}

        <form onSubmit={handleSave} style={{background: 'var(--bg-card)', padding: 'var(--space-2xl)', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-lg)'}}>
          <div style={{display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)'}}>
            
            <div style={{display: 'flex', flexDirection: 'column', gap: '8px'}}>
              <label style={{fontWeight: 600}}>Full Name <span style={{color:'red'}}>*</span></label>
              <input type="text" required value={fullName} onChange={e=>setFullName(e.target.value)} style={{padding: '12px', border: '1px solid var(--bg-tertiary)', borderRadius: '8px', background: 'var(--bg-secondary)'}} />
            </div>

            <div style={{display: 'flex', flexDirection: 'column', gap: '8px'}}>
              <label style={{fontWeight: 600}}>Phone Number</label>
              <input type="tel" value={phone} onChange={e=>setPhone(e.target.value)} style={{padding: '12px', border: '1px solid var(--bg-tertiary)', borderRadius: '8px', background: 'var(--bg-secondary)'}} />
            </div>

            <div style={{display: 'flex', flexDirection: 'column', gap: '8px'}}>
              <label style={{fontWeight: 600}}>Short Bio</label>
              <textarea rows="3" value={bio} onChange={e=>setBio(e.target.value)} placeholder="Why do you want to volunteer?" style={{padding: '12px', border: '1px solid var(--bg-tertiary)', borderRadius: '8px', background: 'var(--bg-secondary)'}}></textarea>
            </div>

            <div style={{display: 'flex', flexDirection: 'column', gap: '8px'}}>
              <label style={{fontWeight: 600}}>Your Skills & Interests <span style={{color:'red'}}>*</span></label>
              <input type="text" required value={skills} onChange={e=>setSkills(e.target.value)} placeholder="e.g. Teaching, Coding, Healthcare, Environment" style={{padding: '12px', border: '1px solid var(--bg-tertiary)', borderRadius: '8px', background: 'var(--bg-secondary)'}} />
              <div style={{fontSize: 'var(--fs-xs)', color: 'var(--text-tertiary)'}}>Separate multiple skills with commas. We use this to calculate your Match Score!</div>
            </div>

            <button type="submit" disabled={loading} className="clay-btn clay-btn-primary" style={{marginTop: 'var(--space-md)'}}>
              {loading ? 'Saving...' : 'Save & Continue to Dashboard'}
            </button>
            <div style={{textAlign:'center', fontSize:'var(--fs-xs)', color:'var(--text-tertiary)'}}>Your data is securely saved to Supabase.</div>
          </div>
        </form>
      </div>
    </div>
  );
}
