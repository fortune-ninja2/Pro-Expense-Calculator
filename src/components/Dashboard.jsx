import React, { useMemo } from 'react';
import ExpenseForm from './ExpenseForm';
import PieChart from './PieChart';
import { formatCurrency } from '../utils/dataManager';

export default function Dashboard({ expenses, projects = [], setExpenses }) {
  
  const handleAddExpense = (expense) => {
    setExpenses(prev => [expense, ...prev]);
  };

  const handleDelete = (id) => {
    setExpenses(prev => prev.filter(exp => exp.id !== id));
  };

  // Calculate stats
  const stats = useMemo(() => {
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    
    let total = 0;
    let monthly = 0;
    let taxTotal = 0;
    const byCategory = {};

    // 1. Log generic expenses
    expenses.forEach(exp => {
      total += exp.amount;
      taxTotal += (exp.taxAmount || 0);
      
      const expDate = new Date(exp.date);
      if (expDate.getMonth() === currentMonth && expDate.getFullYear() === currentYear) {
        monthly += exp.amount;
      }

      byCategory[exp.category] = (byCategory[exp.category] || 0) + exp.amount;
    });

    // 2. Also log Shopping Projects into the Pie Chart and Totals
    // Assuming shopping projects don't have a rigid date, we'll map them 
    // into the global totals as their own dynamic custom category.
    projects.forEach(proj => {
      let projTotal = 0;
      proj.items.forEach(item => {
        projTotal += item.price;
        taxTotal += (item.taxAmount || 0);
      });
      total += projTotal;
      // Adds a bucket inside the Pie Chart specifically for this unique Project
      if (projTotal > 0) {
        byCategory[`Project: ${proj.name}`] = (byCategory[`Project: ${proj.name}`] || 0) + projTotal;
      }
    });

    return { total, monthly, taxTotal, byCategory };
  }, [expenses, projects]);

  return (
    <div className="flex-col gap-4">
      
      {/* Overview Cards */}
      <div className="grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
        <div className="glass-card" style={{ borderTop: '4px solid var(--primary)' }}>
          <h4 className="text-muted text-sm">Monthly Expenses</h4>
          <h2 className="mt-2">{formatCurrency(stats.monthly)}</h2>
        </div>
        <div className="glass-card" style={{ borderTop: '4px solid var(--accent)' }}>
          <h4 className="text-muted text-sm">Total Tracked</h4>
          <h2 className="mt-2">{formatCurrency(stats.total)}</h2>
        </div>
        <div className="glass-card" style={{ borderTop: '4px solid var(--warning)' }}>
          <h4 className="text-muted text-sm">Taxes Paid (Business)</h4>
          <h2 className="mt-2">{formatCurrency(stats.taxTotal)}</h2>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '2rem', marginTop: '1rem' }}>
        
        {/* Left Col: Form and Chart */}
        <div className="flex-col gap-4">
          <ExpenseForm onAddExpense={handleAddExpense} />
          <div className="glass-card">
            <h4 className="mb-2 text-center text-sm text-muted">Expenses By Category</h4>
            <PieChart data={stats.byCategory} />
          </div>
        </div>

        {/* Right Col: History */}
        <div className="glass-card flex-col">
          <h3 className="mb-4">Recent History</h3>
          
          {expenses.length === 0 ? (
            <div className="text-center text-muted mt-4 p-4 border-dashed rounded" style={{ border: '2px dashed var(--surface-border)' }}>
              No expenses added yet. Add one to see it here.
            </div>
          ) : (
            <div className="flex-col gap-2" style={{ maxHeight: '400px', overflowY: 'auto', paddingRight: '0.5rem' }}>
              {expenses.map(exp => (
                <div key={exp.id} className="glass-panel p-3 flex justify-between items-center" style={{ padding: '1rem', borderRadius: '8px' }}>
                  <div className="flex items-center gap-4">
                    <div className="cat-icon flex items-center justify-center p-2 rounded" style={{ background: 'rgba(255,255,255,0.1)', color: 'var(--primary)', width: '40px', height: '40px' }}>
                      {exp.category[0]}
                    </div>
                    <div>
                      <h4 style={{ margin: 0 }}>{exp.description}</h4>
                      <p className="text-sm text-muted mt-1">{exp.category} &bull; {exp.date} {exp.isBusiness && <span style={{color: 'var(--warning)'}}>• Business</span>}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <h3 style={{ margin: 0, color: 'var(--text-main)' }}>{formatCurrency(exp.amount)}</h3>
                    <button 
                      onClick={() => handleDelete(exp.id)}
                      className="btn-danger" 
                      style={{ padding: '0.25rem 0.5rem', border: 'none', background: 'transparent', cursor: 'pointer' }}
                      title="Delete"
                    >
                      &times;
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      
    </div>
  );
}
