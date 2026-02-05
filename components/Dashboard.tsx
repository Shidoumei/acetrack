
import React from 'react';
import { Subject, PaperProgress } from '../types';

interface DashboardProps {
  subjects: Subject[];
  progress: PaperProgress[];
  onSelectSubject: (id: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ subjects, progress, onSelectSubject }) => {
  const completed = progress.filter(p => p.status === 'Completed').length;
  const inProgress = progress.filter(p => p.status === 'In Progress').length;
  
  return (
    <div className="space-y-8">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Completed" value={completed} icon="fa-check-circle" color="text-green-600" />
        <StatCard title="In Progress" value={inProgress} icon="fa-spinner" color="text-amber-500" />
        <StatCard title="Avg Score" value="78%" icon="fa-bullseye" color="text-indigo-600" />
        <StatCard title="Active Days" value="14" icon="fa-calendar" color="text-slate-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Subject Progress */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold">Your Subjects</h3>
            <button className="text-indigo-600 text-sm font-medium hover:underline">Manage All</button>
          </div>
          
          <div className="space-y-4">
            {subjects.map(subject => {
              const subjectProgress = progress.filter(p => p.subjectId === subject.id && p.status === 'Completed').length;
              const totalPapers = subject.papers.length;
              const percentage = Math.round((subjectProgress / totalPapers) * 100) || 0;
              
              return (
                <div 
                  key={subject.id} 
                  className="p-4 rounded-xl border border-slate-100 hover:border-indigo-200 transition-all cursor-pointer group"
                  onClick={() => onSelectSubject(subject.id)}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-bold group-hover:text-indigo-600 transition-colors">{subject.name}</h4>
                      <p className="text-xs text-slate-500">{subject.examBoard} • {subject.level}</p>
                    </div>
                    <span className="text-sm font-bold text-slate-700">{percentage}%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-indigo-500 h-full transition-all duration-500" 
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* AI Insight Sidebar */}
        <div className="bg-indigo-900 rounded-2xl shadow-xl p-6 text-white relative overflow-hidden">
          <div className="absolute -top-12 -right-12 w-40 h-40 bg-indigo-500/20 rounded-full blur-3xl"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <i className="fas fa-robot text-indigo-300"></i>
              <h3 className="font-bold">AI Study Guide</h3>
            </div>
            <p className="text-indigo-100 text-sm leading-relaxed mb-6">
              "You've been crushing Computer Science P1! Your scores are 15% higher than P2. Focus your next 2 study sessions on Practical Algorithm design."
            </p>
            <button className="w-full bg-white text-indigo-900 py-3 rounded-xl font-bold hover:bg-indigo-50 transition-colors">
              View Detailed Plan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon, color }: { title: string, value: string | number, icon: string, color: string }) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
    <div className="flex items-center gap-4">
      <div className={`w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-xl ${color}`}>
        <i className={`fas ${icon}`}></i>
      </div>
      <div>
        <p className="text-sm text-slate-500 font-medium">{title}</p>
        <p className="text-2xl font-bold">{value}</p>
      </div>
    </div>
  </div>
);

export default Dashboard;
