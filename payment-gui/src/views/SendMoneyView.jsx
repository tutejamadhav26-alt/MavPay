import React, { useState } from 'react';
import Numpad from '../components/Numpad';
import { ArrowLeft, MoreVertical, Calendar } from 'lucide-react';

export default function SendMoneyView({ onBack, onSend }) {
  const [amount, setAmount] = useState('120.00');

  const handleKeyPress = (key) => {
    if (key === 'delete') {
      setAmount(amount.slice(0, -1) || '0');
    } else {
      setAmount(amount === '0' && key !== '.' ? key : amount + key);
    }
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      
      {/* Header */}
      <div style={{ padding: '40px 24px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button onClick={onBack} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'pointer' }}>
          <ArrowLeft size={18} />
        </button>
        
        <div style={{ padding: '6px 16px', borderRadius: '999px', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: '8px', border: '1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ width: '24px', height: '24px', borderRadius: '50%', overflow: 'hidden' }}>
            <img src="https://i.pravatar.cc/150?img=12" alt="Riyad Noor" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <span style={{ fontSize: '0.8rem', fontWeight: 500 }}>Send to Riyad Noor ▾</span>
        </div>

        <button style={{ background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer' }}>
          <MoreVertical size={20} />
        </button>
      </div>

      {/* Amount Display */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
          <span style={{ fontSize: '4rem', fontWeight: 500, letterSpacing: '-1px' }}>{amount}</span>
          <span style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>|</span>
          <span style={{ fontSize: '1.2rem', fontWeight: 500, marginLeft: '8px' }}>USD ▾</span>
        </div>
        
        <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginTop: '16px' }}>
          Available balance $578,395.00 
          <img src="https://flagcdn.com/w20/us.png" alt="USD" style={{ borderRadius: '2px', width: '18px' }}/> ▾
        </div>
      </div>

      {/* Schedule toggle */}
      <div style={{ padding: '0 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
          <Calendar size={18} />
          <span>Schedule this payment</span>
        </div>
        <div style={{ width: '40px', height: '24px', borderRadius: '12px', background: 'rgba(255,255,255,0.1)', position: 'relative' }}>
          <div style={{ width: '18px', height: '18px', borderRadius: '50%', background: 'rgba(255,255,255,0.4)', position: 'absolute', top: '3px', left: '3px' }} />
        </div>
      </div>

      <div style={{ padding: '0 24px 24px' }}>
        <button className="btn-primary" onClick={() => onSend(amount)}>
          Send Money
        </button>
      </div>

      {/* Numpad bottom */}
      <div style={{ background: 'rgba(25, 25, 30, 0.4)', borderTopLeftRadius: '32px', borderTopRightRadius: '32px', backdropFilter: 'blur(20px)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <Numpad onKeyPress={handleKeyPress} />
      </div>

    </div>
  );
}
