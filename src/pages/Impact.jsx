import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext.jsx';
import { supabase } from '../utils/supabase.js';

export default function Impact() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ hours: 0, rupees: 0, events: 0 });

  useEffect(() => {
    async function fetchImpact() {
      if (!user) return;
      try {
        // Fetch accepted applications with linked opportunity data
        const { data: apps } = await supabase
          .from('applications')
          .select('*, opportunities(location)')
          .eq('user_id', user.id)
          .eq('status', 'accepted');

        if (apps && apps.length > 0) {
          const hours = apps.length * 4; // 4 hours per event assumption

          // Sum the real estimated_value encoded in location string (4th segment)
          let totalRupees = 0;
          apps.forEach(app => {
            const loc = app.opportunities?.location || '';
            const parts = loc.split('|');
            const val = parseFloat(parts[3]); // 4th segment = estimatedValue
            if (!isNaN(val)) {
              totalRupees += val;
            } else {
              // Fallback: use hours * ₹2,600 (India volunteer rate) if no value stored
              totalRupees += 4 * 2600;
            }
          });

          setStats({ events: apps.length, hours, rupees: totalRupees });
        }
      } catch (e) {
        console.error(e);
      }
    }
    fetchImpact();
  }, [user]);

  const formatINR = (val) => {
    if (val >= 100000) return `₹${(val / 100000).toFixed(1)}L`;
    if (val >= 1000) return `₹${(val / 1000).toFixed(1)}K`;
    return `₹${val.toFixed(0)}`;
  };

  return (
    <div className="impact-page" style={{paddingTop: 'calc(var(--nav-height) + var(--space-3xl))', minHeight:'100vh'}}>
      <div className="container">
        <div style={{textAlign: 'center', marginBottom:'var(--space-4xl)'}}>
          <div style={{display:'inline-flex', alignItems:'center', gap:'8px', padding:'8px 16px', background:'rgba(184,216,186,0.3)', color:'var(--green-soft-dark)', borderRadius:'20px', fontWeight:'bold', marginBottom:'var(--space-md)'}}>
            🌟 Your Lifetime Impact
          </div>
          <h1>Every Hour Counts.</h1>
          <p style={{color:'var(--text-secondary)', fontSize:'1.2rem', maxWidth:'600px', margin:'0 auto'}}>See the real-world difference you've made through VolunteerMatch.</p>
        </div>

        <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(300px, 1fr))', gap:'var(--space-xl)', marginBottom:'var(--space-4xl)'}}>
          {/* Hours Card */}
          <div style={{background:'linear-gradient(135deg, var(--clay-accent-light), var(--blue-muted))', padding:'var(--space-3xl)', borderRadius:'var(--radius-2xl)', color:'white', textAlign:'center', boxShadow:'var(--shadow-xl)'}}>
            <div style={{fontSize:'3rem', marginBottom:'8px'}}>⏰</div>
            <div style={{fontSize:'4rem', fontWeight:'900', marginBottom:'10px'}}>{stats.hours}</div>
            <div style={{fontSize:'1.2rem', fontWeight:'500'}}>Total Hours Volunteered</div>
          </div>

          {/* Rupee Value Card */}
          <div style={{background:'var(--bg-card)', padding:'var(--space-3xl)', borderRadius:'var(--radius-2xl)', textAlign:'center', boxShadow:'var(--shadow-xl)', border:'2px solid #6fc97e'}}>
            <div style={{fontSize:'3rem', marginBottom:'8px'}}>💰</div>
            <div style={{fontSize:'4rem', fontWeight:'900', color:'var(--green-soft-dark)', marginBottom:'10px'}}>{formatINR(stats.rupees)}</div>
            <div style={{fontSize:'1.2rem', color:'var(--text-secondary)', fontWeight:'500'}}>Estimated Economic Value (INR)</div>
            <div style={{fontSize:'var(--fs-xs)', color:'var(--text-tertiary)', marginTop:'8px'}}>Based on organiser-estimated event value</div>
          </div>

          {/* Events Card */}
          <div style={{background:'var(--bg-card)', padding:'var(--space-3xl)', borderRadius:'var(--radius-2xl)', textAlign:'center', boxShadow:'var(--shadow-xl)', border:'1px solid var(--bg-tertiary)'}}>
            <div style={{fontSize:'3rem', marginBottom:'8px'}}>🎯</div>
            <div style={{fontSize:'4rem', fontWeight:'900', color:'var(--peach-dark)', marginBottom:'10px'}}>{stats.events}</div>
            <div style={{fontSize:'1.2rem', color:'var(--text-secondary)', fontWeight:'500'}}>Events Completed</div>
          </div>
        </div>

        {stats.events === 0 && (
          <div style={{textAlign:'center', padding:'var(--space-4xl)', color:'var(--text-tertiary)'}}>
            <div style={{fontSize:'4rem', marginBottom:'var(--space-md)'}}>🌱</div>
            <h3>Your impact journey starts here!</h3>
            <p>Apply and get approved for events to see your real-world impact reflected here.</p>
          </div>
        )}
      </div>
    </div>
  );
}
