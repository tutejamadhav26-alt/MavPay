import React from 'react';
import { Delete } from 'lucide-react';

export default function Numpad({ onKeyPress }) {
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'delete'];

  return (
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: 'repeat(3, 1fr)', 
      gap: '16px',
      padding: '24px 40px' 
    }}>
      {keys.map((key) => (
        <button
          key={key}
          onClick={() => onKeyPress(key)}
          style={{
            background: 'transparent',
            border: 'none',
            color: 'white',
            fontSize: key === 'delete' ? '1.5rem' : '1.8rem',
            fontWeight: '500',
            height: '64px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            borderRadius: '16px',
            transition: 'background 0.2s',
          }}
          onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
          onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
        >
          {key === 'delete' ? <Delete size={28} /> : key}
        </button>
      ))}
    </div>
  );
}
