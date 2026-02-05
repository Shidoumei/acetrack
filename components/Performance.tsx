
import React, { useState, useMemo } from 'react';
import { Subject, PaperProgress, PaperStatus } from '../types';

interface PerformanceProps {
  subjects: Subject[];
  progress: PaperProgress[];
}

const Performance: React.FC<PerformanceProps> = ({ subjects, progress }) => {
  const [filters, setFilters] = useState({
    subject: 'All',
    paperType: 'All',
    variant: 'All',
    session: 'All'
  });

  const handleReset = () => {
    setFilters({
      subject: 'All',
      paperType: 'All',
      variant: 'All',
      session: 'All'
    });
  };

  const filteredData = useMemo(() => {
    return progress.filter(p => {
      const paperSubject = subjects.find(s => s.id === p.subjectId);
      const paperDetail = paperSubject?.papers.find(pa => pa.id === p.paperId);
      
      if (!paperDetail) return false;

      const matchSubject = filters.subject === 'All' || p.subjectId === filters.subject;
      const matchType = filters.paperType === 'All' || paperDetail.component === filters.paperType;
      const matchVariant = filters.variant === 'All' || paperDetail.variant.toString() === filters.variant;
      const matchSession = filters.session === 'All' || paperDetail.series === filters.session;

      return matchSubject && matchType && matchVariant && matchSession && p.status === PaperStatus.COMPLETED;
    });
  }, [progress, subjects, filters]);

  const avgScore = useMemo(() => {
    if (filteredData.length === 0) return 0;
    const total = filteredData.reduce((acc, curr) => acc + (curr.score || 0), 0);
    return Math.round(total / filteredData.length);
  }, [filteredData]);

  return (
    <div className="space-y-8">
      <div className="text-center mb-10">
        <h3 className="text-2xl font-bold text-slate-400 opacity-60">Visualize your progress, spot trends, and reach your goals!</h3>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-wrap items-end gap-6">
        <FilterSelect 
          label="SUBJECT" 
          value={filters.subject} 
          options={['All', ...subjects.map(s => ({ value: s.id, label: s.name }))]}
          onChange={(val) => setFilters(f => ({ ...f, subject: val }))}
          placeholder="Select Subject"
        />
        <FilterSelect 
          label="PAPER TYPE" 
          value={filters.paperType} 
          options={['All', 'P1', 'P2', 'P3', 'P4']}
          onChange={(val) => setFilters(f => ({ ...f, paperType: val }))}
          placeholder="All Papers"
        />
        <FilterSelect 
          label="VARIANT" 
          value={filters.variant} 
          options={['All', '1', '2', '3']}
          onChange={(val) => setFilters(f => ({ ...f, variant: val }))}
          placeholder="All"
        />
        <FilterSelect 
          label="SESSION" 
          value={filters.session} 
          options={['All', 'May/June', 'Oct/Nov', 'Feb/March']}
          onChange={(val) => setFilters(f => ({ ...f, session: val }))}
          placeholder="No sessions"
        />
        <button 
          onClick={handleReset}
          className="bg-blue-50 text-blue-600 font-black px-8 py-3.5 rounded-2xl hover:bg-blue-100 transition-colors uppercase text-sm tracking-wider"
        >
          Reset
        </button>
      </div>

      {/* Stats Display */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col items-center justify-center text-center">
          <p className="text-slate-400 font-bold uppercase tracking-widest text-xs mb-4">Average Score</p>
          <div className="relative inline-flex items-center justify-center">
            <svg className="w-32 h-32 transform -rotate-90">
              <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="10" fill="transparent" className="text-slate-50" />
              <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="10" fill="transparent" strokeDasharray={364.4} strokeDashoffset={364.4 - (364.4 * avgScore / 100)} className="text-blue-500" strokeLinecap="round" />
            </svg>
            <span className="absolute text-3xl font-black text-slate-800">{avgScore}%</span>
          </div>
          <p className="mt-6 text-sm text-slate-500 font-medium">Based on {filteredData.length} papers</p>
        </div>

        <div className="lg:col-span-2 bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h4 className="font-bold text-slate-800">Score Distribution</h4>
            <div className="flex gap-4 text-xs font-bold uppercase tracking-widest text-slate-400">
              <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-500"></div> Score</span>
            </div>
          </div>
          <div className="h-48 flex items-end gap-3 px-2">
            {filteredData.length === 0 ? (
              <div className="w-full h-full flex items-center justify-center text-slate-300 font-medium italic">
                No data matching filters
              </div>
            ) : (
              filteredData.slice(-10).map((p, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center group relative">
                  <div 
                    className="w-full bg-blue-500 rounded-t-lg transition-all duration-500 group-hover:bg-blue-600"
                    style={{ height: `${p.score}%` }}
                  >
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      Score: {p.score}%
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 mt-3 rotate-45 origin-left">{p.paperId.split('-').slice(-2).join(' ')}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const FilterSelect = ({ label, value, options, onChange, placeholder }: any) => (
  <div className="flex-1 min-w-[150px]">
    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">{label}</label>
    <div className="relative">
      <select 
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-[#EFF6FF] border-none text-blue-900 font-bold rounded-2xl px-5 py-3.5 appearance-none focus:ring-2 focus:ring-blue-500/20 cursor-pointer outline-none text-sm"
      >
        <option value="All" disabled>{placeholder}</option>
        {options.map((opt: any) => {
          const val = typeof opt === 'string' ? opt : opt.value;
          const lab = typeof opt === 'string' ? opt : opt.label;
          return <option key={val} value={val}>{lab}</option>;
        })}
      </select>
      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-blue-400">
        <i className="fas fa-chevron-down text-xs"></i>
      </div>
    </div>
  </div>
);

export default Performance;
