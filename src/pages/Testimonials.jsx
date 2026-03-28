import React, { useEffect } from 'react';
import { initScrollReveal } from '../utils/animations.js';

export default function Testimonials() {
  useEffect(() => {
    initScrollReveal();
  }, []);

  const stories = [
    { 
      name: "Priya Sharma", 
      role: "NSS Volunteer, Delhi", 
      city: "New Delhi",
      story: "Maine VolunteerMatch ke zariye Yamuna cleanliness drive mein hissa liya. Teen mahine mein hamari team ne 200+ kg plastic haTA diya. Yeh platform ne sach mein meri aawaz ko ek purpose diya! 🌊", 
      avatar: "PS",
      gradient: "linear-gradient(135deg, #B8D8BA, #7FB5B1)"
    },
    { 
      name: "Arjun Nair", 
      role: "Tech Mentor, Bengaluru", 
      city: "Bengaluru",
      story: "Slum ke bachon ko coding sikhana — yeh mere liye sabse bada reward hai. VolunteerMatch ne mujhe Koramangala ke NGO se connect kiya, ab main har Saturday coding class leta hoon. 🚀", 
      avatar: "AN",
      gradient: "linear-gradient(135deg, #D4B8E0, #B8D8BA)"
    },
    { 
      name: "Fatima Sheikh", 
      role: "Healthcare Volunteer, Mumbai", 
      city: "Mumbai",
      story: "Dharavi mein health camp lagana ek sapna tha. Is platform par apply kiya, aur ek hafte mein 500 se zyada logon ka blood pressure check kiya. Sewa hi seva hai! ❤️", 
      avatar: "FS",
      gradient: "linear-gradient(135deg, #F5D5A0, #F0A898)"
    },
    { 
      name: "Rajesh Kumar", 
      role: "Literacy Activist, Hyderabad", 
      city: "Hyderabad",
      story: "Meri naani padh nahi sakti thi — isliye main rural literacy drive join kiya. Ab 40+ adults ek mahine mein apna naam likh lete hain. VolunteerMatch ne yeh connection banaya. ✏️", 
      avatar: "RK",
      gradient: "linear-gradient(135deg, #B8D8BA, #F5D5A0)"
    },
    { 
      name: "Ananya Iyer", 
      role: "Environmental Lead, Chennai", 
      city: "Chennai",
      story: "Marina Beach cleanup se shuru hua safar aaj ek poore movement mein badal gaya. Humne 1,200 volunteers mobilize kiye sirf 2 mahine mein — VolunteerMatch ke bina yeh possible nahi hota! 🌴", 
      avatar: "AI",
      gradient: "linear-gradient(135deg, #A8C8E8, #B8D8BA)"
    },
    { 
      name: "Vikram Patel", 
      role: "Disaster Relief, Ahmedabad", 
      city: "Ahmedabad",
      story: "Flood relief ke time main helpless feel kar raha tha, fir VolunteerMatch ne mujhe Gujarat Disaster Response Network se joda. Humne 3 gaanvon mein emergency rations pahunchaaye. Desh ke liye kuch karo! 🇮🇳", 
      avatar: "VP",
      gradient: "linear-gradient(135deg, #F0A898, #D4B8E0)"
    }
  ];

  return (
    <div className="testimonials-page" style={{paddingTop: 'calc(var(--nav-height) + var(--space-3xl))', minHeight: '100vh'}}>
      <div className="container" style={{maxWidth: '1000px'}}>
        <div className="reveal" style={{textAlign: 'center', marginBottom: 'var(--space-4xl)'}}>
          <h1 className="gradient-text" style={{fontSize: 'var(--fs-h2)', marginBottom: 'var(--space-sm)'}}>Stories of Impact 🇮🇳</h1>
          <p style={{color: 'var(--text-secondary)', fontSize: '1.2rem'}}>Har kone se India ke volunteers apni kahaniyan share karte hain.</p>
        </div>

        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-xl)'}}>
          {stories.map((story, i) => (
            <div key={i} className="reveal" style={{background: 'var(--bg-card)', padding: 'var(--space-2xl)', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-lg)', animationDelay: `${i * 0.1}s`, border: '1px solid var(--bg-tertiary)'}}>
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'var(--space-md)'}}>
                <div style={{display:'flex', gap:'3px'}}>
                  {[...Array(5)].map((_, idx) => (
                    <span key={idx} style={{color: '#FFD700', fontSize: '1.1rem', filter: 'drop-shadow(1px 1px 3px rgba(255,215,0,0.5))'}}>★</span>
                  ))}
                </div>
                <span style={{fontSize:'11px', padding:'3px 10px', borderRadius:'20px', background:'rgba(184,216,186,0.25)', color:'var(--green-soft-dark)', border:'1px solid rgba(184,216,186,0.6)', fontWeight:600}}>📍 {story.city}</span>
              </div>
              <p style={{fontStyle: 'italic', marginBottom: 'var(--space-lg)', color: 'var(--text-secondary)', lineHeight: 1.7}}>"{story.story}"</p>
              <div style={{display: 'flex', alignItems: 'center', gap: 'var(--space-md)'}}>
                <div style={{
                  width: '52px', height: '52px', 
                  background: story.gradient || 'linear-gradient(135deg, var(--clay-accent-light), var(--blue-muted))', 
                  color: 'white', borderRadius: '50%', 
                  display: 'flex', alignItems: 'center', justifyContent: 'center', 
                  fontWeight: 'bold', fontSize: '1rem',
                  boxShadow: 'var(--shadow-md)'
                }}>{story.avatar}</div>
                <div>
                  <div style={{fontWeight: 700, fontSize: 'var(--fs-md)'}}>{story.name}</div>
                  <div style={{fontSize: 'var(--fs-xs)', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing:'0.05em'}}>{story.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
