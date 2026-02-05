
import React, { useState, useMemo } from 'react';
import { Subject, PaperProgress } from '../types';

interface HistoryProps {
  subjects: Subject[];
  progress: PaperProgress[];
  onDelete: (paperId: string) => void;
}

const History: React.FC<HistoryProps> = ({ subjects, progress, onDelete }) => {
  const [filters, setFilters] = useState({
    subject: 'All',
    paperType: 'All',
    variant: 'All',
    session: 'All',
    fromDate: '',
    toDate: ''
  });

  const handleReset = () => {
    setFilters({
      subject: 'All',
      paperType: 'All',
      variant: 'All',
      session: 'All',
      fromDate: '',
      toDate: ''
    });
  };

  const filteredHistory = useMemo(() => {
    return progress.filter(p => {
      const paperSubject = subjects.find(s => s.id === p.subjectId);
      // In this version, paperId might be composite string from LogPaperForm
      // e.g. "cs-9618-2023-May/June-1-P2"
      const parts = p.paperId.split('-');
      const pYear = parts[1];
      const pSession = parts[2];
      const pVariant = parts[3];
      const pType = parts[4];

      const matchSubject = filters.subject === 'All' || p.subjectId === filters.subject;
      const matchType = filters.paperType === 'All' || pType === filters.paperType;
      const matchVariant = filters.variant === 'All' || pVariant === filters.variant;
      const matchSession = filters.session === 'All' || pSession === filters.session;
      
      let matchDate = true;
      if (p.dateCompleted) {
        if (filters.fromDate && p.dateCompleted < filters.fromDate) matchDate = false;
        if (filters.toDate && p.dateCompleted > filters.toDate) matchDate = false;
      }

      return matchSubject && matchType && matchVariant && matchSession && matchDate;
    }).sort((a, b) => new Date(b.dateCompleted || 0).getTime() - new Date(a.dateCompleted || 0).getTime());
  }, [progress, subjects, filters]);

  return (
    <div className="space-y-6">
      {/* Quick Tips */}
      <div className="bg-[#EFF6FF] p-6 rounded-[2rem] border border-blue-100 flex items-start gap-4 relative">
        <div className="bg-blue-600 w-10 h-10 rounded-xl flex items-center justify-center text-white flex-shrink-0">
          <i className="fas fa-lightbulb"></i>
        </div>
        <div className="flex-1">
          <h4 className="font-bold text-blue-900 mb-2">Quick Tips</h4>
          <ul className="text-xs text-blue-700/80 space-y-1 font-medium leading-relaxed">
            <li><span className="font-bold text-blue-800">Click on any paper row</span> to open a detailed view with all your notes and scores</li>
            <li><span className="font-bold text-blue-800">Use the action buttons</span> on each row to quickly view, edit, or delete entries</li>
            <li><span className="font-bold text-blue-800">Filter your papers</span> by subject, paper type, session, or date range to find what you need</li>
          </ul>
        </div>
        <button className="absolute top-4 right-4 text-blue-300 hover:text-blue-500">
          <i className="fas fa-times"></i>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-wrap items-end gap-4">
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
        <div className="flex-1 min-w-[140px]">
          <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">FROM DATE</label>
          <input 
            type="date" 
            value={filters.fromDate}
            onChange={(e) => setFilters(f => ({ ...f, fromDate: e.target.value }))}
            className="w-full bg-[#EFF6FF] border-none text-blue-900 font-bold rounded-2xl px-4 py-3.5 focus:ring-2 focus:ring-blue-500/20 outline-none text-sm"
          />
        </div>
        <div className="flex-1 min-w-[140px]">
          <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">TO DATE</label>
          <input 
            type="date" 
            value={filters.toDate}
            onChange={(e) => setFilters(f => ({ ...f, toDate: e.target.value }))}
            className="w-full bg-[#EFF6FF] border-none text-blue-900 font-bold rounded-2xl px-4 py-3.5 focus:ring-2 focus:ring-blue-500/20 outline-none text-sm"
          />
        </div>
        <button 
          onClick={handleReset}
          className="bg-blue-50 text-blue-600 font-black px-8 py-3.5 rounded-2xl hover:bg-blue-100 transition-colors uppercase text-xs tracking-wider h-[48px]"
        >
          Reset
        </button>
      </div>

      {/* History Table */}
      <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/50 border-b border-slate-100 text-[10px] font-black text-slate-400 uppercase tracking-widest">
              <th className="px-8 py-5">Paper Details</th>
              <th className="px-6 py-5">Date</th>
              <th className="px-6 py-5">Variant</th>
              <th className="px-6 py-5">Session</th>
              <th className="px-6 py-5 text-center">Year</th>
              <th className="px-6 py-5 text-center">Score</th>
              <th className="px-8 py-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filteredHistory.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-8 py-20 text-center text-slate-400 font-medium italic">
                  No logs found matching your filters.
                </td>
              </tr>
            ) : (
              filteredHistory.map((entry) => {
                const subject = subjects.find(s => s.id === entry.subjectId);
                const parts = entry.paperId.split('-');
                const pYear = parts[1];
                const pSession = parts[2];
                const pVariant = parts[3];
                const pType = parts[4];
                
                return (
                  <tr key={entry.paperId + entry.dateCompleted} className="hover:bg-slate-50/30 transition-colors group">
                    <td className="px-8 py-5">
                      <p className="font-black text-slate-800 text-sm">Paper {pType?.replace('P', '') || '?'}</p>
                      <p className="text-[10px] font-bold text-slate-400">{subject?.name || 'Unknown'} ({subject?.code || '?'})</p>
                    </td>
                    <td className="px-6 py-5 text-xs font-bold text-slate-600 uppercase">
                      {entry.dateCompleted ? new Date(entry.dateCompleted).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }) : '-'}
                    </td>
                    <td className="px-6 py-5 text-xs font-black text-slate-800">
                      {pVariant}
                    </td>
                    <td className="px-6 py-5 text-xs font-bold text-slate-500">
                      {pSession}
                    </td>
                    <td className="px-6 py-5 text-center text-xs font-bold text-slate-500">
                      {pYear}
                    </td>
                    <td className="px-6 py-5 text-center">
                      <div className="flex flex-col items-center">
                        <span className="text-xs font-black text-slate-800">{entry.userMark}/{entry.totalMarks}</span>
                        {entry.score !== undefined && (
                          <span className={`mt-1 px-2 py-0.5 rounded-lg text-[9px] font-black uppercase tracking-widest ${
                            entry.score >= 80 ? 'bg-green-50 text-green-500' : 
                            entry.score >= 60 ? 'bg-blue-50 text-blue-500' : 
                            'bg-amber-50 text-amber-500'
                          }`}>
                            {entry.score}%
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-8 py-5 text-right space-x-2">
                      <button className="text-slate-300 hover:text-blue-500 transition-colors p-2"><i className="far fa-eye"></i></button>
                      <button className="text-slate-300 hover:text-blue-500 transition-colors p-2"><i className="fas fa-pencil-alt"></i></button>
                      <button 
                        onClick={() => onDelete(entry.paperId)}
                        className="text-slate-300 hover:text-red-500 transition-colors p-2"
                      >
                        <i className="far fa-trash-alt"></i>
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const FilterSelect = ({ label, value, options, onChange, placeholder }: any) => (
  <div className="flex-1 min-w-[140px]">
    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">{label}</label>
    <div className="relative">
      <select 
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-[#EFF6FF] border-none text-blue-900 font-bold rounded-2xl px-5 py-3.5 appearance-none focus:ring-2 focus:ring-blue-500/20 cursor-pointer outline-none text-sm"
      >
        <option value="All">{placeholder}</option>
        {options.filter((o:any) => o !== 'All').map((opt: any) => {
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

export default History;
