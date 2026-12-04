import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  CreditCard,
  ArrowUpRight,
  Receipt,
  RotateCcw,
  Bell,
  Search,
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Wallet,
  TrendingUp,
  RefreshCw,
  X
} from 'lucide-react';
import MavPayLogo from './components/MavPayLogo';
import './index.css';

const API_CARDS = '/api/cards';
const API_PAYMENTS = '/api/payments';
const API_MESSAGES = '/api/messages';

const CARD_THEME_CLASS = {
  'Basic Debit Card': '',
  'Premium Credit Card': 'theme-premium',
  'Virtual Shopping Card': 'theme-virtual',
  'Travel Black Card': 'theme-travel'
};

function App() {
  const [activeTab, setActiveTab] = useState('cards');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [toasts, setToasts] = useState([]);

  // Cards State
  const [cards, setCards] = useState([]);
  const [selectedType, setSelectedType] = useState('Basic Debit Card');
  const [cardHolder, setCardHolder] = useState('');
  const [cardNumberInput, setCardNumberInput] = useState('');
  const [limit, setLimit] = useState(50000);
  const [editingCardId, setEditingCardId] = useState(null);

  // Money Transactions State
  const [selectedHolderForTxn, setSelectedHolderForTxn] = useState('');
  const [selectedCardIdForTxn, setSelectedCardIdForTxn] = useState('');
  const [sendAmount, setSendAmount] = useState('');
  const [editingTxnId, setEditingTxnId] = useState(null);
  const [transactions, setTransactions] = useState([]);

  // Refund State
  const [refundTxnId, setRefundTxnId] = useState('');
  const [refundReason, setRefundReason] = useState('');

  // Messages / Updates State
  const [messages, setMessages] = useState([]);

  const showToast = (message, variant = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts(prev => [...prev, { id, message, variant }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4200);
  };

  const dismissToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Fetch Cards from Backend
  const fetchCards = async () => {
    try {
      const res = await axios.get(API_CARDS);
      setCards(res.data || []);
    } catch (err) {
      console.error('Error fetching cards:', err);
    }
  };

  // Fetch Payments from Backend
  const fetchPayments = async () => {
    try {
      const res = await axios.get(API_PAYMENTS);
      const formatted = (res.data || []).map(p => ({
        id: p.transactionId,
        mongoId: p.id,
        type: 'Transfer',
        sender: p.email || 'Card Holder',
        cardType: p.description && p.description.includes('|') ? p.description.split('|')[0] : 'Standard Card',
        cardNumber: p.description && p.description.includes('|') ? p.description.split('|')[1] : 'N/A',
        amount: `₹${(p.amount || 0).toLocaleString('en-IN')}`,
        numericAmount: p.amount || 0,
        status: p.status || 'COMPLETED',
        date: p.createdAt ? p.createdAt.split('T')[0] : new Date().toISOString().split('T')[0]
      }));
      setTransactions(formatted);
    } catch (err) {
      console.error('Error fetching payments:', err);
    }
  };

  // Fetch Messages from Backend
  const fetchMessages = async () => {
    try {
      const res = await axios.get(API_MESSAGES);
      setMessages(res.data || []);
    } catch (err) {
      console.error('Error fetching messages:', err);
    }
  };

  const loadInitialData = async () => {
    setLoading(true);
    await Promise.all([fetchCards(), fetchPayments(), fetchMessages()]);
    setLoading(false);
  };

  useEffect(() => {
    loadInitialData();
  }, []);

  // Auto generate 16 digit card number if empty
  const generateCardNumber = () => {
    const randomDigits = () => Math.floor(1000 + Math.random() * 9000);
    return `${randomDigits()} ${randomDigits()} ${randomDigits()} ${randomDigits()}`;
  };

  // Card Handlers
  const handleCreateOrUpdateCard = async (e) => {
    e.preventDefault();
    if (!cardHolder.trim()) {
      showToast('Please enter card holder name.', 'error');
      return;
    }
    if (Number(limit) <= 0) {
      showToast('Card limit must be greater than ₹0.', 'error');
      return;
    }

    const finalCardNumber = cardNumberInput.trim() || generateCardNumber();
    const cardData = {
      type: selectedType,
      number: finalCardNumber,
      holder: cardHolder,
      limit: Number(limit)
    };

    try {
      if (editingCardId) {
        await axios.put(`${API_CARDS}/${editingCardId}`, cardData);
        setEditingCardId(null);
        showToast('Card updated successfully.');
      } else {
        await axios.post(API_CARDS, cardData);
        showToast('New card created and saved.');
      }
      fetchCards();
    } catch (err) {
      console.error('Failed to save card:', err);
      showToast('Failed to save card.', 'error');
    }

    setCardHolder('');
    setCardNumberInput('');
    setLimit(50000);
    setSelectedType('Basic Debit Card');
  };

  const handleEditCard = (card) => {
    setEditingCardId(card.id);
    setSelectedType(card.type);
    setCardHolder(card.holder);
    setCardNumberInput(card.number);
    setLimit(card.limit);
    setActiveTab('cards');
  };

  const handleDeleteCard = async (id) => {
    if (!window.confirm('Are you sure you want to delete this card?')) return;
    try {
      await axios.delete(`${API_CARDS}/${id}`);
      if (editingCardId === id) {
        setEditingCardId(null);
        setCardHolder('');
        setCardNumberInput('');
        setLimit(50000);
      }
      fetchCards();
      showToast('Card deleted.');
    } catch (err) {
      console.error('Failed to delete card:', err);
      showToast('Failed to delete card.', 'error');
    }
  };

  const handleCancelCardEdit = () => {
    setEditingCardId(null);
    setCardHolder('');
    setCardNumberInput('');
    setLimit(50000);
    setSelectedType('Basic Debit Card');
  };

  // Filter Cards by Selected Holder for Money Transactions
  const holderCards = cards.filter(c => c.holder.toLowerCase() === selectedHolderForTxn.toLowerCase());
  const selectedCard = holderCards.find(c => String(c.id) === String(selectedCardIdForTxn)) || holderCards[0];

  // Money Transfer Handler
  const handleSendOrUpdateMoney = async (e) => {
    e.preventDefault();
    const numAmount = Number(sendAmount);

    if (!selectedHolderForTxn || !numAmount) {
      showToast('Please select a card holder and enter a valid amount.', 'error');
      return;
    }

    if (numAmount <= 0) {
      showToast('Transfer amount must be greater than ₹0.', 'error');
      return;
    }

    // Check Card Limit
    if (selectedCard && numAmount > selectedCard.limit) {
      showToast(
        `Transfer amount (₹${numAmount.toLocaleString('en-IN')}) exceeds Card Limit (₹${selectedCard.limit.toLocaleString('en-IN')}).`,
        'error'
      );
      return;
    }

    const payload = {
      email: selectedHolderForTxn,
      amount: numAmount,
      currency: 'INR',
      description: `${selectedCard ? selectedCard.type : 'Standard Card'}|${selectedCard ? selectedCard.number : 'N/A'}`
    };

    try {
      if (editingTxnId) {
        await axios.post(`${API_PAYMENTS}/${editingTxnId}/process?success=true`);
        setEditingTxnId(null);
        showToast('Transaction updated successfully.');
      } else {
        await axios.post(`${API_PAYMENTS}/initiate`, payload);
        showToast(`Transferred ₹${numAmount.toLocaleString('en-IN')} successfully.`);
      }
      fetchPayments();
      fetchMessages();
      fetchCards();
    } catch (err) {
      console.error('Transaction failed:', err);
      showToast('Transaction failed. Check backend connection.', 'error');
    }

    setSelectedHolderForTxn('');
    setSelectedCardIdForTxn('');
    setSendAmount('');
  };

  const handleEditTxn = (txn) => {
    setEditingTxnId(txn.id);
    setSelectedHolderForTxn(txn.sender);
    setSendAmount(txn.numericAmount || 0);
    setActiveTab('money-transactions');
  };

  const handleDeleteTxn = (id) => {
    if (!window.confirm('Delete this transaction record?')) return;
    setTransactions(transactions.filter(t => t.id !== id));
    if (editingTxnId === id) {
      setEditingTxnId(null);
      setSelectedHolderForTxn('');
      setSelectedCardIdForTxn('');
      setSendAmount('');
    }
    showToast('Transaction removed from view.');
  };

  const handleCancelTxnEdit = () => {
    setEditingTxnId(null);
    setSelectedHolderForTxn('');
    setSelectedCardIdForTxn('');
    setSendAmount('');
  };

  // Filter non-refunded transactions for Refund dropdown
  const refundableTransactions = transactions.filter(t => t.status !== 'REFUNDED' && t.status !== 'Refunded');

  // Refund Handler
  const handleRefund = async (e) => {
    e.preventDefault();
    if (!refundTxnId) return;

    try {
      await axios.post(`${API_PAYMENTS}/${refundTxnId}/refund`);
      showToast('Refund processed and restored to user card limit.');
      fetchPayments();
      fetchCards();
      fetchMessages();
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Failed to process refund on backend.';
      showToast(errorMsg, 'error');
    }

    setRefundTxnId('');
    setRefundReason('');
  };

  // Filter Cards by Search Query
  const filteredCards = cards.filter(card =>
    card.holder.toLowerCase().includes(searchQuery.toLowerCase()) ||
    card.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Filter Transactions by Search Query (by user/holder name or card type)
  const filteredTransactions = transactions.filter(txn =>
    txn.sender.toLowerCase().includes(searchQuery.toLowerCase()) ||
    txn.cardType.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Statistics summaries
  const totalVolume = transactions.reduce((acc, t) => acc + (t.numericAmount || 0), 0);

  return (
    <div className="app-wrapper">
      {/* Toast Notifications */}
      {toasts.length > 0 && (
        <div className="toast-stack" role="status" aria-live="polite">
          {toasts.map(toast => (
            <div key={toast.id} className={`toast-item ${toast.variant}`}>
              {toast.variant === 'error' ? (
                <AlertCircle size={18} color="#dc2626" style={{ flexShrink: 0, marginTop: 1 }} />
              ) : (
                <CheckCircle2 size={18} color="#059669" style={{ flexShrink: 0, marginTop: 1 }} />
              )}
              <span>{toast.message}</span>
              <button
                type="button"
                className="toast-close"
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
              >
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Left Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <MavPayLogo size={58} interactive />
          <div>
            <div className="sidebar-title">MavPay</div>
            <div className="sidebar-subtitle">Payment Suite</div>
          </div>
        </div>

        <div>
          <div className="nav-section-label">Main Navigation</div>
          <div className="nav-list">
            <button
              className={`nav-btn ${activeTab === 'cards' ? 'active' : ''}`}
              onClick={() => setActiveTab('cards')}
            >
              <div className="nav-btn-left">
                <CreditCard size={18} className="nav-icon" />
                <span>Cards Management</span>
              </div>
              <span className="badge-count">{cards.length}</span>
            </button>

            <button
              className={`nav-btn ${activeTab === 'money-transactions' ? 'active' : ''}`}
              onClick={() => setActiveTab('money-transactions')}
            >
              <div className="nav-btn-left">
                <ArrowUpRight size={18} className="nav-icon" />
                <span>Send Money</span>
              </div>
            </button>

            <button
              className={`nav-btn ${activeTab === 'transaction-records' ? 'active' : ''}`}
              onClick={() => setActiveTab('transaction-records')}
            >
              <div className="nav-btn-left">
                <Receipt size={18} className="nav-icon" />
                <span>Transactions</span>
              </div>
              <span className="badge-count">{transactions.length}</span>
            </button>

            <button
              className={`nav-btn ${activeTab === 'refund' ? 'active' : ''}`}
              onClick={() => setActiveTab('refund')}
            >
              <div className="nav-btn-left">
                <RotateCcw size={18} className="nav-icon" />
                <span>Request Refund</span>
              </div>
            </button>

            <button
              className={`nav-btn ${activeTab === 'messages' ? 'active' : ''}`}
              onClick={() => setActiveTab('messages')}
            >
              <div className="nav-btn-left">
                <Bell size={18} className="nav-icon" />
                <span>Messages</span>
              </div>
              {messages.length > 0 && <span className="badge-count">{messages.length}</span>}
            </button>
          </div>
        </div>

        {/* Sidebar Footer User Profile */}
        <div className="sidebar-footer">
          <div className="user-avatar">MP</div>
          <div className="user-info">
            <div className="user-name">MavPay Merchant</div>
            <div className="user-role">
              <span className="live-dot" />
              Live Account • INR
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="main-content">
        {/* Top Header */}
        <div className="top-bar">
          <div className="top-bar-title-group">
            <h1>{
              activeTab === 'cards' ? 'Cards Overview' :
              activeTab === 'money-transactions' ? 'Money Transfers' :
              activeTab === 'transaction-records' ? 'Transaction Records' :
              activeTab === 'refund' ? 'Process Refund' : 'System Messages'
            }</h1>
            <div className="top-bar-subtitle">Real-time payment operations backed by MongoDB</div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div className="search-box">
              <Search size={16} className="search-icon" />
              <input
                type="text"
                className="search-input"
                placeholder="Search holder or card type..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button className="btn-secondary btn-sm" onClick={loadInitialData} title="Sync MongoDB Data">
              <RefreshCw size={14} className={loading ? 'spin' : ''} /> Refresh
            </button>
          </div>
        </div>

        {/* Quick Stats Summary Banner */}
        <div className="stats-banner">
          <div className="stat-card">
            <div className="stat-info">
              <div className="stat-label">Active Cards</div>
              <div className="stat-value">{cards.length}</div>
            </div>
            <div className="stat-icon-wrapper">
              <Wallet size={20} />
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-info">
              <div className="stat-label">Total Volume</div>
              <div className="stat-value">₹{totalVolume.toLocaleString('en-IN')}</div>
            </div>
            <div className="stat-icon-wrapper">
              <TrendingUp size={20} />
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-info">
              <div className="stat-label">Total Transactions</div>
              <div className="stat-value">{transactions.length}</div>
            </div>
            <div className="stat-icon-wrapper">
              <Receipt size={20} />
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-info">
              <div className="stat-label">Notifications</div>
              <div className="stat-value">{messages.length}</div>
            </div>
            <div className="stat-icon-wrapper">
              <Bell size={20} />
            </div>
          </div>
        </div>

        {loading && (
          <div className="loading-splash">
            <MavPayLogo size={96} interactive={false} spinning />
            <div className="loading-splash-title">Connecting to MavPay Ledger</div>
            <div className="loading-splash-sub">Fetching live cards, payments, and alerts from MongoDB...</div>
          </div>
        )}

        {/* TAB 1: CARDS MANAGEMENT */}
        {!loading && activeTab === 'cards' && (
          <div key="cards" className="tab-stage">
            <div className="cards-workspace-grid">
              {/* Interactive Card Visual Preview */}
              <div className="panel-card" style={{ marginBottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '16px', width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>Real-time Card Preview</span>
                  <span style={{ color: 'var(--accent-primary)', fontSize: '0.7rem' }}>LIVE</span>
                </div>
                <div className={`visual-card-preview ${CARD_THEME_CLASS[selectedType] || ''}`}>
                  <div className="card-top">
                    <div className="card-chip" />
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div className="card-type-tag">{selectedType || 'Basic Debit Card'}</div>
                      <span className="card-brand-mark">Mavpay</span>
                    </div>
                  </div>

                  <div className="card-number-display">
                    {cardNumberInput || '4111 •••• •••• 4444'}
                  </div>

                  <div className="card-bottom">
                    <div>
                      <div className="card-label">Card Holder</div>
                      <div className="card-holder-display">{cardHolder || 'CARD HOLDER NAME'}</div>
                    </div>
                    <div>
                      <div className="card-label">Card Limit</div>
                      <div className="card-limit-display">₹{Number(limit || 0).toLocaleString('en-IN')}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Form */}
              <div className="panel-card" style={{ marginBottom: 0 }}>
                <div className="panel-header">
                  <div className="panel-title-group">
                    <h2>{editingCardId ? 'Edit Card Details' : 'Issue New Card'}</h2>
                    <div className="panel-subtitle">Create or modify payment card accounts in MongoDB</div>
                  </div>
                </div>

                <form onSubmit={handleCreateOrUpdateCard}>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>Card Type Option</label>
                      <select value={selectedType} onChange={(e) => setSelectedType(e.target.value)}>
                        <option value="Basic Debit Card">Basic Debit Card</option>
                        <option value="Premium Credit Card">Premium Credit Card</option>
                        <option value="Virtual Shopping Card">Virtual Shopping Card</option>
                        <option value="Travel Black Card">Travel Black Card</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label>Card Holder Name</label>
                      <input
                        type="text"
                        value={cardHolder}
                        onChange={(e) => setCardHolder(e.target.value)}
                        placeholder="e.g. Rahul Sharma"
                        required
                      />
                    </div>
                  </div>

                  <div className="form-grid">
                    <div className="form-group">
                      <label>Card Number (Auto-generated if empty)</label>
                      <input
                        type="text"
                        value={cardNumberInput}
                        onChange={(e) => setCardNumberInput(e.target.value)}
                        placeholder="e.g. 4111 2222 3333 4444"
                      />
                    </div>

                    <div className="form-group">
                      <label>Set Card Limit (₹)</label>
                      <input
                        type="number"
                        value={limit}
                        onChange={(e) => setLimit(e.target.value)}
                        min="1"
                        required
                      />
                    </div>
                  </div>

                  <div className="btn-group">
                    <button type="submit" className="btn-accent">
                      {editingCardId ? <Edit2 size={16} /> : <Plus size={16} />}
                      {editingCardId ? 'Update Card' : 'Create Card'}
                    </button>
                    {editingCardId && (
                      <button type="button" className="btn-secondary" onClick={handleCancelCardEdit}>
                        <X size={16} /> Cancel
                      </button>
                    )}
                  </div>
                </form>
              </div>
            </div>

            {/* Existing Cards Table */}
            <div className="panel-card">
              <div className="panel-header">
                <div className="panel-title-group">
                  <h2>Active Cards Registry</h2>
                  <div className="panel-subtitle">Live card accounts retrieved from database</div>
                </div>
              </div>

              {filteredCards.length === 0 ? (
                <div className="empty-state">
                  <CreditCard size={36} className="empty-icon" />
                  <p>No cards match your search criteria.</p>
                </div>
              ) : (
                <div className="table-wrapper">
                  <table>
                    <thead>
                      <tr>
                        <th>Card Type</th>
                        <th>Card Number</th>
                        <th>Holder Name</th>
                        <th>Limit (₹)</th>
                        <th style={{ textAlign: 'right' }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredCards.map(card => (
                        <tr key={card.id}>
                          <td style={{ fontWeight: 600 }}>{card.type}</td>
                          <td style={{ fontFamily: 'var(--font-display)', letterSpacing: '0.05em' }}>{card.number}</td>
                          <td>{card.holder}</td>
                          <td style={{ fontWeight: 700, color: 'var(--accent-primary-dark)' }}>
                            ₹{(card.limit || 0).toLocaleString('en-IN')}
                          </td>
                          <td style={{ textAlign: 'right' }}>
                            <div style={{ display: 'inline-flex', gap: '8px' }}>
                              <button className="btn-secondary btn-sm" onClick={() => handleEditCard(card)}>
                                <Edit2 size={14} /> Update
                              </button>
                              <button className="btn-danger btn-sm" onClick={() => handleDeleteCard(card.id)}>
                                <Trash2 size={14} /> Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: MONEY TRANSACTIONS */}
        {!loading && activeTab === 'money-transactions' && (
          <div key="money" className="tab-stage">
            <div className="panel-card" style={{ maxWidth: '660px' }}>
              <div className="panel-header">
                <div className="panel-title-group">
                  <h2>{editingTxnId ? 'Update Money Transfer' : 'Initiate Money Transfer'}</h2>
                  <div className="panel-subtitle">Transfer funds safely using registered card limit</div>
                </div>
              </div>

              <form onSubmit={handleSendOrUpdateMoney}>
                <div className="form-group">
                  <label>Select Card Holder Name</label>
                  <input
                    type="text"
                    list="cardholders-list"
                    value={selectedHolderForTxn}
                    onChange={(e) => {
                      setSelectedHolderForTxn(e.target.value);
                      setSelectedCardIdForTxn('');
                    }}
                    placeholder="Type or select card holder name..."
                    required
                  />
                  <datalist id="cardholders-list">
                    {Array.from(new Set(cards.map(c => c.holder))).map(holder => (
                      <option key={holder} value={holder} />
                    ))}
                  </datalist>
                </div>

                {holderCards.length > 1 && (
                  <div className="form-group">
                    <label>Select Card (Holder has multiple cards)</label>
                    <select
                      value={selectedCardIdForTxn || holderCards[0].id}
                      onChange={(e) => setSelectedCardIdForTxn(e.target.value)}
                    >
                      {holderCards.map(c => (
                        <option key={c.id} value={c.id}>
                          {c.type} ({c.number.slice(-4)}) - Limit: ₹{(c.limit || 0).toLocaleString('en-IN')}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Auto Drawn Fields */}
                <div className="form-grid">
                  <div className="form-group">
                    <label>Auto Drawn Card Type</label>
                    <input
                      type="text"
                      value={selectedCard ? selectedCard.type : (selectedHolderForTxn ? 'Custom Account' : '')}
                      readOnly
                    />
                  </div>

                  <div className="form-group">
                    <label>Auto Drawn Card Number</label>
                    <input
                      type="text"
                      value={selectedCard ? selectedCard.number : (selectedHolderForTxn ? 'N/A' : '')}
                      readOnly
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Auto Drawn Available Limit</label>
                  <input
                    type="text"
                    value={selectedCard ? `₹${(selectedCard.limit || 0).toLocaleString('en-IN')}` : 'N/A'}
                    readOnly
                    style={{ fontWeight: 'bold', color: 'var(--accent-primary-dark)' }}
                  />
                </div>

                <div className="form-group">
                  <label>Transfer Amount (₹)</label>
                  <input
                    type="number"
                    value={sendAmount}
                    onChange={(e) => setSendAmount(e.target.value)}
                    placeholder="Enter amount in ₹"
                    min="1"
                    required
                  />
                </div>

                {/* Card Limit Warning Indicator */}
                {selectedCard && Number(sendAmount) > selectedCard.limit && (
                  <div className="alert-banner warning">
                    <AlertCircle size={18} />
                    <span>
                      Warning: Transfer amount (₹{Number(sendAmount).toLocaleString('en-IN')}) exceeds Card Limit (₹{selectedCard.limit.toLocaleString('en-IN')}).
                    </span>
                  </div>
                )}

                <div className="btn-group">
                  <button type="submit" className="btn-accent">
                    <ArrowUpRight size={18} />
                    {editingTxnId ? 'Update Transaction' : 'Transfer Funds Now'}
                  </button>
                  {editingTxnId && (
                    <button type="button" className="btn-secondary" onClick={handleCancelTxnEdit}>
                      <X size={16} /> Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        )}

        {/* TAB 3: TRANSACTION RECORDS */}
        {!loading && activeTab === 'transaction-records' && (
          <div key="records" className="tab-stage">
            <div className="panel-card">
              <div className="panel-header">
                <div className="panel-title-group">
                  <h2>Transaction History</h2>
                  <div className="panel-subtitle">Real-time payment ledger from MongoDB database</div>
                </div>
              </div>

              {transactions.length === 0 ? (
                <div className="empty-state">
                  <Receipt size={36} className="empty-icon" />
                  <p>No transaction history recorded yet.</p>
                </div>
              ) : filteredTransactions.length === 0 ? (
                <div className="empty-state">
                  <Search size={36} className="empty-icon" />
                  <p>No transactions match <strong>&ldquo;{searchQuery}&rdquo;</strong>. Try a different name or card type.</p>
                </div>
              ) : (
                <div className="table-wrapper">
                  <table>
                    <thead>
                      <tr>
                        <th>Txn ID</th>
                        <th>Type</th>
                        <th>User / Holder</th>
                        <th>Card Type</th>
                        <th>Card Number</th>
                        <th>Amount (₹)</th>
                        <th>Status</th>
                        <th>Date</th>
                        <th style={{ textAlign: 'right' }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredTransactions.map(t => {
                        const isRefunded = t.status === 'REFUNDED' || t.status === 'Refunded';
                        return (
                          <tr key={t.id}>
                            <td style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.82rem' }}>{t.id}</td>
                            <td>{t.type}</td>
                            <td style={{ fontWeight: 600 }}>{t.sender}</td>
                            <td>{t.cardType}</td>
                            <td style={{ fontFamily: 'var(--font-display)' }}>{t.cardNumber}</td>
                            <td style={{ fontWeight: 700 }}>{t.amount}</td>
                            <td>
                              <span className={`status-pill ${isRefunded ? 'refunded' : 'success'}`}>
                                {isRefunded ? <RotateCcw size={12} /> : <CheckCircle2 size={12} />}
                                {t.status}
                              </span>
                            </td>
                            <td style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>{t.date}</td>
                            <td style={{ textAlign: 'right' }}>
                              <div style={{ display: 'inline-flex', gap: '8px' }}>
                                <button className="btn-secondary btn-sm" onClick={() => handleEditTxn(t)}>
                                  <Edit2 size={14} /> Edit
                                </button>
                                <button className="btn-danger btn-sm" onClick={() => handleDeleteTxn(t.id)}>
                                  <Trash2 size={14} /> Delete
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: REFUND */}
        {!loading && activeTab === 'refund' && (
          <div key="refund" className="tab-stage">
            <div className="panel-card" style={{ maxWidth: '600px' }}>
              <div className="panel-header">
                <div className="panel-title-group">
                  <h2>Request Refund</h2>
                  <div className="panel-subtitle">Revert transaction and restore card limit in MongoDB</div>
                </div>
              </div>

              {refundableTransactions.length === 0 ? (
                <div className="empty-state">
                  <CheckCircle2 size={36} className="empty-icon" />
                  <p>No eligible non-refunded transactions found.</p>
                </div>
              ) : (
                <form onSubmit={handleRefund}>
                  <div className="form-group">
                    <label>Select Transaction for Refund</label>
                    <select value={refundTxnId} onChange={(e) => setRefundTxnId(e.target.value)} required>
                      <option value="">-- Select Transaction --</option>
                      {refundableTransactions.map(t => (
                        <option key={t.id} value={t.id}>
                          {t.id} - {t.sender} ({t.amount})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Reason for Refund</label>
                    <input
                      type="text"
                      value={refundReason}
                      onChange={(e) => setRefundReason(e.target.value)}
                      placeholder="e.g. Duplicate transaction or customer request"
                      required
                    />
                  </div>

                  <button type="submit" className="btn-accent">
                    <RotateCcw size={16} /> Process Refund Request
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

        {/* TAB 5: MESSAGES / NOTIFICATIONS */}
        {!loading && activeTab === 'messages' && (
          <div key="messages" className="tab-stage">
            <div className="panel-header" style={{ marginBottom: '20px' }}>
              <div className="panel-title-group">
                <h2>Notifications Feed</h2>
                <div className="panel-subtitle">Automated system events and transaction updates</div>
              </div>
            </div>

            {messages.length === 0 ? (
              <div className="panel-card empty-state">
                <Bell size={36} className="empty-icon" />
                <p>No new notification messages available.</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {messages.map(msg => (
                  <div key={msg.id} className="message-card">
                    <div className="message-header">
                      <div className="message-title">{msg.title}</div>
                      <span className="status-pill amber">{msg.type}</span>
                    </div>
                    <p style={{ color: 'var(--text-main)', fontSize: '0.9rem' }}>{msg.body}</p>
                    <div className="message-meta">
                      <span>Recipient: <strong>{msg.recipient}</strong></span>
                      <span>•</span>
                      <span>Time: {msg.timestamp ? msg.timestamp.replace('T', ' ').slice(0, 19) : 'Just now'}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
