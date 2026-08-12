import React, { useState } from 'react';
import { Camera, ClipboardList, ScanFace, Activity, ShieldPlus, UserCircle } from 'lucide-react';
import Header from './components/Header';
import Disclaimer from './components/Disclaimer';
import PrescriptionScanner from './components/PrescriptionScanner';
import SymptomChecker from './components/SymptomChecker';
import SkinAnalyzer from './components/SkinAnalyzer';

function App() {
  const [activeTab, setActiveTab] = useState('prescription');
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

  React.useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const tabs = [
    { id: 'prescription', label: 'Prescription Scanner', icon: <Camera size={20} />, activeColor: 'bg-blue-600' },
    { id: 'symptoms', label: 'Symptom Assessment', icon: <ClipboardList size={20} />, activeColor: 'bg-indigo-600' },
    { id: 'skin', label: 'Skin Analysis', icon: <ScanFace size={20} />, activeColor: 'bg-cyan-600' },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'prescription': return <PrescriptionScanner />;
      case 'symptoms': return <SymptomChecker />;
      case 'skin': return <SkinAnalyzer />;
      default: return <PrescriptionScanner />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-blue-100 selection:text-blue-900 transition-colors duration-500">
      <Header theme={theme} toggleTheme={toggleTheme} />

      <main className="flex-grow w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col lg:flex-row gap-10">

          <aside className="lg:w-80 shrink-0 space-y-8">
            <div className="glass-morphism p-6 rounded-[2.5rem] border border-blue-100/50 dark:border-blue-900/20">
              <div className="report-section-title px-2">Medical Services</div>
              <nav className="space-y-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-4 px-5 py-4 rounded-2xl font-bold transition-all duration-300 ${activeTab === tab.id
                      ? 'bg-white dark:bg-slate-800 shadow-xl text-blue-600 dark:text-blue-400 scale-[1.02] border border-blue-50 dark:border-blue-900/40'
                      : 'text-slate-400 dark:text-slate-600 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100/50 dark:hover:bg-slate-900/50'
                      }`}
                  >
                    <span className={`p-2 rounded-xl transition-colors ${activeTab === tab.id ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' : 'text-slate-300 dark:text-slate-700'}`}>
                      {tab.icon}
                    </span>
                    <span className="text-sm tracking-tight">{tab.label}</span>
                  </button>
                ))}
              </nav>
            </div>

            <div className="hidden lg:block bg-gradient-to-br from-blue-600 to-indigo-700 p-8 rounded-[2.5rem] text-white shadow-2xl shadow-blue-200/50 dark:shadow-blue-900/20 relative overflow-hidden group">
              <div className="absolute -right-4 -top-4 opacity-10 group-hover:scale-110 transition-transform duration-700">
                <ShieldPlus size={120} />
              </div>
              <h3 className="text-2xl font-black mb-2 relative z-10">MediSense Pro</h3>
              <p className="text-blue-100 text-sm mb-8 relative z-10 opacity-90 leading-relaxed font-medium">
                Unlock advanced clinical insights with our professional diagnostic suite.
              </p>
              <button className="w-full py-4 bg-white/10 backdrop-blur-md hover:bg-white/20 transition-all rounded-2xl font-bold text-sm relative z-10 border border-white/20">
                View Health Record
              </button>
            </div>
          </aside>

          <div className="flex-grow min-w-0">
            <div className="animate-slide-up">
              {renderTabContent()}
            </div>
          </div>
        </div>

        <Disclaimer />
      </main>

      {/* Mobile Sticky Navigation */}
      <div className="lg:hidden fixed bottom-6 left-6 right-6 z-50">
        <div className="glass-morphism bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 px-6 py-4 rounded-[2rem] flex justify-between items-center shadow-2xl backdrop-blur-xl">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center space-y-1 transition-all ${activeTab === tab.id ? 'text-blue-600 dark:text-blue-400 scale-110' : 'text-slate-400 dark:text-slate-600'
                }`}
            >
              {tab.icon}
              <span className="text-[10px] font-black uppercase tracking-tighter">{tab.id === 'prescription' ? 'Scan' : tab.id === 'symptoms' ? 'Check' : 'Skin'}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
