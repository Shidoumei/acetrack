
import React, { useState, useEffect } from 'react';
import { Subject, PaperProgress, PaperStatus, WrongQuestion } from '../types';

interface LogPaperFormProps {
  subjects: Subject[];
  onLog: (progress: PaperProgress) => void;
}

const LogPaperForm: React.FC<LogPaperFormProps> = ({ subjects, onLog }) => {
  const [formData, setFormData] = useState({
    subjectId: '',
    paperType: '',
    year: '',
    session: '',
    variant: '',
    dateCompleted: new Date().toISOString().split('T')[0],
    mins: '',
    secs: '',
    timeMode: 'Manual' as 'Manual' | 'Timer',
    userMark: '',
    totalMarks: '',
    wrongQuestions: [] as WrongQuestion[]
  });

  const [percentage, setPercentage] = useState<number | null>(null);

  useEffect(() => {
    const mark = parseFloat(formData.userMark);
    const total = parseFloat(formData.totalMarks);
    if (!isNaN(mark) && !isNaN(total) && total > 0) {
      setPercentage(Math.round((mark / total) * 100));
    } else {
      setPercentage(null);
    }
  }, [formData.userMark, formData.totalMarks]);

  const handleClear = () => {
    setFormData({
      subjectId: '',
      paperType: '',
      year: '',
      session: '',
      variant: '',
      dateCompleted: new Date().toISOString().split('T')[0],
      mins: '',
      secs: '',
      timeMode: 'Manual',
      userMark: '',
      totalMarks: '',
      wrongQuestions: []
    });
  };

  const addQuestion = () => {
    setFormData(prev => ({
      ...prev,
      wrongQuestions: [...prev.wrongQuestions, { id: Date.now().toString(), number: '' }]
    }));
  };

  const handleLog = () => {
    if (!formData.subjectId) return alert("Please select a subject");
    
    // Construct a pseudo-paper ID for tracking if not explicitly found in mock
    const paperId = `${formData.subjectId}-${formData.year}-${formData.session}-${formData.variant}-${formData.paperType}`;
    
    const timeInSeconds = (parseInt(formData.mins || '0') * 60) + parseInt(formData.secs || '0');

    onLog({
      paperId,
      subjectId: formData.subjectId,
      status: PaperStatus.COMPLETED,
      userMark: parseFloat(formData.userMark),
      totalMarks: parseFloat(formData.totalMarks),
      score: percentage || 0,
      timeTaken: timeInSeconds,
      dateCompleted: formData.dateCompleted,
      wrongQuestions: formData.wrongQuestions
    });

    handleClear();
    alert("Paper logged successfully!");
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 max-w-6xl mx-auto">
      <div className="flex-1 space-y-8">
        {/* Paper Details Card */}
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
          <div className="flex items-center gap-3 mb-8">
            <div className="bg-blue-50 w-10 h-10 rounded-xl flex items-center justify-center text-blue-600">
              <i className="far fa-file-alt"></i>
            </div>
            <h3 className="text-xl font-black text-[#1E293B]">Paper Details</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <FormGroup label="Subject">
              <select 
                value={formData.subjectId}
                onChange={(e) => setFormData({...formData, subjectId: e.target.value})}
                className="w-full bg-[#F1F5F9] border-none rounded-2xl px-5 py-4 text-slate-700 font-bold outline-none focus:ring-2 focus:ring-blue-100 transition-all appearance-none"
              >
                <option value="">Select subject</option>
                {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </FormGroup>
            <FormGroup label="Paper Type">
              <select 
                value={formData.paperType}
                onChange={(e) => setFormData({...formData, paperType: e.target.value})}
                className="w-full bg-[#F1F5F9] border-none rounded-2xl px-5 py-4 text-slate-700 font-bold outline-none focus:ring-2 focus:ring-blue-100 transition-all appearance-none"
              >
                <option value="">Select paper type</option>
                <option value="P1">Paper 1</option>
                <option value="P2">Paper 2</option>
                <option value="P3">Paper 3</option>
                <option value="P4">Paper 4</option>
              </select>
            </FormGroup>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FormGroup label="Year">
              <select 
                value={formData.year}
                onChange={(e) => setFormData({...formData, year: e.target.value})}
                className="w-full bg-[#F1F5F9] border-none rounded-2xl px-5 py-4 text-slate-700 font-bold outline-none appearance-none"
              >
                <option value="">Select year</option>
                {[2024, 2023, 2022, 2021, 2020].map(y => <option key={y} value={y}>{y}</option>)}
              </select>
            </FormGroup>
            <FormGroup label="Session">
              <select 
                value={formData.session}
                onChange={(e) => setFormData({...formData, session: e.target.value})}
                className="w-full bg-[#F1F5F9] border-none rounded-2xl px-5 py-4 text-slate-700 font-bold outline-none appearance-none"
              >
                <option value="">Select session</option>
                <option value="May/June">May/June</option>
                <option value="Oct/Nov">Oct/Nov</option>
                <option value="Feb/March">Feb/March</option>
              </select>
            </FormGroup>
            <FormGroup label="Variant">
              <select 
                value={formData.variant}
                onChange={(e) => setFormData({...formData, variant: e.target.value})}
                className="w-full bg-[#F1F5F9] border-none rounded-2xl px-5 py-4 text-slate-700 font-bold outline-none appearance-none"
              >
                <option value="">Select variant</option>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
              </select>
            </FormGroup>
          </div>
        </div>

        {/* Results Card */}
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
          <div className="flex items-center gap-3 mb-8">
            <div className="bg-green-50 w-10 h-10 rounded-xl flex items-center justify-center text-green-500">
              <i className="fas fa-chart-bar"></i>
            </div>
            <h3 className="text-xl font-black text-[#1E293B]">Results</h3>
          </div>

          <div className="flex flex-col md:flex-row gap-6 mb-8">
            <div className="flex-1 space-y-6">
              <FormGroup label="Your Mark">
                <input 
                  type="text" 
                  placeholder="e.g. 80"
                  value={formData.userMark}
                  onChange={(e) => setFormData({...formData, userMark: e.target.value})}
                  className="w-full bg-[#F1F5F9] border-none rounded-2xl px-5 py-4 text-slate-700 font-bold outline-none"
                />
              </FormGroup>
              <FormGroup label="Total Marks">
                <input 
                  type="text" 
                  placeholder="e.g. 100"
                  value={formData.totalMarks}
                  onChange={(e) => setFormData({...formData, totalMarks: e.target.value})}
                  className="w-full bg-[#F1F5F9] border-none rounded-2xl px-5 py-4 text-slate-700 font-bold outline-none"
                />
              </FormGroup>
            </div>
            <div className="w-full md:w-48 bg-[#F1F5F9] rounded-[2rem] flex flex-col items-center justify-center p-6 border-2 border-transparent hover:border-blue-100 transition-all">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Percentage</p>
              <p className="text-4xl font-black text-blue-600">{percentage !== null ? `${percentage}%` : '-'}</p>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-black text-slate-800">Wrong Questions (Optional)</h4>
            <div className="flex flex-wrap gap-2">
              {formData.wrongQuestions.map((q, idx) => (
                <div key={q.id} className="bg-blue-50 text-blue-700 px-4 py-2 rounded-xl text-xs font-bold border border-blue-100 flex items-center gap-2">
                  Q{idx + 1}
                  <button onClick={() => setFormData(prev => ({...prev, wrongQuestions: prev.wrongQuestions.filter(wq => wq.id !== q.id)}))} className="hover:text-red-500">
                    <i className="fas fa-times"></i>
                  </button>
                </div>
              ))}
            </div>
            <button 
              onClick={addQuestion}
              className="flex items-center gap-2 text-blue-600 font-bold text-sm px-5 py-3 rounded-2xl border-2 border-blue-50 hover:bg-blue-50 transition-all"
            >
              <i className="fas fa-plus"></i> Add Question
            </button>
          </div>
        </div>
      </div>

      <div className="w-full lg:w-80 space-y-6">
        {/* Time Tracking Card */}
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
          <div className="flex items-center gap-3 mb-8">
            <div className="bg-amber-50 w-10 h-10 rounded-xl flex items-center justify-center text-amber-500">
              <i className="far fa-clock"></i>
            </div>
            <h3 className="text-xl font-black text-[#1E293B]">Time Tracking</h3>
          </div>

          <FormGroup label="Date Completed">
            <input 
              type="date" 
              value={formData.dateCompleted}
              onChange={(e) => setFormData({...formData, dateCompleted: e.target.value})}
              className="w-full bg-[#F1F5F9] border-none rounded-2xl px-5 py-4 text-slate-700 font-bold outline-none"
            />
          </FormGroup>

          <div className="mt-8">
            <div className="flex justify-between items-center mb-4">
              <label className="text-sm font-black text-slate-800">Time Taken (Optional)</label>
              <div className="bg-[#F1F5F9] p-1 rounded-xl flex">
                <button 
                  onClick={() => setFormData({...formData, timeMode: 'Manual'})}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all ${formData.timeMode === 'Manual' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400'}`}
                >
                  Manual
                </button>
                <button 
                  onClick={() => setFormData({...formData, timeMode: 'Timer'})}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all ${formData.timeMode === 'Timer' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400'}`}
                >
                  Timer
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <input 
                type="text" 
                placeholder="Mins" 
                value={formData.mins}
                onChange={(e) => setFormData({...formData, mins: e.target.value})}
                className="flex-1 bg-[#F1F5F9] border-none rounded-2xl px-4 py-4 text-center font-bold text-slate-700 outline-none"
              />
              <span className="font-bold text-slate-300">:</span>
              <input 
                type="text" 
                placeholder="Secs" 
                value={formData.secs}
                onChange={(e) => setFormData({...formData, secs: e.target.value})}
                className="flex-1 bg-[#F1F5F9] border-none rounded-2xl px-4 py-4 text-center font-bold text-slate-700 outline-none"
              />
            </div>
            <p className="text-[10px] text-slate-400 mt-3 italic">Enter manually or use the timer.</p>
          </div>
        </div>

        <button 
          onClick={handleLog}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-5 rounded-[2rem] shadow-xl shadow-blue-100 transition-all text-lg"
        >
          Log Paper
        </button>

        <button 
          onClick={handleClear}
          className="w-full text-slate-400 font-black py-2 hover:text-slate-600 transition-colors tracking-wide text-sm"
        >
          Clear Form
        </button>
      </div>
    </div>
  );
};

const FormGroup = ({ label, children }: { label: string, children: React.ReactNode }) => (
  <div className="space-y-2">
    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">{label}</label>
    {children}
  </div>
);

export default LogPaperForm;
