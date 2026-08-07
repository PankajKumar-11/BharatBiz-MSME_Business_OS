import React, { useEffect, useState } from 'react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [phase, setPhase] = useState<'logo' | 'text' | 'agents' | 'out'>('logo');
  const [agentIndex, setAgentIndex] = useState(0);

  const agents = [
    { icon: '🧾', label: 'Counter POS', color: '#0F6B5C' },
    { icon: '🎤', label: 'Voice Billing', color: '#D4573F' },
    { icon: '📸', label: 'OCR Scanner', color: '#2563EB' },
    { icon: '🛡️', label: 'GST Auditor', color: '#7C3AED' },
  ];

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('text'), 600);
    const t2 = setTimeout(() => setPhase('agents'), 1200);
    const t3 = setInterval(() => {
      setAgentIndex(i => (i + 1) % agents.length);
    }, 420);
    const t4 = setTimeout(() => {
      clearInterval(t3);
      setPhase('out');
    }, 2800);
    const t5 = setTimeout(onComplete, 3300);

    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t4); clearTimeout(t5); clearInterval(t3); };
  }, []);

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 9999,
      background: 'linear-gradient(135deg, #0a2e28 0%, #0F6B5C 55%, #0a2e28 100%)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      opacity: phase === 'out' ? 0 : 1,
      transition: phase === 'out' ? 'opacity 0.5s ease' : 'none',
      overflow: 'hidden',
    }}>
      {/* Ambient orbs */}
      <div style={{
        position: 'absolute', width: 500, height: 500, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(15,107,92,0.35) 0%, transparent 70%)',
        top: '-120px', right: '-120px', filter: 'blur(40px)', animation: 'pulse-orb 3s ease-in-out infinite',
      }} />
      <div style={{
        position: 'absolute', width: 400, height: 400, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(212,87,63,0.2) 0%, transparent 70%)',
        bottom: '-100px', left: '-100px', filter: 'blur(40px)', animation: 'pulse-orb 4s ease-in-out infinite reverse',
      }} />

      {/* Grid pattern */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.06,
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
      }} />

      {/* Main content */}
      <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>

        {/* Logo icon */}
        <div style={{
          width: 90, height: 90, borderRadius: 22, overflow: 'hidden',
          boxShadow: '0 0 0 2px rgba(255,255,255,0.15), 0 20px 60px rgba(0,0,0,0.4)',
          opacity: phase === 'logo' ? 0 : 1,
          transform: phase === 'logo' ? 'scale(0.6)' : 'scale(1)',
          transition: 'opacity 0.5s ease, transform 0.5s cubic-bezier(0.34,1.56,0.64,1)',
        }}>
          <img src="/favicon.png" alt="BharatBiz" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
        </div>

        {/* Brand name */}
        <div style={{
          opacity: phase === 'logo' || phase === 'text' ? (phase === 'text' ? 0 : 0) : 1,
          transform: (phase === 'logo') ? 'translateY(12px)' : 'translateY(0)',
          transition: 'opacity 0.5s ease 0.1s, transform 0.5s ease 0.1s',
          textAlign: 'center',
        }}>
          <div style={{
            fontSize: '2.6rem', fontWeight: 800, color: '#fff', letterSpacing: '-0.03em',
            fontFamily: "'Space Grotesk', 'Inter', sans-serif",
            opacity: phase !== 'logo' ? 1 : 0,
            transition: 'opacity 0.6s ease 0.2s',
          }}>
            BharatBiz
            <span style={{ color: '#D4573F', marginLeft: 3 }}>.</span>
          </div>
          <div style={{
            fontSize: '0.85rem', fontWeight: 600, color: 'rgba(255,255,255,0.55)',
            letterSpacing: '0.2em', textTransform: 'uppercase', marginTop: 4,
            fontFamily: "'Inter', sans-serif",
            opacity: phase !== 'logo' ? 1 : 0,
            transition: 'opacity 0.6s ease 0.35s',
          }}>
            MSME Business OS
          </div>
        </div>

        {/* Agent cycling display */}
        {phase === 'agents' || phase === 'out' ? (
          <div style={{
            display: 'flex', alignItems: 'center', gap: '0.6rem',
            background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: 100, padding: '0.5rem 1.2rem',
            opacity: phase === 'agents' ? 1 : 0,
            transition: 'opacity 0.3s ease',
            minWidth: 200, justifyContent: 'center',
          }}>
            <span style={{ fontSize: '1.1rem', transition: 'all 0.3s ease' }}>
              {agents[agentIndex].icon}
            </span>
            <span style={{
              fontSize: '0.82rem', fontWeight: 600, color: 'rgba(255,255,255,0.85)',
              fontFamily: "'Inter', sans-serif", transition: 'all 0.3s ease',
            }}>
              Loading {agents[agentIndex].label}
            </span>
            <span style={{
              display: 'flex', gap: 3, marginLeft: 4,
            }}>
              {[0,1,2].map(i => (
                <span key={i} style={{
                  width: 4, height: 4, borderRadius: '50%', background: 'rgba(255,255,255,0.5)',
                  animation: `dot-bounce 0.8s ease-in-out ${i * 0.15}s infinite`,
                  display: 'inline-block',
                }} />
              ))}
            </span>
          </div>
        ) : (
          <div style={{ height: 40 }} />
        )}

        {/* Progress bar */}
        <div style={{
          width: 200, height: 2, background: 'rgba(255,255,255,0.12)', borderRadius: 2, overflow: 'hidden',
          opacity: phase !== 'logo' ? 1 : 0, transition: 'opacity 0.4s ease',
        }}>
          <div style={{
            height: '100%', borderRadius: 2,
            background: 'linear-gradient(90deg, #0F6B5C, #D4573F)',
            animation: 'progress-fill 2.2s ease-out forwards',
          }} />
        </div>
      </div>

      <style>{`
        @keyframes pulse-orb {
          0%, 100% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.1); opacity: 1; }
        }
        @keyframes dot-bounce {
          0%, 80%, 100% { transform: translateY(0); opacity: 0.5; }
          40% { transform: translateY(-4px); opacity: 1; }
        }
        @keyframes progress-fill {
          0% { width: 0%; }
          20% { width: 25%; }
          60% { width: 70%; }
          85% { width: 88%; }
          100% { width: 100%; }
        }
      `}</style>
    </div>
  );
};
