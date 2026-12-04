import React from 'react';
import GlassCard from '../components/GlassCard';
import { Send, Grid, Bell, ArrowDownLeft } from 'lucide-react';

export default function DashboardView({ 
  isConnected, stats, cardColor, setShowAddFunds, setCurrentScreen, 
  fetchPayments, searchQuery, setSearchQuery, statusFilter, setStatusFilter, 
  filteredPayments, handleProcess, handleRefund, copyToClipboard 
}) {
  return (
    <div style={{ padding: '40px 24px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '8px' }}>
          <div style={{ padding: '8px 16px', borderRadius: '999px', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: '8px', border: '1px solid rgba(255,255,255,0.1)' }}>
            <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: '#ff7b54', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
              H
            </div>
            <span style={{ fontSize: '0.8rem', fontWeight: 500 }}>Hi, Harsh ▾</span>
          </div>
        </div>
        <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(255,255,255,0.1)', position: 'relative' }}>
          <Bell size={18} />
          {isConnected && <div style={{position: 'absolute', top: 10, right: 10, width: 6, height: 6, borderRadius: '50%', background: '#00f5d4'}} />}
        </div>
      </div>

      {/* Balance Area */}
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '8px' }}>
          Total Balance 
        </div>
        <div style={{ fontSize: '3rem', fontWeight: 500, letterSpacing: '-1px' }}>
          ₹{stats.volume.toFixed(0)}<span style={{ color: 'var(--text-secondary)' }}>.00</span>
        </div>
        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '8px' }}>
          used 30.7%, <span style={{color: '#fff'}}>₹{(stats.volume * 2.3).toFixed(0)} available</span>
        </div>
      </div>

      {/* Overlapping Stacked Card Deck */}
      <div style={{ position: 'relative', height: '200px', cursor: 'pointer' }} onClick={() => setCurrentScreen('card-customize')}>
        <div style={{
          position: 'absolute', width: '90%', left: '5%', height: '180px', top: '20px',
          background: 'linear-gradient(135deg, #222, #111)', borderRadius: '16px', zIndex: 1, border: '1px solid rgba(255,255,255,0.1)',
          display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '16px'
        }}>
          <div style={{ width: '35px', height: '25px', background: 'gold', borderRadius: '4px', opacity: 0.8 }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', color: '#888', fontSize: '0.8rem' }}>
            <span>**** **** **** 5050</span><span>10/30</span>
          </div>
        </div>

        <div style={{
          position: 'absolute', width: '95%', left: '2.5%', height: '180px', top: '10px',
          background: 'linear-gradient(135deg, #1f2029, #13141a)', borderRadius: '16px', zIndex: 2, border: '1px solid rgba(255,255,255,0.15)',
          display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '16px'
        }}>
          <div style={{ width: '35px', height: '25px', background: 'gold', borderRadius: '4px', opacity: 0.9 }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', color: '#aaa', fontSize: '0.8rem' }}>
            <span>**** **** **** 9090</span><span>08/29</span>
          </div>
        </div>

        <div style={{
          position: 'absolute', width: '100%', left: '0', height: '180px', top: '0',
          background: cardColor, borderRadius: '16px', zIndex: 3, boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
          display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '20px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div style={{ width: '40px', height: '28px', background: 'gold', borderRadius: '6px' }} />
            <span style={{ fontWeight: '800', fontSize: '0.9rem', fontStyle: 'italic', color: '#fff' }}>MavPay</span>
          </div>
          <div style={{ letterSpacing: '2px', fontSize: '1.1rem', color: '#fff', textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>**** **** **** 8082</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'rgba(255,255,255,0.9)', fontSize: '0.85rem' }}>
            <span>Harsh</span><span>12/28</span>
          </div>
        </div>
      </div>

      {/* Action Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
        <GlassCard style={{ padding: '16px 8px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', cursor: 'pointer', background: 'var(--primary-glow)', color: '#000' }}>
          <div onClick={() => setShowAddFunds(true)} style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <div style={{ fontSize: '1.2rem' }}>➕</div>
            <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>Add Funds</span>
          </div>
        </GlassCard>
        
        <GlassCard style={{ padding: '16px 8px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
          <div onClick={() => setCurrentScreen('send')} style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <Send size={18} />
            <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>Send</span>
          </div>
        </GlassCard>

        <GlassCard style={{ padding: '16px 8px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
          <div onClick={fetchPayments} style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <div style={{ fontSize: '1.2rem' }}>🔄</div>
            <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>Refresh</span>
          </div>
        </GlassCard>
      </div>

      <div style={{ padding: '16px', borderRadius: '16px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h3 style={{ fontSize: '1rem', fontWeight: 'bold' }}>Get 5% Cashback</h3>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>On your new virtual card</p>
        </div>
        <div style={{ fontSize: '1.5rem' }}>✨</div>
      </div>

      <hr style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,0.05)' }} />

      {/* Transactions */}
      <div>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 500, marginBottom: '16px' }}>Recent Transactions</h3>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
          <input 
            type="text" 
            placeholder="Search transactions..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            style={{ width: '100%', padding: '12px 16px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontSize: '0.9rem' }}
          />
          <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
            {['ALL', 'PENDING', 'COMPLETED', 'REFUNDED', 'FAILED'].map(status => (
              <button 
                key={status} 
                onClick={() => setStatusFilter(status)}
                style={{ 
                  padding: '6px 12px', borderRadius: '999px', fontSize: '0.7rem', fontWeight: 600, border: 'none', cursor: 'pointer', whiteSpace: 'nowrap',
                  background: statusFilter === status ? '#fff' : 'rgba(255,255,255,0.1)',
                  color: statusFilter === status ? '#000' : '#fff'
                }}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {filteredPayments.map(txn => (
            <div key={txn.transactionId} style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '16px', padding: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>
                    {txn.status === 'COMPLETED' ? '✅' : txn.status === 'FAILED' ? '❌' : txn.status === 'REFUNDED' ? '🔄' : '⏳'}
                  </div>
                  <div>
                    <div style={{ fontWeight: 500, fontSize: '0.95rem' }}>{txn.description || 'Transfer'}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{txn.email}</div>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: 500, color: txn.status === 'COMPLETED' ? '#00f5d4' : (txn.status === 'FAILED' ? '#ff595e' : '#fff') }}>
                    {txn.currency === 'INR' ? '₹' : (txn.currency === 'USD' ? '$' : (txn.currency === 'EUR' ? '€' : '£'))}{txn.amount.toFixed(0)}
                  </div>
                  <div style={{ fontSize: '0.65rem', padding: '2px 6px', borderRadius: '4px', background: 'rgba(255,255,255,0.1)', display: 'inline-block', marginTop: '4px' }}>
                    {txn.status}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
                {txn.status === 'PENDING' && (
                  <>
                    <button onClick={() => handleProcess(txn.transactionId, true)} style={{ flex: 1, padding: '8px', borderRadius: '8px', background: '#00f5d4', color: '#000', border: 'none', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer' }}>Approve</button>
                    <button onClick={() => handleProcess(txn.transactionId, false)} style={{ flex: 1, padding: '8px', borderRadius: '8px', background: 'rgba(255,89,94,0.2)', color: '#ff595e', border: '1px solid rgba(255,89,94,0.4)', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer' }}>Decline</button>
                  </>
                )}
                {txn.status === 'COMPLETED' && (
                  <button onClick={() => handleRefund(txn.transactionId)} style={{ flex: 1, padding: '8px', borderRadius: '8px', background: 'rgba(255,255,255,0.1)', color: '#fff', border: 'none', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer' }}>Refund</button>
                )}
                <button onClick={() => copyToClipboard(txn.transactionId)} style={{ flex: 1, padding: '8px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', color: '#ccc', border: '1px solid rgba(255,255,255,0.1)', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer' }}>Copy ID</button>
              </div>

            </div>
          ))}
          {filteredPayments.length === 0 && (
            <p style={{textAlign:'center', color:'#555', marginTop: '16px', fontSize:'0.8rem'}}>No transactions found.</p>
          )}
        </div>
      </div>

    </div>
  );
}
