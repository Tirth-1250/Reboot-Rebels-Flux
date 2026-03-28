import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { supabase } from '../utils/supabase.js';
import { useAuth } from '../contexts/AuthContext.jsx';
import { initScrollReveal } from '../utils/animations.js';

export default function Opportunity() {
  const [searchParams] = useSearchParams();
  const id = searchParams.get('id');
  const { user } = useAuth();
  
  const [opp, setOpp] = useState(null);
  const [loading, setLoading] = useState(true);
  const [appStatus, setAppStatus] = useState(null); // null, 'applied', 'accepted', 'rejected'
  const [applying, setApplying] = useState(false);

  useEffect(() => {
    async function fetchDetails() {
      if (!id) {
        setLoading(false);
        return;
      }
      try {
        const { data: oppData } = await supabase.from('opportunities').select('*').eq('id', id).single();
        if (oppData) {
          // Compute dynamic match score
          const userSkills = user?.skills || [];
          const userSkillsLower = userSkills.map(s => s.toLowerCase().trim());
          const reqSkills = oppData.skills_required || [];
          
          let computedMatch = oppData.match_score || 50;
          if (reqSkills.length > 0 && userSkillsLower.length > 0) {
            let matches = 0;
            reqSkills.forEach(req => {
              if (userSkillsLower.includes(req.toLowerCase().trim())) matches++;
            });
            computedMatch = 40 + Math.floor((matches / reqSkills.length) * 60);
          }
          
          setOpp({ ...oppData, computed_match: computedMatch });
        }
        
        if (user && oppData) {
          const { data: apps } = await supabase
            .from('applications')
            .select('*')
            .eq('opportunity_id', id)
            .eq('user_id', user.id);
            
          const VALID_STATUSES = ['applied', 'accepted', 'rejected'];
          
          if (apps && apps.length > 0) {
            // DB is the source of truth — always overwrite localStorage with latest
            const freshStatus = apps[0].status;
            setAppStatus(freshStatus);
            localStorage.setItem(`applied_${id}_${user?.id}`, freshStatus);
          } else {
            // DB returned nothing — fall back to localStorage only
            const localApplied = localStorage.getItem(`applied_${id}_${user?.id}`);
            if (localApplied && VALID_STATUSES.includes(localApplied)) {
              setAppStatus(localApplied);
            } else {
              localStorage.removeItem(`applied_${id}_${user?.id}`);
            }
          }
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    fetchDetails();
  }, [id, user]);

  useEffect(() => {
    if (!loading) initScrollReveal();
  }, [loading]);

  const handleApply = async () => {
    if (!user) {
      alert("Please log in to apply!");
      return;
    }
    // Already applied/accepted/rejected - do nothing
    if (appStatus === 'applied' || appStatus === 'accepted' || appStatus === 'rejected') return;
    
    setApplying(true);
    try {
      const { error } = await supabase.from('applications').insert({
        user_id: user.id,
        opportunity_id: opp.id,
        status: 'applied'
      });
      // 23505 is PostgreSQL for Unique Violation. If they already applied, just gracefully show them as Pending!
      if (error && error.code !== '23505') throw error;
      
      setAppStatus('applied');
      localStorage.setItem(`applied_${opp.id}_${user.id}`, 'applied');
      
      // Trigger confetti or success feedback
      const btn = document.getElementById('join-btn');
      if (btn) {
        btn.classList.add('pulse');
        setTimeout(() => btn.classList.remove('pulse'), 1000);
      }
    } catch (e) {
      alert("Error applying: " + e.message);
    } finally {
      setApplying(false);
    }
  };

  if (loading) return <div style={{padding:'100px', textAlign:'center'}}>Loading event details...</div>;
  if (!opp) return <div style={{padding:'100px', textAlign:'center'}}>Opportunity not found. <Link to="/dashboard">Go back</Link></div>;

  const dateStr = new Date(opp.event_date || opp.created_at).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="opportunity-page" style={{paddingTop: 'calc(var(--nav-height) + var(--space-2xl))', minHeight: '100vh'}}>
      <div className="container" style={{maxWidth: '800px'}}>
        <Link to="/dashboard" className="clay-btn clay-btn-sm clay-btn-secondary" style={{marginBottom: 'var(--space-xl)', display:'inline-block'}}>
          ← Back
        </Link>
        <div className="reveal" style={{background: 'var(--bg-card)', borderRadius: 'var(--radius-3xl)', overflow: 'hidden', boxShadow: 'var(--shadow-xl)', border: '1px solid var(--bg-tertiary)'}}>
          <div style={{height: '200px', background: opp.gradient_bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '5rem'}}>
            {opp.icon}
          </div>
          <div style={{padding: 'var(--space-3xl)'}}>
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', flexWrap:'wrap', gap:'var(--space-lg)'}}>
              <div style={{flex: 1}}>
                <div style={{display:'flex', alignItems:'center', marginBottom:'8px'}}>
                  <div style={{fontSize:'var(--fs-sm)', color:'var(--clay-accent-dark)', fontWeight:700, textTransform:'uppercase'}}>{opp.organization}</div>
                  {/* Verified NGO Badge */}
                  <div className="verified-badge" title="Verified Organization">✓</div>
                </div>
                <h1 style={{margin: 0, fontSize: 'var(--fs-h2)'}}>{opp.title}</h1>
                <div style={{display:'flex', gap:'var(--space-md)', marginTop:'var(--space-xs)'}}>
                  <div style={{color: 'var(--text-secondary)'}}>📅 {dateStr}</div>
                  {opp.location && <div style={{color: 'var(--text-secondary)'}}>📍 {opp.location.split('|')[0]}</div>}
                </div>
              </div>
              <div style={{textAlign: 'right'}}>
                <div className={`match-badge ${opp.computed_match >= 85 ? 'high' : 'medium'}`} style={{display:'inline-block', padding:'8px 16px', fontSize:'var(--fs-sm)', borderRadius:'var(--radius-pill)', fontWeight:700}}>
                  {opp.computed_match >= 85 ? '🎯' : '📊'} {opp.computed_match || 0}% match
                </div>
              </div>
            </div>

            <div style={{marginTop: 'var(--space-2xl)', borderTop: '1px solid var(--bg-tertiary)', paddingTop: 'var(--space-2xl)'}}>
              <h3 style={{marginBottom: 'var(--space-md)'}}>About this opportunity</h3>
              <p style={{color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '1.1rem'}}>{opp.description}</p>
            </div>

            <div style={{marginTop: 'var(--space-2xl)'}}>
              <h3 style={{marginBottom: 'var(--space-md)'}}>Skills Needed</h3>
              <div style={{display: 'flex', flexWrap: 'wrap', gap: '8px'}}>
                {(opp.skills_required || []).map((skill, idx) => (
                  <span key={idx} className="clay-tag clay-tag-blue" style={{fontSize:'var(--fs-sm)'}}>{skill}</span>
                ))}
              </div>
            </div>

            <div style={{marginTop: 'var(--space-3xl)', display: 'flex', justifyContent: 'center'}}>
              <button 
                id="join-btn"
                onClick={handleApply}
                disabled={appStatus === 'applied' || appStatus === 'accepted' || appStatus === 'rejected' || applying}
                className={`clay-btn ${appStatus === 'accepted' ? 'clay-btn-green' : (appStatus === 'applied' ? 'clay-btn-secondary' : 'clay-btn-primary')}`}
                style={{width: '100%', maxWidth: '400px', padding: '20px', fontSize: '1.2rem', gap: '12px', opacity: appStatus ? 0.8 : 1}}
              >
                {appStatus === 'accepted' ? "✓ You're Approved!" 
                  : appStatus === 'applied' ? "⏳ Application Pending..." 
                  : appStatus === 'rejected' ? "❌ Not Accepted" 
                  : applying ? "Applying..." : "Join This Event"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
