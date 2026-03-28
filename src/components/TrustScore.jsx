import React, { useEffect, useState } from 'react';

export default function TrustScore({ score = 92, label = "Trust Score" }) {
  const [animatedScore, setAnimatedScore] = useState(0);
  
  useEffect(() => {
    // Animate the score counting up
    let start = 0;
    const duration = 1500;
    const increment = score / (duration / 16); 
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= score) {
        setAnimatedScore(score);
        clearInterval(timer);
      } else {
        setAnimatedScore(Math.floor(start));
      }
    }, 16);
    
    return () => clearInterval(timer);
  }, [score]);

  // SVG Circle Math: radius 40, circumference 2 * pi * 40 = 251.2
  const circumference = 251.2;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="trust-score-container reveal">
      <div className="trust-dial">
        <svg className="trust-ring" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="40" style={{ strokeDashoffset: offset }} />
        </svg>
        <span className="trust-dial-value">{animatedScore}%</span>
      </div>
      <div>
        <h4 style={{margin: 0, fontSize: 'var(--fs-md)', color: 'var(--text-primary)'}}>{label}</h4>
        <div style={{display:'flex', alignItems:'center', gap:'4px', marginTop:'4px'}}>
          <span className="verified-badge" style={{width:'18px', height:'18px', fontSize:'10px', marginLeft:0, animation:'none'}}>✓</span>
          <span style={{fontSize: 'var(--fs-xs)', color: 'var(--text-secondary)', fontWeight: 600}}>Highly Reliable</span>
        </div>
      </div>
    </div>
  );
}
