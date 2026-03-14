import React, { useState } from 'react';
import { formatCurrency } from '../utils/dataManager';

export default function ShoppingPlanner({ projects, setProjects }) {
  const [newProject, setNewProject] = useState({ name: '', budget: '' });
  const [activeProject, setActiveProject] = useState(projects[0]?.id || null);
  const [newItem, setNewItem] = useState({ name: '', price: '', url: '', isBusiness: false, taxRate: 18 });

  const currentProj = projects.find(p => p.id === activeProject);
  
  const handleAddProject = (e) => {
    e.preventDefault();
    if (!newProject.name || !newProject.budget) return;
    
    const id = crypto.randomUUID();
    setProjects([...projects, {
      id,
      name: newProject.name,
      budget: parseFloat(newProject.budget),
      items: []
    }]);
    setActiveProject(id);
    setNewProject({ name: '', budget: '' });
  };

  const handleDeleteProject = (id) => {
    setProjects(projects.filter(p => p.id !== id));
    if (activeProject === id) {
      setActiveProject(null);
    }
  };

  const handleAddItem = (e) => {
    e.preventDefault();
    if (!newItem.name || !newItem.price) return;

    const baseAmount = parseFloat(newItem.price);
    let finalAmount = baseAmount;
    let taxAmount = 0;

    if (newItem.isBusiness) {
      taxAmount = (baseAmount * newItem.taxRate) / 100;
      finalAmount = baseAmount + taxAmount;
    }

    setProjects(projects.map(p => {
      if (p.id === activeProject) {
        return {
          ...p,
          items: [...p.items, { 
            id: crypto.randomUUID(), 
            ...newItem, 
            baseAmount,
            taxAmount,
            price: finalAmount 
          }]
        };
      }
      return p;
    }));
    setNewItem({ name: '', price: '', url: '', isBusiness: false, taxRate: 18 });
  };

  const handleDeleteItem = (projId, itemId) => {
    setProjects(projects.map(p => {
      if (p.id === projId) {
        return { ...p, items: p.items.filter(i => i.id !== itemId) };
      }
      return p;
    }));
  };

  return (
    <div className="flex-col gap-4 animate-fade-in">
      
      {/* Project selector */}
      <div className="flex gap-4 items-center">
        <div className="flex bg-[rgba(0,0,0,0.2)] rounded p-1 gap-2 border-[1px] border-[var(--surface-border)]" style={{ background: 'rgba(0,0,0,0.2)', padding: '0.5rem', borderRadius: '8px', border: '1px solid var(--surface-border)', overflowX: 'auto', flex: 1 }}>
          {projects.length === 0 ? (
            <span className="text-muted text-sm p-2">Create a new deal list or build...</span>
          ) : (
             projects.map(p => (
               <button 
                 key={p.id}
                 onClick={() => setActiveProject(p.id)}
                 className={`btn ${activeProject === p.id ? 'btn-primary' : 'btn-secondary'}`}
                 style={{ padding: '0.5rem 1rem' }}
               >
                 {p.name}
               </button>
             ))
          )}
        </div>
        
        {/* Create new project inline */}
        <form onSubmit={handleAddProject} className="flex gap-2 min-w-[300px]" style={{ minWidth: '350px' }}>
          <input 
             type="text" 
             placeholder="List Name (e.g. PC Build)" 
             className="input-field" 
             value={newProject.name}
             onChange={e => setNewProject({...newProject, name: e.target.value})}
             required
          />
          <input 
             type="number" 
             placeholder="Budget ₹" 
             className="input-field" 
             style={{ width: '100px' }}
             value={newProject.budget}
             onChange={e => setNewProject({...newProject, budget: e.target.value})}
             required
          />
          <button type="submit" className="btn btn-secondary">+</button>
        </form>
      </div>

      {currentProj && (
        <div className="glass-card mt-4" style={{ minHeight: '400px' }}>
          <div className="flex justify-between items-center mb-4 pb-4 border-b border-[var(--surface-border)]" style={{ borderBottom: '1px solid var(--surface-border)', paddingBottom: '1rem', marginBottom: '1rem' }}>
            <div>
              <h2 className="gradient-text">{currentProj.name}</h2>
              <div className="flex gap-4 mt-2">
                <span className="text-muted">Budget: <strong style={{color: 'var(--text-main)'}}>{formatCurrency(currentProj.budget)}</strong></span>
                <span className="text-muted">Currently Spent/Planned: 
                  <strong style={{color: 'var(--accent)', marginLeft: '0.25rem'}}>
                    {formatCurrency(currentProj.items.reduce((acc, i) => acc + i.price, 0))}
                  </strong>
                </span>
                {currentProj.items.reduce((acc, i) => acc + i.price, 0) > currentProj.budget && (
                  <span className="text-danger" style={{ color: 'var(--danger)' }}>Over Budget!</span>
                )}
              </div>
            </div>
            <button onClick={() => handleDeleteProject(currentProj.id)} className="btn btn-danger">Delete List</button>
          </div>

          <form onSubmit={handleAddItem} className="flex-col gap-4 mb-4 glass-card">
             <div className="flex gap-4">
               <input 
                  type="text" 
                  placeholder="Product Name (e.g. RTX 4070)" 
                  className="input-field flex-1" 
                  value={newItem.name}
                  onChange={e => setNewItem({...newItem, name: e.target.value})}
                  required
               />
               <input 
                  type="number" 
                  placeholder="Price ₹" 
                  className="input-field" 
                  style={{ width: '150px' }}
                  value={newItem.price}
                  onChange={e => setNewItem({...newItem, price: e.target.value})}
                  required
               />
               <input 
                  type="url" 
                  placeholder="Deal URL / Trusted link" 
                  className="input-field flex-1" 
                  value={newItem.url}
                  onChange={e => setNewItem({...newItem, url: e.target.value})}
               />
             </div>
             
             <div className="flex justify-between items-center bg-[rgba(0,0,0,0.2)] p-2 rounded">
               <label className="flex items-center gap-2 cursor-pointer">
                 <input 
                   type="checkbox" 
                   checked={newItem.isBusiness}
                   onChange={e => setNewItem({...newItem, isBusiness: e.target.checked})}
                 />
                 <span className="text-sm">Includes Tax (e.g., Business Purchase)</span>
               </label>
               {newItem.isBusiness && (
                 <div className="flex items-center gap-2">
                   <span className="text-sm text-muted">Tax Rate %</span>
                   <input 
                     type="number" 
                     className="input-field" 
                     style={{ width: '80px', padding: '0.25rem 0.5rem' }}
                     value={newItem.taxRate}
                     onChange={e => setNewItem({...newItem, taxRate: parseFloat(e.target.value)})}
                   />
                 </div>
               )}
             </div>
             <button type="submit" className="btn btn-primary">Add item</button>
          </form>

          <div className="flex-col gap-2">
             {currentProj.items.length === 0 ? (
               <p className="text-muted text-center p-4">No deals or components added to this list yet.</p>
             ) : (
               currentProj.items.map(item => (
                 <div key={item.id} className="glass-panel p-3 flex justify-between items-center" style={{ padding: '0.75rem 1rem', borderRadius: '4px', borderLeft: '4px solid var(--primary)' }}>
                   <div className="flex-col gap-1">
                      <strong>{item.name} {item.isBusiness && <span style={{color: 'var(--warning)', fontSize: '0.8rem'}}>• With Tax</span>}</strong>
                      {item.url && (
                        <a href={item.url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--secondary)', textDecoration: 'none', fontSize: '0.875rem' }}>
                          View Deal &nearr;
                        </a>
                      )}
                   </div>
                   <div className="flex items-center gap-4">
                     <strong>{formatCurrency(item.price)}</strong>
                     <button onClick={() => handleDeleteItem(currentProj.id, item.id)} className="btn btn-danger" style={{ padding: '0.25rem 0.5rem' }}>Remove</button>
                   </div>
                 </div>
               ))
             )}
          </div>
        </div>
      )}

    </div>
  );
}
