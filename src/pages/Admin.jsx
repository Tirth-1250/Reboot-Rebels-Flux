import React, { useState, useEffect } from 'react';
import { supabase } from '../utils/supabase.js';

export default function Admin() {
  const [activeTab, setActiveTab] = useState('opportunities');
  const [opportunities, setOpportunities] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // New Opp Form State
  const [title, setTitle] = useState('');
  const [org, setOrg] = useState('');
  const [desc, setDesc] = useState('');
  const [date, setDate] = useState('');
  const [icon, setIcon] = useState('🌟');
  const [bg, setBg] = useState('linear-gradient(135deg, var(--clay-accent-light), var(--bg-card))');
  const [skills, setSkills] = useState('');
  const [locationStr, setLocationStr] = useState('');
  const [estimatedValue, setEstimatedValue] = useState('');

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      const { data: opps } = await supabase.from('opportunities').select('*').order('created_at', { ascending: false });
      if (opps) setOpportunities(opps);

      // Step 1: Fetch applications (must always succeed)
      const { data: apps, error: appsErr } = await supabase
        .from('applications')
        .select('*, opportunities(title)')
        .order('applied_at', { ascending: false });
      
      if (appsErr) console.error('Applications fetch error:', appsErr);
        
      // Step 2: Fetch users separately (may fail due to RLS)
      const { data: allUsers, error: usersErr } = await supabase.from('users').select('id, full_name, email');
      if (usersErr) console.error('Users fetch error:', usersErr);
      
      // Step 3: Merge — works even if allUsers is null/empty
      if (apps) {
        const safeUsers = allUsers || [];
        const mappedApps = apps.map(app => {
          const u = safeUsers.find(x => x.id === app.user_id) || {};
          return { ...app, users: { full_name: u.full_name || 'Unknown User', email: u.email || '—' } };
        });
        setApplications(mappedApps);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateOpp = async (e) => {
    e.preventDefault();
    setLoading(true);
    const skillsArray = skills.split(',').map(s => s.trim()).filter(s => s);
    
    let finalLocation = locationStr;
    
    // Attempt Geocoding
    try {
      if (locationStr) {
        const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(locationStr)}`);
        const data = await res.json();
        if (data && data.length > 0) {
          // Store as "City Name|latitude|longitude|estimatedValue" so no DB schema change is needed
          finalLocation = `${locationStr}|${data[0].lat}|${data[0].lon}|${estimatedValue || 0}`;
        }
      }
      
      const { error } = await supabase.from('opportunities').insert({
        title, organization: org, description: desc, event_date: date,
        icon, gradient_bg: bg, skills_required: skillsArray, location: finalLocation,
        match_score: Math.floor(Math.random() * 30) + 70
      });
      if (error) throw error;
      alert("Opportunity Created!");
      setTitle(''); setOrg(''); setDesc(''); setDate(''); setSkills(''); setLocationStr(''); setEstimatedValue('');
      fetchAdminData();
    } catch (err) {
      alert("Error creating: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteOpp = async (id) => {
    if (!window.confirm("Delete this opportunity permanently?")) return;
    try {
      const { data, error } = await supabase.from('opportunities').delete().eq('id', id).select('*');
      if (error) {
        throw error;
      }
      if (!data || data.length === 0) {
        throw new Error("Row Level Security blocked the deletion. Your user role in the DB is not 'admin'!");
      }
      fetchAdminData();
    } catch (e) {
      console.error(e);
      alert("Failed to delete event: " + e.message);
    }
  };

  const updateAppStatus = async (id, status) => {
    try {
      await supabase.from('applications').update({ status }).eq('id', id);
      fetchAdminData();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="admin-page" style={{paddingTop:'calc(var(--nav-height) + var(--space-2xl))', minHeight:'100vh'}}>
      <div className="container" style={{maxWidth: '1000px'}}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'var(--space-2xl)'}}>
          <div>
            <h1 className="gradient-text">Control Center</h1>
            <p style={{color:'var(--text-secondary)'}}>Manage platform opportunities and review volunteer applications.</p>
          </div>
        </div>

        <div style={{display:'flex', gap:'var(--space-sm)', marginBottom:'var(--space-2xl)'}}>
          <button 
            className={`clay-btn ${activeTab === 'opportunities' ? 'clay-btn-primary' : 'clay-btn-secondary'}`}
            onClick={() => setActiveTab('opportunities')}
          >
            Manage Opportunities
          </button>
          <button 
            className={`clay-btn ${activeTab === 'applications' ? 'clay-btn-primary' : 'clay-btn-secondary'}`}
            onClick={() => setActiveTab('applications')}
          >
            Review Applications
          </button>
        </div>

        {activeTab === 'opportunities' && (
          <div style={{display: 'grid', gap: 'var(--space-2xl)'}}>
            <div style={{background:'var(--bg-card)', padding:'var(--space-xl)', borderRadius:'var(--radius-xl)', boxShadow:'var(--shadow-md)'}}>
              <h3 style={{marginBottom:'var(--space-lg)'}}>Create New Opportunity</h3>
              <form onSubmit={handleCreateOpp} style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'var(--space-md)'}}>
                <div style={{gridColumn:'1/-1'}}>
                  <label>Title</label>
                  <input required value={title} onChange={e=>setTitle(e.target.value)} style={{width:'100%', padding:'12px', borderRadius:'8px', border:'1px solid var(--bg-tertiary)'}} />
                </div>
                <div>
                  <label>Organization</label>
                  <input required value={org} onChange={e=>setOrg(e.target.value)} style={{width:'100%', padding:'12px', borderRadius:'8px', border:'1px solid var(--bg-tertiary)'}} />
                </div>
                <div>
                  <label>Event Date</label>
                  <input type="date" required value={date} onChange={e=>setDate(e.target.value)} style={{width:'100%', padding:'12px', borderRadius:'8px', border:'1px solid var(--bg-tertiary)'}} />
                </div>
                <div>
                  <label>Icon Emoji</label>
                  <input value={icon} onChange={e=>setIcon(e.target.value)} style={{width:'100%', padding:'12px', borderRadius:'8px', border:'1px solid var(--bg-tertiary)'}} />
                </div>
                <div style={{gridColumn:'1/-1'}}>
                  <label>Event Location / Address (Used for Global Map)</label>
                  <input required placeholder="e.g. Connaught Place, New Delhi" value={locationStr} onChange={e=>setLocationStr(e.target.value)} style={{width:'100%', padding:'12px', borderRadius:'8px', border:'1px solid var(--bg-tertiary)'}} />
                </div>
                <div>
                  <label>Skills Required (comma list)</label>
                  <input value={skills} onChange={e=>setSkills(e.target.value)} style={{width:'100%', padding:'12px', borderRadius:'8px', border:'1px solid var(--bg-tertiary)'}} />
                </div>
                <div>
                  <label>💰 Estimated Value of Work (₹ INR)</label>
                  <input 
                    type="number" 
                    placeholder="e.g. 5000" 
                    value={estimatedValue} 
                    onChange={e=>setEstimatedValue(e.target.value)} 
                    style={{width:'100%', padding:'12px', borderRadius:'8px', border:'1px solid var(--bg-tertiary)'}} 
                  />
                </div>
                <div style={{gridColumn:'1/-1'}}>
                  <label>Description</label>
                  <textarea required value={desc} onChange={e=>setDesc(e.target.value)} rows="3" style={{width:'100%', padding:'12px', borderRadius:'8px', border:'1px solid var(--bg-tertiary)'}}></textarea>
                </div>
                <div style={{gridColumn:'1/-1'}}>
                  <button type="submit" className="clay-btn clay-btn-primary" disabled={loading}>Publish Event</button>
                </div>
              </form>
            </div>
            
            <div style={{background:'var(--bg-card)', padding:'var(--space-xl)', borderRadius:'var(--radius-xl)', boxShadow:'var(--shadow-md)'}}>
              <h3 style={{marginBottom:'var(--space-lg)'}}>Active Opportunities</h3>
              <div style={{display:'flex', flexDirection:'column', gap:'var(--space-md)'}}>
                {opportunities.map(opp => (
                  <div key={opp.id} style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'var(--space-md)', background:'var(--bg-secondary)', borderRadius:'var(--radius-md)'}}>
                    <div>
                      <strong>{opp.icon} {opp.title}</strong>
                      <div style={{fontSize:'var(--fs-xs)', color:'var(--text-secondary)'}}>{opp.organization}</div>
                    </div>
                    <button onClick={() => handleDeleteOpp(opp.id)} className="clay-btn clay-btn-sm clay-btn-secondary" style={{color:'red'}}>Delete</button>
                  </div>
                ))}
                {opportunities.length === 0 && <p>No active opportunities.</p>}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'applications' && (
          <div style={{background:'var(--bg-card)', padding:'var(--space-xl)', borderRadius:'var(--radius-xl)', boxShadow:'var(--shadow-md)'}}>
            <h3 style={{marginBottom:'var(--space-lg)'}}>Volunteer Applications</h3>
            <div style={{display:'flex', flexDirection:'column', gap:'var(--space-md)'}}>
              {applications.map(app => (
                <div key={app.id} style={{
                  padding:'var(--space-lg)',
                  background:'var(--bg-secondary)',
                  borderRadius:'16px',
                  border: `2px solid ${app.status === 'accepted' ? '#6fc97e' : app.status === 'rejected' ? '#e07b7b' : 'var(--bg-tertiary)'}`,
                  display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'var(--space-md)'
                }}>
                  <div style={{flex:1}}>
                    <div style={{display:'flex', alignItems:'center', gap:'10px', marginBottom:'6px'}}>
                      <strong style={{fontSize:'var(--fs-md)'}}>{app.users?.full_name || 'Unknown User'}</strong>
                      <span style={{
                        padding:'3px 10px', borderRadius:'20px', fontSize:'11px', fontWeight:700,
                        background: app.status === 'accepted' ? '#6fc97e22' : app.status === 'rejected' ? '#e07b7b22' : '#f0b45522',
                        color: app.status === 'accepted' ? '#3a8a4a' : app.status === 'rejected' ? '#b05050' : '#a07020',
                        border:`1px solid ${app.status === 'accepted' ? '#6fc97e' : app.status === 'rejected' ? '#e07b7b' : '#f0b455'}`
                      }}>
                        {app.status === 'accepted' ? '✓ Approved' : app.status === 'rejected' ? '✗ Rejected' : '⏳ Pending'}
                      </span>
                    </div>
                    <div style={{fontSize:'var(--fs-sm)', color:'var(--text-secondary)'}}>
                      Applied for <strong>{app.opportunities?.title || 'Unknown Event'}</strong>
                    </div>
                    <div style={{fontSize:'var(--fs-xs)', color:'var(--text-tertiary)', marginTop:'4px'}}>
                      📧 {app.users?.email || '—'}
                    </div>
                  </div>
                  <div style={{display:'flex', gap:'8px', flexShrink:0}}>
                    {app.status !== 'accepted' && (
                      <button onClick={() => updateAppStatus(app.id, 'accepted')}
                        className="clay-btn clay-btn-sm"
                        style={{background:'#6fc97e', color:'white', fontWeight:700, border:'none'}}>
                        ✓ Approve
                      </button>
                    )}
                    {app.status !== 'rejected' && (
                      <button onClick={() => updateAppStatus(app.id, 'rejected')}
                        className="clay-btn clay-btn-sm clay-btn-secondary"
                        style={{color:'#b05050', fontWeight:700}}>
                        ✗ Reject
                      </button>
                    )}
                    {app.status !== 'applied' && (
                      <button onClick={() => updateAppStatus(app.id, 'applied')}
                        className="clay-btn clay-btn-sm clay-btn-secondary"
                        style={{fontSize:'11px'}}>
                        ↩ Reset
                      </button>
                    )}
                  </div>
                </div>
              ))}
              {applications.length === 0 && <p>No applications to review.</p>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
