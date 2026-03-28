import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext.jsx';
import { supabase } from '../utils/supabase.js';

export default function Calendar() {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCalendar() {
      if (!user) return;
      try {
        const { data } = await supabase
          .from('applications')
          .select('*, opportunities(*)')
          .eq('user_id', user.id);
          
        if (data) setEvents(data);
      } catch (e) {
      } finally {
        setLoading(false);
      }
    }
    fetchCalendar();
  }, [user]);

  return (
    <div className="calendar-page" style={{paddingTop: 'calc(var(--nav-height) + var(--space-2xl))', minHeight:'100vh'}}>
      <div className="container" style={{maxWidth: '800px'}}>
        <h1 style={{marginBottom:'var(--space-xl)'}}>My Calendar</h1>
        <div style={{background:'var(--bg-card)', padding:'var(--space-2xl)', borderRadius:'var(--radius-xl)', boxShadow:'var(--shadow-md)'}}>
          
          {loading ? (
             <div style={{textAlign:'center', padding:'20px'}}>Loading schedule...</div>
          ) : events.length === 0 ? (
             <div style={{textAlign:'center', padding:'40px', color:'var(--text-secondary)'}}>
               <div style={{fontSize:'3rem', marginBottom:'10px'}}>📅</div>
               <p>Your calendar is empty. Join some events!</p>
             </div>
          ) : (
            <div style={{display:'flex', flexDirection:'column', gap:'var(--space-md)'}}>
              {events.map((ev, i) => {
                const innerOpp = ev.opportunities;
                if (!innerOpp) return null;
                const d = new Date(innerOpp.event_date || innerOpp.created_at).toLocaleDateString();
                return (
                  <div key={ev.id} style={{display:'flex', gap:'var(--space-lg)', padding:'var(--space-lg)', background:'var(--bg-secondary)', borderRadius:'var(--radius-lg)'}}>
                    <div style={{width:'60px', height:'60px', background:innerOpp.gradient_bg, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'2rem', borderRadius:'var(--radius-md)'}}>
                      {innerOpp.icon}
                    </div>
                    <div>
                      <h4 style={{marginBottom:'4px'}}>{innerOpp.title}</h4>
                      <p style={{fontSize:'var(--fs-xs)', color:'var(--text-tertiary)', marginBottom:'8px'}}>{innerOpp.organization} &nbsp;|&nbsp; {d}</p>
                      <span className={`clay-tag ${ev.status==='accepted'?'clay-tag-green':'clay-tag-blue'}`}>{ev.status.toUpperCase()}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
