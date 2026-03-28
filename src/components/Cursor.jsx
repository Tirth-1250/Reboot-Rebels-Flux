import React, { useEffect, useRef, useState } from 'react';

export default function Cursor() {
  const cursorRef = useRef(null);
  const dotRef = useRef(null);
  
  // Positional state avoiding React renders for 60fps
  const mouse = useRef({ x: window.innerWidth/2, y: window.innerHeight/2 });
  const circle = useRef({ x: window.innerWidth/2, y: window.innerHeight/2 });
  const requestRef = useRef();

  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  // Animation Loop
  const animate = () => {
    // Easing for the trailing circle
    circle.current.x += (mouse.current.x - circle.current.x) * 0.15;
    circle.current.y += (mouse.current.y - circle.current.y) * 0.15;

    if (cursorRef.current && dotRef.current) {
      // Direct DOM manipulation for maximum performance
      dotRef.current.style.transform = `translate3d(${mouse.current.x}px, ${mouse.current.y}px, 0)`;
      cursorRef.current.style.transform = `translate3d(${circle.current.x}px, ${circle.current.y}px, 0)`;
    }
    
    requestRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    const onMouseMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };
    
    const onMouseDown = () => setIsClicked(true);
    const onMouseUp = () => setIsClicked(false);
    
    // Check for interactive hovers
    const handleMouseOver = (e) => {
      const target = e.target;
      if (
        target.tagName.toLowerCase() === 'a' ||
        target.tagName.toLowerCase() === 'button' ||
        target.closest('.clay-btn') ||
        target.closest('.tilt-card') ||
        target.closest('input')
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('mouseover', handleMouseOver);
    
    requestRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(requestRef.current);
    };
  }, []);

  return (
    <>
      <style>{`
        * {
          cursor: none !important; /* Hide default cursor */
        }
        .custom-cursor-dot {
          position: fixed;
          top: 0; left: 0;
          width: 8px; height: 8px;
          background: var(--clay-accent-dark);
          border-radius: 50%;
          pointer-events: none;
          z-index: 99999;
          transform: translate(-50%, -50%);
          transition: width 0.2s, height 0.2s;
        }
        .custom-cursor-ring {
          position: fixed;
          top: -16px; left: -16px;
          width: 40px; height: 40px;
          border: 2px solid rgba(139, 150, 198, 0.5); /* var(--clay-accent-dark) */
          border-radius: 50%;
          pointer-events: none;
          z-index: 99998;
          transition: width 0.3s, height 0.3s, border-color 0.3s, background 0.3s, top 0.3s, left 0.3s;
          box-shadow: 0 4px 12px rgba(166, 177, 225, 0.4), inset 0 2px 6px rgba(255, 255, 255, 0.5);
        }
        
        .custom-cursor-ring.hovered {
          width: 60px; height: 60px;
          top: -26px; left: -26px;
          background: rgba(139, 150, 198, 0.1);
          border-color: transparent;
          backdrop-filter: blur(2px);
        }
        
        .custom-cursor-ring.clicked {
          width: 25px; height: 25px;
          top: -8.5px; left: -8.5px;
          border-color: var(--clay-accent-dark);
          background: rgba(139, 150, 198, 0.2);
        }
        
        @media (max-width: 768px) {
          .custom-cursor-dot, .custom-cursor-ring { display: none !important; }
          * { cursor: auto !important; }
        }
      `}</style>
      <div 
        ref={dotRef} 
        className={`custom-cursor-dot ${isHovered ? 'hovered' : ''}`} 
      />
      <div 
        ref={cursorRef} 
        className={`custom-cursor-ring ${isHovered ? 'hovered' : ''} ${isClicked ? 'clicked' : ''}`} 
      />
    </>
  );
}
