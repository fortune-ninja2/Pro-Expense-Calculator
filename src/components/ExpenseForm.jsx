import React, { useState } from 'react';

const CATEGORIES = ['Food', 'Transport', 'Travel', 'Stay', 'Hardware', 'Software', 'Other'];

export default function ExpenseForm({ onAddExpense }) {
  const [formData, setFormData] = useState({
    amount: '',
    description: '',
    category: 'Food',
    date: new Date().toISOString().split('T')[0],
    isBusiness: false,
    taxRate: 18 // Default GST in India
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.amount || !formData.description) return;

    const baseAmount = parseFloat(formData.amount);
    let finalAmount = baseAmount;
    let taxAmount = 0;

    if (formData.isBusiness) {
      taxAmount = (baseAmount * formData.taxRate) / 100;
      finalAmount = baseAmount + taxAmount;
    }

    onAddExpense({
      id: crypto.randomUUID(),
      ...formData,
      baseAmount,
      taxAmount,
      amount: finalAmount
    });

    setFormData({ ...formData, amount: '', description: '', isBusiness: false });
  };

  return (
    <div className="glass-card animate-fade-in">
      <h3 className="mb-4">Add New Expense</h3>
      <form onSubmit={handleSubmit} className="flex-col gap-4">
        <div className="flex gap-4">
          <div className="flex-col gap-2 flex-1">
            <label className="text-sm text-muted">Amount (₹)</label>
            <input 
              type="number" 
              className="input-field"
              value={formData.amount}
              onChange={(e) => setFormData({...formData, amount: e.target.value})}
              placeholder="e.g. 500"
              min="0"
              step="0.01"
              required
            />
          </div>
          <div className="flex-col gap-2 flex-1">
            <label className="text-sm text-muted">Category</label>
            <select 
              className="input-field"
              value={formData.category}
              onChange={(e) => setFormData({...formData, category: e.target.value})}
            >
              {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </div>
        </div>

        <div className="flex-col gap-2">
          <label className="text-sm text-muted">Description</label>
          <input 
            type="text" 
            className="input-field"
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
            placeholder="What was this for?"
            required
          />
        </div>

        <div className="flex justify-between items-center mt-2 p-2" style={{ background: 'rgba(0,0,0,0.2)', borderRadius: '8px' }}>
          <div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input 
                type="checkbox" 
                checked={formData.isBusiness}
                onChange={(e) => setFormData({...formData, isBusiness: e.target.checked})}
              />
              <span className="text-sm">Business Expense (Add Tax)</span>
            </label>
          </div>
          {formData.isBusiness && (
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted">Tax Rate %</span>
              <input 
                type="number" 
                className="input-field" 
                style={{ width: '80px', padding: '0.25rem 0.5rem' }}
                value={formData.taxRate}
                onChange={(e) => setFormData({...formData, taxRate: parseFloat(e.target.value)})}
              />
            </div>
          )}
        </div>

        <button type="submit" className="btn btn-primary mt-2">
          + Tracker Expense
        </button>
      </form>
    </div>
  );
}
