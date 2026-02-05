
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: 'performance' | 'subjects' | 'topical' | 'manage' | 'history';
  setActiveTab: (tab: 'performance' | 'subjects' | 'topical' | 'manage' | 'history') => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#F8FAFC]">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white border-r border-slate-200 flex-shrink-0">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-10">
            <div className="bg-blue-600 w-10 h-10 rounded-xl flex items-center justify-center text-white text-xl shadow-lg shadow-blue-100">
              <i className="fas fa-graduation-cap"></i>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-800">AceTrack</h1>
          </div>
          
          <nav className="space-y-2">
            <NavItem 
              icon="fa-table-cells-large" 
              label="Performance" 
              active={activeTab === 'performance'} 
              onClick={() => setActiveTab('performance')} 
            />
            <NavItem 
              icon="fa-file-lines" 
              label="Log Past Paper" 
              active={activeTab === 'subjects'} 
              onClick={() => setActiveTab('subjects')} 
            />
            <NavItem 
              icon="fa-layer-group" 
              label="Log Topical" 
              active={activeTab === 'topical'} 
              onClick={() => setActiveTab('topical')} 
            />
            <NavItem 
              icon="fa-clock-rotate-left" 
              label="History" 
              active={activeTab === 'history'} 
              onClick={() => setActiveTab('history')} 
            />
            <NavItem 
              icon="fa-window-maximize" 
              label="Manage Subjects" 
              active={activeTab === 'manage'} 
              onClick={() => setActiveTab('manage')} 
            />
          </nav>
        </div>
        
        <div className="mt-auto p-6 border-t border-slate-50">
          <div className="bg-blue-50 rounded-2xl p-4 border border-blue-100">
            <p className="text-[10px] font-bold text-blue-500 uppercase tracking-widest mb-1">Study Tip</p>
            <p className="text-xs text-blue-800 leading-snug">Reviewing your history helps identify recurring weaknesses!</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white border-b border-slate-100 px-8 py-5 sticky top-0 z-10 flex justify-between items-center">
          <h2 className="text-lg font-bold text-slate-800">
            {activeTab === 'performance' ? 'Performance Insights' : 
             activeTab === 'subjects' ? 'Log Past Paper' : 
             activeTab === 'topical' ? 'Log Topical Revision' :
             activeTab === 'history' ? 'Past Paper History' :
             'Manage Subjects'}
          </h2>
          <div className="flex items-center gap-4">
            <div className="hidden sm:block text-right mr-2">
              <p className="text-xs font-bold text-slate-800">A. Student</p>
              <p className="text-[10px] text-slate-400">Premium Plan</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600 font-bold text-sm">
              AS
            </div>
          </div>
        </header>
        
        <div className="p-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

const NavItem = ({ icon, label, active, onClick }: { icon: string, label: string, active: boolean, onClick: () => void }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-300 group ${
      active 
        ? 'bg-blue-600 text-white font-bold shadow-xl shadow-blue-200' 
        : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
    }`}
  >
    <i className={`fas ${icon} text-lg ${active ? 'text-white' : 'text-slate-300 group-hover:text-blue-400'}`}></i>
    <span className="text-sm">{label}</span>
  </button>
);

export default Layout;
