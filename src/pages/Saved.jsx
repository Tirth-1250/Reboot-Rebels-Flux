import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext.jsx';
import { supabase } from '../utils/supabase.js';

export default function Saved() {
  const { user } = useAuth();
  const [savedRecords, setSavedRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSaved() {
      if (!user) return;
      try {
        const { data } = await supabase
          .from('applications')
          .select('*, opportunities(*)')
          .eq('user_id', user.id)
          .eq('status', 'saved')
          .order('created_at', { ascending: false });
          
        if (data) setSavedRecords(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    fetchSaved();
  }, [user]);

  const handleRemove = async (id) => {
    try {
      await supabase.from('applications').delete().eq('id', id);
      setSavedRecords(prev => prev.filter(r => r.id !== id));
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="saved-page" style={{paddingTop: 'calc(var(--nav-height) + var(--space-2xl))', minHeight:'100vh'}}>
      <div className="container" style={{maxWidth: '1000px'}}>
        
        <div style={{display:'flex', alignItems:'center', gap:'16px', marginBottom:'var(--space-2xl)'}}>
          <Link to="/dashboard" className="clay-btn clay-btn-sm clay-btn-secondary">← Back</Link>
          <h1 style={{margin:0}}>Saved Opportunities ❤️</h1>
        </div>

        {loading ? (
          <div style={{padding:'40px', textAlign:'center', color:'var(--text-tertiary)'}}>Loading saved items...</div>
        ) : savedRecords.length === 0 ? (
          <div style={{background:'var(--bg-card)', padding:'var(--space-4xl)', borderRadius:'var(--radius-2xl)', textAlign:'center', boxShadow:'var(--shadow-md)'}}>
            <div style={{fontSize:'4rem', marginBottom:'16px'}}>🤍</div>
            <h3>Nothing saved yet</h3>
            <p style={{color:'var(--text-secondary)', marginBottom:'var(--space-lg)'}}>Opportunities you save will appear here.</p>
            <Link to="/dashboard" className="clay-btn clay-btn-primary">Browse Opportunities</Link>
          </div>
        ) : (
          <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(300px, 1fr))', gap:'var(--space-xl)'}}>
            {savedRecords.map((record) => {
              const opp = record.opportunities;
              if (!opp) return null;
              const dateStr = new Date(opp.event_date || opp.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
              
              return (
                <div key={record.id} style={{background:'var(--bg-card)', borderRadius:'var(--radius-lg)', boxShadow:'var(--shadow-md)', display:'flex', flexDirection:'column', overflow:'hidden'}}>
                  <div style={{height: '120px', background: opp.gradient_bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem'}}>
                    {opp.icon}
                  </div>
                  <div style={{padding:'var(--space-lg)', flex:1, display:'flex', flexDirection:'column'}}>
                    <div style={{fontSize:'var(--fs-xs)', color:'var(--text-tertiary)', fontWeight:600, textTransform:'uppercase', marginBottom:'4px'}}>{opp.organization}</div>
                    <h3 style={{marginBottom:'var(--space-sm)'}}>{opp.title}</h3>
                    <div style={{fontSize:'var(--fs-sm)', color:'var(--text-secondary)', marginBottom:'var(--space-md)'}}>📅 {dateStr}</div>
                    
                    <div style={{marginTop:'auto', paddingTop:'var(--space-md)', borderTop:'1px solid var(--bg-secondary)', display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                      <button 
                        onClick={() => handleRemove(record.id)}
                        className="clay-btn clay-btn-sm clay-btn-secondary" 
                        style={{color:'var(--rose-soft-dark)'}}
                      >
                        Remove
                      </button>
                      <Link to={`/opportunity?id=${opp.id}`} className="clay-btn clay-btn-sm clay-btn-primary">Details</Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
