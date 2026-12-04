import React from 'react';
import { Home, BarChart2, CreditCard, Settings } from 'lucide-react';

export default function Layout({ children, activeTab = 'home', onTabChange }) {
  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'stats', icon: BarChart2, label: 'Statistic' },
    { id: 'card', icon: CreditCard, label: 'Card' },
    { id: 'settings', icon: Settings, label: 'Settings' }
  ];

  return (
    <div className="app-container">
      <div className="mobile-view-container">
        
        {/* Main Content Area */}
        <div style={{ flex: 1, overflowY: 'auto', paddingBottom: '80px', position: 'relative' }}>
          {children}
        </div>

        {/* Bottom Navigation */}
        <div 
          className="glass-panel" 
          style={{ 
            position: 'absolute', 
            bottom: '20px', 
            left: '20px', 
            right: '20px', 
            display: 'flex',
            justifyContent: 'space-between',
            padding: '12px 24px',
            borderRadius: '999px',
            background: 'rgba(25, 25, 30, 0.75)',
            zIndex: 100
          }}
        >
          {navItems.map((item) => (
            <div 
              key={item.id}
              onClick={() => onTabChange && onTabChange(item.id)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '4px',
                cursor: 'pointer',
                color: activeTab === item.id ? '#ffffff' : 'rgba(255, 255, 255, 0.4)',
                transition: 'all 0.2s ease'
              }}
            >
              <item.icon size={22} style={{ 
                strokeWidth: activeTab === item.id ? 2.5 : 2,
                color: activeTab === item.id ? '#fff' : 'rgba(255, 255, 255, 0.4)'
              }} />
              <span style={{ fontSize: '0.65rem', fontWeight: activeTab === item.id ? 600 : 500 }}>
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
