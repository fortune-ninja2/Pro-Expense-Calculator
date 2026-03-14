import React, { useState, useEffect } from 'react';
import './index.css';
import { useLocalStorage } from './hooks/useLocalStorage';
import { exportToExcel } from './utils/dataManager';
import Dashboard from './components/Dashboard';
import ShoppingPlanner from './components/ShoppingPlanner';
import TutorialOverlay from './components/TutorialOverlay';

function App() {
  const [expenses, setExpenses] = useLocalStorage('pro-expenses', []);
  const [projects, setProjects] = useLocalStorage('pro-projects', []);
  const [hasSeenTutorial, setHasSeenTutorial] = useLocalStorage('pro-tutorial-seen', false);

  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard' or 'planner'

  // Audio configuration
  const playClickSound = () => {
    try {
      // Create a fresh Audio object each time to allow rapid concurrent clicks
      const audio = new Audio('/mixkit-on-or-off-light-switch-tap-2585.wav');
      // For Vite, files in the root /public folder are mapped to /
      audio.volume = 0.5;
      audio.play().catch(e => console.log('Audio blocked by browser policy until interaction', e));
    } catch (e) {
      console.log('Audio disabled or missing:', e);
    }
  };

  // Global BeforeUnload warning
  useEffect(() => {
    const handleBeforeUnload = (e) => {
      // Standard way to prompt a generic browser message warning about data loss
      e.preventDefault();
      e.returnValue = "Please make sure you have exported your data before closing the site!";
      return "Please make sure you have exported your data before closing the site!";
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, []);

  // Global button listener for sound
  useEffect(() => {
    const handleGlobalClick = (e) => {
      if (e.target.closest('button') || e.target.closest('.btn')) {
        playClickSound();
      }
    };
    document.body.addEventListener('click', handleGlobalClick);
    return () => document.body.removeEventListener('click', handleGlobalClick);
  }, []);

  const handleExport = () => {
    exportToExcel(expenses, projects);
  };

  return (
    <div className="app-container animate-fade-in">
      {!hasSeenTutorial && (
        <TutorialOverlay onComplete={() => setHasSeenTutorial(true)} />
      )}

      <header className="glass-panel mb-4 flex justify-between items-center" style={{ padding: '1rem 2rem' }}>
        <div>
          <h1 className="gradient-text" style={{ fontSize: '1.8rem', margin: 0 }}>Pro Expense</h1>
          <p className="text-muted text-sm mt-1" style={{ margin: 0 }}>Rich tracking & planning</p>
        </div>
        <div className="flex gap-4">
          <button 
             onClick={handleExport} 
             className="btn btn-secondary"
             title="Download as Microsoft Excel file"
          >
             &#x2193; Export to Excel
          </button>
        </div>
      </header>

      {/* Tabs navigation */}
      <div className="flex gap-4 mb-4" style={{ borderBottom: '1px solid var(--surface-border)', paddingBottom: '1rem' }}>
         <button 
           className={`btn ${activeTab === 'dashboard' ? 'btn-primary' : 'btn-secondary'}`}
           onClick={() => setActiveTab('dashboard')}
         >
           Monthly Dashboard
         </button>
         <button 
           className={`btn ${activeTab === 'planner' ? 'btn-primary' : 'btn-secondary'}`}
           onClick={() => setActiveTab('planner')}
         >
           Shopping/Projects Planner
         </button>
      </div>

      <main className="main-content">
         {activeTab === 'dashboard' ? (
           <Dashboard expenses={expenses} setExpenses={setExpenses} projects={projects} />
         ) : (
           <ShoppingPlanner projects={projects} setProjects={setProjects} />
         )}
      </main>
    </div>
  );
}

export default App;
