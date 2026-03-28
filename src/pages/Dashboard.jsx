import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext.jsx';
import { supabase } from '../utils/supabase.js';
import { initTilt, initScrollReveal } from '../utils/animations.js';
import ImpactMap from '../components/ImpactMap.jsx';

export default function Dashboard() {
  const { user } = useAuth();
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [appCount, setAppCount] = useState(0);
  const [debugError, setDebugError] = useState(null);


  useEffect(() => {
    async function fetchData() {
      try {
        const { data: opps, error: oppError } = await supabase
          .from('opportunities')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(6);
          
        if (oppError) {
          console.error('ERROR fetching opportunities (check RLS!):', oppError);
          setDebugError(oppError);
        }
          
        if (opps) {
          const rawSkills = user?.skills;
          const userSkills = Array.isArray(rawSkills) ? rawSkills : (typeof rawSkills === 'string' ? rawSkills.split(',') : []);
          const userSkillsLower = userSkills.map(s => typeof s === 'string' ? s.toLowerCase().trim() : '');

          const computedOpps = opps.map(opp => {
            const reqSkills = opp.skills_required || [];
            if (reqSkills.length === 0 || userSkillsLower.length === 0) {
               return { ...opp, computed_match: opp.match_score || 50 };
            }
            
            let matches = 0;
            reqSkills.forEach(req => {
              if (userSkillsLower.includes(req.toLowerCase().trim())) matches++;
            });
            const base = 40; // 40% guaranteed minimum score for just being suggested
            const boost = Math.floor((matches / reqSkills.length) * 60);
            return { ...opp, computed_match: base + boost };
          });
          
          // Sort by highest match first
          setOpportunities(computedOpps.sort((a,b) => b.computed_match - a.computed_match));
        }
        
        if (user) {
          const { data: apps, error: appsError } = await supabase.from('applications').select('id, opportunity_id, status').eq('user_id', user.id);
          if (appsError) console.error('ERROR fetching applications (check table schema!):', appsError);
          
          if (apps) {
            setAppCount(apps.length);
          }
        }
      } catch (e) {
        console.error('Error fetching dashboard data:', e);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [user]);

  // Trigger animations after content renders
  useEffect(() => {
    initScrollReveal();
    if (!loading && opportunities.length > 0) {
      setTimeout(() => initTilt(), 100);
    }
    
    // Match ring animation
    const timeout = setTimeout(() => {
      const fill = document.getElementById('match-ring-fill');
      const value = document.getElementById('match-ring-value');
      if (fill && value) {
        fill.style.strokeDashoffset = 283 - (283 * 87 / 100);
        let curr = 0;
        const intv = setInterval(() => {
          curr++;
          value.textContent = `${curr}%`;
          if (curr >= 87) clearInterval(intv);
        }, 20);
      }
    }, 500);
    
    return () => clearTimeout(timeout);
  }, [loading, opportunities]);


  const firstName = user?.full_name?.split(' ')[0] || 'Volunteer';

  return (
    <div className="dashboard-page" style={{paddingTop: 'calc(var(--nav-height) + var(--space-2xl))', minHeight: '100vh'}}>
      <style>{`
        .sidebar {
          width: 250px;
          background: var(--bg-card);
          border-right: 1px solid var(--bg-tertiary);
          padding: var(--space-2xl) var(--space-xl);
          display: flex;
          flex-direction: column;
          position: fixed;
          top: var(--nav-height);
          bottom: 0;
          overflow-y: auto;
        }
        
        .dashboard-main {
          flex: 1;
          margin-left: 250px;
          padding: var(--space-2xl);
          background: transparent;
        }
        
        @media (max-width: 768px) {
          .sidebar { transform: translateX(-100%); transition: transform 0.3s ease; z-index: 1000; }
          .sidebar.open { transform: translateX(0); }
          .dashboard-main { margin-left: 0; }
        }
        
        .sidebar-link {
          display: flex; align-items: center; gap: var(--space-md);
          padding: 12px 16px; border-radius: var(--radius-md);
          color: var(--text-secondary); font-weight: 500;
          transition: all 0.2s ease; margin-bottom: 8px;
        }
        
        .sidebar-link:hover, .sidebar-link.active {
          background: var(--bg-secondary); color: var(--clay-accent-dark);
        }
        
        .sidebar-spacer { flex: 1; min-height: var(--space-2xl); }
        
        .dash-greeting { margin-bottom: var(--space-3xl); }
        .dash-greeting h1 { font-size: var(--fs-h2); margin-bottom: var(--space-sm); }
        .dash-greeting p { color: var(--text-secondary); }
        
        .dash-section-title {
          display: flex; justify-content: space-between; align-items: flex-end;
          margin-bottom: var(--space-xl);
        }
        
        .dash-opportunities {
          display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: var(--space-xl); margin-bottom: var(--space-3xl);
        }
        
        .dash-opp-card { height: 100%; display: flex; flex-direction: column; }
        .dash-opp-image {
          height: 120px; display: flex; align-items: center; justify-content: center;
          font-size: 3rem; border-radius: var(--radius-lg) var(--radius-lg) 0 0;
        }
        .dash-opp-body {
          padding: var(--space-lg); flex: 1; display: flex; flex-direction: column;
        }
        
        .dash-opp-org { font-size: var(--fs-xs); color: var(--text-tertiary); font-weight: 600; text-transform: uppercase; margin-bottom: 4px; }
        .dash-opp-body h3 { font-size: var(--fs-h4); margin-bottom: var(--space-sm); line-height: 1.3; }
        .dash-opp-date { display: flex; align-items: center; gap: 6px; font-size: var(--fs-sm); color: var(--text-secondary); margin-bottom: var(--space-md); }
        
        .dash-opp-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: var(--space-lg); }
        
        .dash-opp-footer {
          margin-top: auto; padding-top: var(--space-md);
          border-top: 1px solid var(--bg-tertiary);
          display: flex; justify-content: space-between; align-items: center;
        }
        
        .match-badge {
          font-size: var(--fs-xs); font-weight: 700; padding: 4px 10px; border-radius: var(--radius-pill);
        }
        .match-badge.high { background: rgba(184, 216, 186, 0.3); color: var(--green-soft-dark); }
        .match-badge.medium { background: rgba(240, 201, 168, 0.3); color: var(--peach-dark); }
        
        .dash-bottom-row { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-xl); }
        
        @media (max-width: 1024px) {
          .dash-bottom-row { grid-template-columns: 1fr; }
        }
        
        .dash-match-overview {
          background: var(--bg-card); border-radius: var(--radius-lg);
          box-shadow: var(--shadow-md); padding: var(--space-xl);
        }
        
        .match-ring-container { display: flex; align-items: center; gap: var(--space-xl); }
        .match-ring-info h4 { font-size: var(--fs-h4); margin-bottom: var(--space-xs); }
        .match-ring-info p { font-size: var(--fs-sm); color: var(--text-secondary); margin-bottom: var(--space-md); }
        
        .sidebar-badge {
          width: 20px; height: 20px; background: var(--rose-soft); color: var(--text-inverse);
          border-radius: 50%; font-size: 10px; display: flex; align-items: center;
          justify-content: center; font-weight: 700; margin-left: auto;
          box-shadow: 0 2px 6px rgba(224,180,183,0.4);
        }
      `}</style>
      
      {/* SIDEBAR */}
      <aside className="sidebar" id="dashboard-sidebar">
        <Link to="/dashboard" className="sidebar-link active">
          <div className="sidebar-link-icon">🏠</div>
          <span>Overview</span>
        </Link>
        <Link to="/calendar" className="sidebar-link">
          <div className="sidebar-link-icon">📅</div>
          <span>Calendar</span>
        </Link>
        <div className="sidebar-spacer"></div>
      </aside>
      
      {/* MAIN CONTENT */}
      <main className="dashboard-main">
        <div className="dash-greeting reveal">
          <h1>Welcome Back {firstName} 👋</h1>
          <p>You have <strong>{opportunities.length} new matches</strong> and <strong>{appCount} upcoming events</strong> this week.</p>
        </div>
        {/* Recommended Opportunities */}
        <div className="dash-section-title reveal">
          <h2>Recommended for You</h2>
          <Link to="/dashboard" className="clay-btn clay-btn-sm clay-btn-secondary">View All →</Link>
        </div>
        
        <div className="dash-opportunities">
          {debugError ? (
            <div style={{gridColumn: '1/-1', background: 'red', color: 'white', padding: '20px', borderRadius: '10px'}}>
              <h3>CRITICAL FETCH ERROR:</h3>
              <pre>{JSON.stringify(debugError, null, 2)}</pre>
            </div>
          ) : loading ? (
             <div style={{gridColumn: '1/-1', textAlign: 'center', color: 'var(--text-tertiary)'}}>Loading opportunities...</div>
          ) : opportunities.length === 0 ? (
             <div style={{gridColumn: '1/-1', textAlign: 'center', color: 'var(--text-tertiary)'}}>No opportunities available right now.</div>
          ) : (
            opportunities.map((opp, i) => {
              const dateStr = new Date(opp.event_date || opp.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
              return (
                <div key={opp.id} className="dash-opp-card tilt-card" style={{animation: `slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${(i % 4) * 0.1}s forwards`, opacity:0, transform:'translateY(30px)'}}>
                  <div className="tilt-card-inner">
                    <div className="dash-opp-image" style={{background: opp.gradient_bg}}>{opp.icon}</div>
                    <div className="dash-opp-body">
                      <div style={{display:'flex', alignItems:'center'}}>
                        <div className="dash-opp-org">{opp.organization}</div>
                        <div className="verified-badge" style={{width:'16px', height:'16px', fontSize:'8px', marginLeft:'6px', marginBottom:'4px'}}>✓</div>
                      </div>
                      <h3 style={{overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}}>{opp.title}</h3>
                      <div className="dash-opp-date">📅 {dateStr}</div>
                      <div className="dash-opp-tags">
                        {(opp.skills_required || []).slice(0, 2).map((s, idx) => (
                           <span key={idx} className="clay-tag clay-tag-blue" style={{animation:'none', fontSize:'var(--fs-xs)', padding:'4px 12px'}}>{s}</span>
                        ))}
                      </div>
                      <div className="dash-opp-footer">
                        <span className={`match-badge ${opp.computed_match >= 85 ? 'high' : 'medium'}`}>
                          {opp.computed_match >= 85 ? '🎯' : '📊'} {opp.computed_match || 0}% match
                        </span>
                        <div style={{display:'flex', gap:'8px'}}>
                          <Link to={`/opportunity?id=${opp.id}`} className="clay-btn clay-btn-sm clay-btn-primary">Details</Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
        
        {/* Bottom Row */}
        <div className="dash-bottom-row">
          <div className="dash-match-overview reveal">
            <h3 style={{marginBottom: 'var(--space-lg)'}}>Your Match Score</h3>
            <div className="match-ring-container">
              <div className="clay-circular-progress" id="match-ring">
                <svg viewBox="0 0 100 100">
                  <circle className="track" cx="50" cy="50" r="45" />
                  <circle className="fill" cx="50" cy="50" r="45" id="match-ring-fill" />
                </svg>
                <div className="value" id="match-ring-value">0%</div>
              </div>
              <div className="match-ring-info">
                <h4>Excellent Match!</h4>
                <p>Your profile is well-aligned with available opportunities. Keep your skills updated for better matches.</p>
                <Link to="/profile" className="clay-btn clay-btn-sm clay-btn-green">Update Skills</Link>
              </div>
            </div>
          </div>
        </div>
        
        <div className="reveal" style={{marginTop: 'var(--space-2xl)'}}>
          <div className="dash-section-title">
            <h2>Real-Time Volunteering Map</h2>
          </div>
          <ImpactMap opportunities={opportunities} />
        </div>
      </main>
    </div>
  );
}
