import React from 'react';

export default function WelcomeView({ onLogin }) {
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', padding: '40px 24px' }}>
      
      <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative' }}>
        {/* Floating cards simulation */}
        <div style={{ position: 'relative', width: '220px', height: '300px' }}>
          
          <div style={{
            position: 'absolute',
            width: '180px',
            height: '280px',
            background: 'linear-gradient(135deg, #111, #222)',
            borderRadius: '16px',
            border: '1px solid rgba(255,255,255,0.1)',
            transform: 'rotate(-10deg) translate(-20px, 10px)',
            boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
            zIndex: 1,
            opacity: 0.6
          }} />
          
          <div style={{
            position: 'absolute',
            width: '200px',
            height: '310px',
            background: 'linear-gradient(135deg, #1f2029, #13141a)',
            borderRadius: '16px',
            border: '1px solid rgba(255,255,255,0.15)',
            transform: 'rotate(-4deg) translate(10px, 0px)',
            boxShadow: '0 30px 60px rgba(0,0,0,0.8)',
            zIndex: 2,
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            <div style={{ textAlign: 'right', fontWeight: 'bold', fontSize: '1.2rem', fontStyle: 'italic' }}>VISA</div>
            <div>
              <div style={{ fontSize: '0.6rem', color: '#888', marginBottom: '4px' }}>MAX MEDINGER</div>
              <div style={{ letterSpacing: '2px', fontSize: '0.9rem', marginBottom: '16px' }}>4000 1234 5678 9010</div>
              <div style={{ display: 'flex', gap: '16px', fontSize: '0.6rem', color: '#888' }}>
                <div>EXP<br/><span style={{ color: '#fff', fontSize: '0.7rem' }}>11/24</span></div>
                <div>CVC<br/><span style={{ color: '#fff', fontSize: '0.7rem' }}>000</span></div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
      
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: '500', marginBottom: '12px', lineHeight: 1.2 }}>
          Smarter payments. Better<br/>money management.
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.5 }}>
          Simplify payments, streamline expenses,<br/>and enjoy better control over your financial journey.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <button className="btn-primary" onClick={onLogin}>
          <img src="https://img.icons8.com/color/24/000000/google-logo.png" alt="Google" style={{ width: '18px' }}/>
          Continue with Google
        </button>
        <button className="btn-glass" onClick={onLogin} style={{ background: 'linear-gradient(90deg, #1f1424, #121420)' }}>
          <img src="https://img.icons8.com/ios-glyphs/24/ffffff/mac-os.png" alt="Apple" style={{ width: '18px' }}/>
          Continue with Apple
        </button>
      </div>

      <div style={{ textAlign: 'center', marginTop: '24px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
        Already have an account? <span style={{ color: '#fff', fontWeight: '600', cursor: 'pointer' }} onClick={onLogin}>Log in</span>
      </div>

    </div>
  );
}
