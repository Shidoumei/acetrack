
import React, { useState } from 'react';
import { Subject, ExamLevel } from '../types';

interface ManageSubjectsProps {
  subjects: Subject[];
  onAddSubject: (subject: Subject) => void;
  onDeleteSubject: (id: string) => void;
}

const ManageSubjects: React.FC<ManageSubjectsProps> = ({ subjects, onAddSubject, onDeleteSubject }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [newSubject, setNewSubject] = useState({
    name: '',
    code: '',
    level: ExamLevel.IGCSE,
    examBoard: 'Cambridge',
    syllabus: '2026'
  });

  const totalPapers = subjects.reduce((acc, s) => acc + s.papers.length, 0);

  const handleAdd = () => {
    if (!newSubject.name || !newSubject.code) return alert("Please fill in subject details");
    
    const subject: Subject = {
      id: Math.random().toString(36).substring(7),
      ...newSubject,
      papers: [] // In a real app, this would generate papers based on syllabus
    };
    
    onAddSubject(subject);
    setNewSubject({ name: '', code: '', level: ExamLevel.IGCSE, examBoard: 'Cambridge', syllabus: '2026' });
    setIsAdding(false);
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-[#1E293B]">Manage Subjects</h1>
          <p className="text-slate-400 font-medium">Configure your subjects, papers, and target scores</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-full flex items-center gap-2 shadow-lg shadow-blue-100 transition-all"
        >
          <i className="fas fa-plus"></i> Add Subject
        </button>
      </div>

      {/* Quick Tips */}
      <div className="bg-[#EFF6FF] p-6 rounded-[2rem] border border-blue-100 flex items-start gap-4 relative">
        <div className="bg-blue-600 w-10 h-10 rounded-xl flex items-center justify-center text-white flex-shrink-0">
          <i className="fas fa-lightbulb"></i>
        </div>
        <div className="flex-1">
          <h4 className="font-bold text-blue-900 mb-2">Quick Tips</h4>
          <ul className="text-xs text-blue-700/80 space-y-1 font-medium leading-relaxed">
            <li><span className="font-bold text-blue-800">Click on a subject card</span> to expand and configure paper types and target scores</li>
            <li><span className="font-bold text-blue-800">Set target scores</span> for each paper type to track your progress against your goals</li>
            <li><span className="font-bold text-blue-800">Click "Change"</span> on a subject to switch to a different syllabus version</li>
          </ul>
        </div>
        <button className="absolute top-4 right-4 text-blue-300 hover:text-blue-500">
          <i className="fas fa-times"></i>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Subjects</p>
            <p className="text-3xl font-black text-slate-800">{subjects.length}</p>
            <span className="bg-green-50 text-green-500 text-[10px] font-black px-2 py-0.5 rounded-full uppercase mt-2 inline-block">Active</span>
          </div>
          <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-500">
            <i className="fas fa-book-open"></i>
          </div>
        </div>
        <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Papers Selected</p>
            <p className="text-3xl font-black text-slate-800">{totalPapers}</p>
            <span className="text-[10px] font-medium text-slate-400 mt-2 inline-block">Across all subjects</span>
          </div>
          <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-500">
            <i className="far fa-file-alt"></i>
          </div>
        </div>
      </div>

      {/* Subjects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {subjects.map(subject => (
          <div key={subject.id} className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden hover:shadow-xl hover:shadow-blue-50/50 transition-all group">
            <div className="p-8">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-4">
                  <div className="bg-blue-50 w-14 h-14 rounded-2xl flex items-center justify-center text-blue-600 text-xl group-hover:bg-blue-600 group-hover:text-white transition-all">
                    <i className="fas fa-book"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-[#1E293B]">{subject.name}</h3>
                    <div className="flex gap-2 mt-1">
                      <Badge text={subject.code} color="bg-blue-50 text-blue-600" />
                      <Badge text={subject.examBoard} color="bg-slate-50 text-slate-400" />
                      <Badge text={subject.level} color="bg-slate-50 text-slate-400" />
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => onDeleteSubject(subject.id)}
                  className="text-slate-300 hover:text-red-500 transition-colors"
                >
                  <i className="far fa-trash-alt"></i>
                </button>
              </div>
              
              <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                Syllabus: {subject.syllabus || '2026'}
                <button className="text-blue-600 ml-2 hover:underline flex items-center gap-1">
                  <i className="fas fa-sync-alt text-[10px]"></i> Change
                </button>
              </div>
            </div>
            
            <div className="px-8 py-5 bg-[#F8FAFC] border-t border-slate-50 flex justify-between items-center group/footer">
              <span className="text-xs font-bold text-slate-400">Configure papers & targets</span>
              <button className="text-blue-600 font-black text-xs flex items-center gap-2 hover:translate-x-1 transition-transform">
                Manage Papers <i className="fas fa-chevron-down text-[10px]"></i>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Subject Modal */}
      {isAdding && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-[2.5rem] w-full max-w-md shadow-2xl p-8 space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-2xl font-black text-[#1E293B]">Add Subject</h3>
              <button onClick={() => setIsAdding(false)} className="text-slate-300 hover:text-slate-500"><i className="fas fa-times"></i></button>
            </div>
            
            <div className="space-y-4">
              <FormGroup label="Subject Name">
                <input 
                  type="text" 
                  placeholder="e.g. Economics"
                  value={newSubject.name}
                  onChange={(e) => setNewSubject({...newSubject, name: e.target.value})}
                  className="w-full bg-[#F1F5F9] border-none rounded-2xl px-5 py-4 text-slate-700 font-bold outline-none"
                />
              </FormGroup>
              <FormGroup label="Subject Code">
                <input 
                  type="text" 
                  placeholder="e.g. 0455"
                  value={newSubject.code}
                  onChange={(e) => setNewSubject({...newSubject, code: e.target.value})}
                  className="w-full bg-[#F1F5F9] border-none rounded-2xl px-5 py-4 text-slate-700 font-bold outline-none"
                />
              </FormGroup>
              <FormGroup label="Level">
                <select 
                  value={newSubject.level}
                  onChange={(e) => setNewSubject({...newSubject, level: e.target.value as ExamLevel})}
                  className="w-full bg-[#F1F5F9] border-none rounded-2xl px-5 py-4 text-slate-700 font-bold outline-none appearance-none"
                >
                  {Object.values(ExamLevel).map(l => <option key={l} value={l}>{l}</option>)}
                </select>
              </FormGroup>
            </div>
            
            <button 
              onClick={handleAdd}
              className="w-full bg-blue-600 text-white font-black py-5 rounded-[2rem] shadow-xl shadow-blue-100 transition-all text-lg"
            >
              Add to My Subjects
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const Badge = ({ text, color }: { text: string, color: string }) => (
  <span className={`${color} px-2 py-0.5 rounded-lg text-[10px] font-black uppercase tracking-widest`}>
    {text}
  </span>
);

const FormGroup = ({ label, children }: { label: string, children: React.ReactNode }) => (
  <div className="space-y-2">
    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</label>
    {children}
  </div>
);

export default ManageSubjects;
