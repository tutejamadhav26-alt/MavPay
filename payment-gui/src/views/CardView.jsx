import React from 'react';
import GlassCard from '../components/GlassCard';

export default function CardView({ cardColor, setCardColor, setCurrentScreen }) {
  return (
    <>
      <div className="scroll-area">
        <div className="screen-header">
          <button className="back-btn" onClick={() => setCurrentScreen('home')}>←</button>
          <div className="badge-custom">Customizable</div>
        </div>
        <h2 style={{fontSize:'1.6rem', fontWeight:'800', marginBottom:'1.5rem', letterSpacing:'-0.02em'}}>
          Design your<br/>Virtual Card
        </h2>
        <div className="card-preview-container" style={{display:'flex', justifyContent:'center', margin:'20px 0'}}>
          <div className="virtual-card" style={{
            background: cardColor,
            width: '290px',
            aspectRatio: '1.586',
            borderRadius: '16px',
            padding: '16px',
            display:'flex',
            flexDirection:'column',
            justifyContent:'space-between',
            boxShadow: '0 20px 40px rgba(0,0,0,0.5)'
          }}>
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start'}}>
              <div className="deck-card-chip"></div>
              <span style={{fontWeight:'800', fontSize:'0.9rem', fontStyle:'italic', color:'#fff'}}>MavPay</span>
            </div>
            <div className="deck-card-num">**** **** **** 8082</div>
            <div className="deck-card-bottom">
              <span>Harsh</span>
              <span>12/28</span>
            </div>
          </div>
        </div>
        <div className="swatch-container" style={{display:'flex', gap:'8px', justifyContent:'center'}}>
          {['var(--card-ace)', 'var(--card-sbi)', 'var(--card-amz)', 'linear-gradient(135deg, #00f5d4 0%, #8b5cf6 100%)'].map((color) => (
            <div key={color}
                 className={`swatch ${cardColor === color ? 'active' : ''}`}
                 style={{background: color, width:'40px', height:'40px', borderRadius:'8px', cursor:'pointer'}}
                 onClick={() => setCardColor(color)} />
          ))}
        </div>
        <div className="bottom-cta" style={{marginTop:'24px', display:'flex', justifyContent:'center'}}>
          <button className="btn-pill" onClick={() => setCurrentScreen('card-confirm')} style={{background:'var(--primary-glow)', color:'#000', padding:'12px 24px', borderRadius:'999px'}}>
            Get card for free
          </button>
        </div>
        {/* Bottom Navigation */}
        <div className="bottom-nav">
          <div className="bottom-nav-inner">
            <div className="nav-item" onClick={() => setCurrentScreen('home')}>
              <div className="nav-icon">🏠</div>
              <span>Home</span>
            </div>
            <div className="nav-item active" onClick={() => setCurrentScreen('card')}> 
              <div className="nav-icon">💳</div>
              <span>Card</span>
            </div>
            <div className="nav-item" onClick={() => setCurrentScreen('finance')}>
              <div className="nav-icon">📊</div>
              <span>Finance</span>
            </div>
            <div className="nav-item" onClick={() => setCurrentScreen('assistant')}>
              <div className="nav-icon">🤖</div>
              <span>Assistant</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
