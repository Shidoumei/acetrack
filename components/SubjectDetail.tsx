
import React, { useState } from 'react';
import { Subject, PaperProgress, PaperStatus, Mistake } from '../types';
import { getAIStudyAdvice } from '../services/gemini';
import MistakeModal from './MistakeModal';

interface SubjectDetailProps {
  subject: Subject;
  progress: PaperProgress[];
  onUpdateProgress: (progress: PaperProgress) => void;
  onBack: () => void;
}

const SubjectDetail: React.FC<SubjectDetailProps> = ({ subject, progress, onUpdateProgress, onBack }) => {
  const [selectedYear, setSelectedYear] = useState<number | 'All'>('All');
  const [aiAdvice, setAiAdvice] = useState<string>('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [isMistakeModalOpen, setIsMistakeModalOpen] = useState(false);
  const [activePaperForMistake, setActivePaperForMistake] = useState<{id: string, name: string} | null>(null);

  const years = Array.from(new Set(subject.papers.map(p => p.year))).sort((a: number, b: number) => b - a);
  const filteredPapers = selectedYear === 'All' 
    ? subject.papers 
    : subject.papers.filter(p => p.year === selectedYear);

  const subjectProgress = progress.filter(p => p.subjectId === subject.id);

  const handleFetchAdvice = async () => {
    setIsAiLoading(true);
    const advice = await getAIStudyAdvice(subject, subjectProgress);
    setAiAdvice(advice);
    setIsAiLoading(false);
  };

  const getProgressForPaper = (paperId: string) => subjectProgress.find(p => p.paperId === paperId);

  const handleAddMistake = (mistakeData: Omit<Mistake, 'id'>) => {
    if (!activePaperForMistake) return;
    
    const paperId = activePaperForMistake.id;
    const current = getProgressForPaper(paperId);
    
    const newMistake: Mistake = {
      ...mistakeData,
      id: Math.random().toString(36).substring(7)
    };

    onUpdateProgress({
      paperId,
      subjectId: subject.id,
      status: current?.status || PaperStatus.IN_PROGRESS,
      ...current,
      mistakes: [...(current?.mistakes || []), newMistake]
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 mb-2">
        <button onClick={onBack} className="text-slate-400 hover:text-indigo-600 transition-colors">
          <i className="fas fa-arrow-left text-lg"></i>
        </button>
        <div>
          <h2 className="text-2xl font-bold">{subject.name}</h2>
          <p className="text-slate-500 font-medium">{subject.examBoard} • {subject.code} • {subject.level}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-6">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            <button onClick={() => setSelectedYear('All')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${selectedYear === 'All' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 border border-slate-200'}`}>All Years</button>
            {years.map(y => (
              <button key={y} onClick={() => setSelectedYear(y)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${selectedYear === y ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 border border-slate-200'}`}>{y}</button>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase">
                  <th className="px-6 py-4">Series</th>
                  <th className="px-6 py-4">Component</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-center">Score</th>
                  <th className="px-6 py-4 text-center">Mistakes</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPapers.map(paper => {
                  const pData = getProgressForPaper(paper.id);
                  const mistakeCount = pData?.mistakes?.length || 0;
                  return (
                    <tr key={paper.id} className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4"><span className="font-semibold">{paper.series}</span> <span className="block text-[10px] text-slate-400 font-bold">{paper.year}</span></td>
                      <td className="px-6 py-4 font-mono text-indigo-600 font-bold">{paper.component} v{paper.variant}</td>
                      <td className="px-6 py-4"><StatusBadge status={pData?.status || PaperStatus.NOT_STARTED} /></td>
                      <td className="px-6 py-4 text-center font-bold">{pData?.score ? `${pData.score}%` : '-'}</td>
                      <td className="px-6 py-4 text-center">
                        {mistakeCount > 0 ? (
                          <span className="bg-red-50 text-red-600 px-2 py-1 rounded-full text-xs font-bold">{mistakeCount}</span>
                        ) : '-'}
                      </td>
                      <td className="px-6 py-4 text-right flex items-center justify-end gap-2">
                        <button 
                          onClick={() => {
                            setActivePaperForMistake({ id: paper.id, name: `${paper.year} ${paper.series} ${paper.component}` });
                            setIsMistakeModalOpen(true);
                          }}
                          className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                          title="Log mistake"
                        >
                          <i className="fas fa-exclamation-triangle"></i>
                        </button>
                        <button 
                          onClick={() => {
                            const nextStatus = pData?.status === PaperStatus.COMPLETED ? PaperStatus.NOT_STARTED : pData?.status === PaperStatus.IN_PROGRESS ? PaperStatus.COMPLETED : PaperStatus.IN_PROGRESS;
                            onUpdateProgress({
                              paperId: paper.id,
                              subjectId: subject.id,
                              status: nextStatus,
                              score: nextStatus === PaperStatus.COMPLETED ? Math.floor(Math.random() * 40 + 60) : undefined,
                              dateCompleted: nextStatus === PaperStatus.COMPLETED ? new Date().toISOString() : undefined,
                              mistakes: pData?.mistakes || []
                            });
                          }}
                          className="text-xs font-bold text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-lg transition-colors"
                        >
                          {pData?.status === PaperStatus.COMPLETED ? 'Reset' : 'Update'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4"><h4 className="font-bold text-slate-800">AI Tutor Insight</h4><i className="fas fa-sparkles text-indigo-500"></i></div>
            {aiAdvice ? (
              <div className="prose prose-slate prose-sm">
                <p className="text-slate-600 leading-relaxed whitespace-pre-wrap">{aiAdvice}</p>
                <button onClick={handleFetchAdvice} className="mt-4 text-xs font-bold text-indigo-600 hover:underline" disabled={isAiLoading}>{isAiLoading ? 'Updating...' : 'Refresh Advice'}</button>
              </div>
            ) : (
              <div className="text-center py-4">
                <p className="text-sm text-slate-500 mb-4">Analyze your mistake patterns with AI.</p>
                <button onClick={handleFetchAdvice} className="w-full bg-indigo-600 text-white py-2 rounded-xl font-bold hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2" disabled={isAiLoading}>
                  {isAiLoading ? <i className="fas fa-spinner fa-spin"></i> : <i className="fas fa-magic"></i>}
                  Analyze Performance
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <MistakeModal 
        isOpen={isMistakeModalOpen} 
        onClose={() => setIsMistakeModalOpen(false)} 
        onSave={handleAddMistake}
        paperName={activePaperForMistake?.name || ''}
      />
    </div>
  );
};

const StatusBadge = ({ status }: { status: PaperStatus }) => {
  const styles = { [PaperStatus.NOT_STARTED]: 'bg-slate-100 text-slate-500', [PaperStatus.IN_PROGRESS]: 'bg-amber-100 text-amber-700', [PaperStatus.COMPLETED]: 'bg-green-100 text-green-700' };
  return <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${styles[status]}`}>{status}</span>;
};

export default SubjectDetail;
