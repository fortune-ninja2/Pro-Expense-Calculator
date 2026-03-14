import React, { useState } from 'react';

export default function TutorialOverlay({ onComplete }) {
  const [step, setStep] = useState(0);

  const steps = [
    {
      title: 'Welcome to Pro Expense!',
      desc: 'A professional and aesthetic way to track your expenses and plan your projects securely offline.'
    },
    {
      title: 'Monthly Tracking & Business Taxes',
      desc: 'Log your generic expenses. Use the business toggle to automatically calculate and track GST or other taxes.'
    },
    {
      title: 'Shopping & Project Planner',
      desc: 'Planning a DIY PC Build? Create a dedicated list, set a budget, and paste links to the best deals you find online.'
    },
    {
      title: '100% Private, Local, Excel-ready',
      desc: 'All data stays directly on your computer (localStorage). Use the Export CSV feature anytime to back it up and view in Excel.'
    }
  ];

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(11, 15, 25, 0.8)',
      backdropFilter: 'blur(8px)', zIndex: 9999,
      display: 'flex', alignItems: 'center', justifyContent: 'center'
    }}>
      <div className="glass-panel animate-fade-in" style={{ maxWidth: '500px', width: '90%', textAlign: 'center' }}>
        <h2 className="gradient-text mb-4" style={{ fontSize: '1.5rem' }}>{steps[step].title}</h2>
        <p className="text-muted mb-4" style={{ lineHeight: '1.6' }}>{steps[step].desc}</p>
        
        <div className="flex justify-between items-center mt-4 pt-4" style={{ borderTop: '1px solid var(--surface-border)' }}>
          <div className="flex gap-2">
            {steps.map((_, idx) => (
              <div key={idx} style={{
                width: '8px', height: '8px', borderRadius: '50%',
                background: step === idx ? 'var(--primary)' : 'var(--surface-border)',
                transition: 'var(--transition)'
              }} />
            ))}
          </div>
          <button onClick={handleNext} className="btn btn-primary">
            {step === steps.length - 1 ? "Let's Start" : "Next \u2192"}
          </button>
        </div>
      </div>
    </div>
  );
}
