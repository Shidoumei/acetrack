
import React, { useState, useEffect } from 'react';
import { Subject, TopicalProgress } from '../types';

interface LogTopicalFormProps {
  subjects: Subject[];
  onLog: (progress: TopicalProgress) => void;
}

const LogTopicalForm: React.FC<LogTopicalFormProps> = ({ subjects, onLog }) => {
  const [formData, setFormData] = useState({
    subjectId: '',
    topicName: '',
    chapter: '',
    dateCompleted: new Date().toISOString().split('T')[0],
    mins: '',
    secs: '',
    userMark: '',
    totalMarks: ''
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
      topicName: '',
      chapter: '',
      dateCompleted: new Date().toISOString().split('T')[0],
      mins: '',
      secs: '',
      userMark: '',
      totalMarks: ''
    });
  };

  const handleLog = () => {
    if (!formData.subjectId || !formData.topicName) {
      return alert("Please select a subject and enter a topic name.");
    }

    const timeInSeconds = (parseInt(formData.mins || '0') * 60) + parseInt(formData.secs || '0');

    onLog({
      id: Math.random().toString(36).substring(7),
      subjectId: formData.subjectId,
      topicName: formData.topicName,
      chapter: formData.chapter,
      userMark: parseFloat(formData.userMark),
      totalMarks: parseFloat(formData.totalMarks),
      score: percentage || 0,
      timeTaken: timeInSeconds,
      dateCompleted: formData.dateCompleted
    });

    handleClear();
    alert("Topical revision logged successfully!");
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 max-w-6xl mx-auto">
      <div className="flex-1 space-y-8">
        {/* Topical Details Card */}
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
          <div className="flex items-center gap-3 mb-8">
            <div className="bg-blue-50 w-10 h-10 rounded-xl flex items-center justify-center text-blue-600">
              <i className="fas fa-layer-group"></i>
            </div>
            <h3 className="text-xl font-black text-[#1E293B]">Topical Details</h3>
          </div>

          <div className="space-y-6">
            <FormGroup label="Subject">
              <select 
                value={formData.subjectId}
                onChange={(e) => setFormData({...formData, subjectId: e.target.value})}
                className="w-full bg-[#F1F5F9] border-none rounded-2xl px-5 py-4 text-slate-700 font-bold outline-none appearance-none"
              >
                <option value="">Select subject</option>
                {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </FormGroup>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormGroup label="Topic Name">
                <input 
                  type="text" 
                  placeholder="e.g. Differentiation"
                  value={formData.topicName}
                  onChange={(e) => setFormData({...formData, topicName: e.target.value})}
                  className="w-full bg-[#F1F5F9] border-none rounded-2xl px-5 py-4 text-slate-700 font-bold outline-none"
                />
              </FormGroup>
              <FormGroup label="Chapter / Reference">
                <input 
                  type="text" 
                  placeholder="e.g. Chapter 4"
                  value={formData.chapter}
                  onChange={(e) => setFormData({...formData, chapter: e.target.value})}
                  className="w-full bg-[#F1F5F9] border-none rounded-2xl px-5 py-4 text-slate-700 font-bold outline-none"
                />
              </FormGroup>
            </div>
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

          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1 space-y-6">
              <FormGroup label="Your Mark">
                <input 
                  type="text" 
                  placeholder="e.g. 15"
                  value={formData.userMark}
                  onChange={(e) => setFormData({...formData, userMark: e.target.value})}
                  className="w-full bg-[#F1F5F9] border-none rounded-2xl px-5 py-4 text-slate-700 font-bold outline-none"
                />
              </FormGroup>
              <FormGroup label="Total Marks">
                <input 
                  type="text" 
                  placeholder="e.g. 20"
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
            <label className="text-sm font-black text-slate-800 block mb-4">Time Taken (Optional)</label>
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
          </div>
        </div>

        <button 
          onClick={handleLog}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-5 rounded-[2rem] shadow-xl shadow-blue-100 transition-all text-lg"
        >
          Log Topic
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

export default LogTopicalForm;
