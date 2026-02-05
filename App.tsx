
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Performance from './components/Performance';
import SubjectDetail from './components/SubjectDetail';
import LogPaperForm from './components/LogPaperForm';
import LogTopicalForm from './components/LogTopicalForm';
import ManageSubjects from './components/ManageSubjects';
import History from './components/History';
import { MOCK_SUBJECTS } from './constants';
import { PaperProgress, TopicalProgress, Subject } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'performance' | 'subjects' | 'topical' | 'manage' | 'history'>('performance');
  const [selectedSubjectId, setSelectedSubjectId] = useState<string | null>(null);
  const [progress, setProgress] = useState<PaperProgress[]>([]);
  const [topicalProgress, setTopicalProgress] = useState<TopicalProgress[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('pastpaper_progress');
    const savedTopical = localStorage.getItem('topical_progress');
    const savedSubjects = localStorage.getItem('user_subjects');
    
    if (saved) {
      try { setProgress(JSON.parse(saved)); } catch (e) {}
    }
    if (savedTopical) {
      try { setTopicalProgress(JSON.parse(savedTopical)); } catch (e) {}
    }
    if (savedSubjects) {
      try { setSubjects(JSON.parse(savedSubjects)); } catch (e) {}
    } else {
      setSubjects(MOCK_SUBJECTS);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('pastpaper_progress', JSON.stringify(progress));
  }, [progress]);

  useEffect(() => {
    localStorage.setItem('topical_progress', JSON.stringify(topicalProgress));
  }, [topicalProgress]);

  useEffect(() => {
    localStorage.setItem('user_subjects', JSON.stringify(subjects));
  }, [subjects]);

  const handleUpdateProgress = (newProgress: PaperProgress) => {
    setProgress(prev => {
      // Find matching entry based on paperId AND date (since you might log same paper twice on different dates)
      const existing = prev.findIndex(p => p.paperId === newProgress.paperId && p.dateCompleted === newProgress.dateCompleted);
      if (existing !== -1) {
        const updated = [...prev];
        updated[existing] = newProgress;
        return updated;
      }
      return [...prev, newProgress];
    });
  };

  const handleAddTopical = (newTopical: TopicalProgress) => {
    setTopicalProgress(prev => [...prev, newTopical]);
  };

  const handleAddSubject = (subject: Subject) => {
    setSubjects(prev => [...prev, subject]);
  };

  const handleDeleteSubject = (id: string) => {
    if (confirm("Are you sure you want to delete this subject? All progress will be lost.")) {
      setSubjects(prev => prev.filter(s => s.id !== id));
      setProgress(prev => prev.filter(p => p.subjectId !== id));
      setTopicalProgress(prev => prev.filter(p => p.subjectId !== id));
    }
  };

  const handleDeleteProgress = (paperId: string) => {
    if (confirm("Are you sure you want to delete this log entry?")) {
      setProgress(prev => prev.filter(p => p.paperId !== paperId));
    }
  };

  const selectedSubject = subjects.find(s => s.id === selectedSubjectId);

  return (
    <Layout activeTab={activeTab} setActiveTab={(tab) => {
      setActiveTab(tab);
      setSelectedSubjectId(null);
    }}>
      {selectedSubjectId && selectedSubject ? (
        <SubjectDetail 
          subject={selectedSubject} 
          progress={progress} 
          onUpdateProgress={handleUpdateProgress}
          onBack={() => setSelectedSubjectId(null)}
        />
      ) : activeTab === 'performance' ? (
        <Performance 
          subjects={subjects} 
          progress={progress} 
        />
      ) : activeTab === 'subjects' ? (
        <LogPaperForm 
          subjects={subjects} 
          onLog={handleUpdateProgress} 
        />
      ) : activeTab === 'topical' ? (
        <LogTopicalForm 
          subjects={subjects}
          onLog={handleAddTopical}
        />
      ) : activeTab === 'history' ? (
        <History 
          subjects={subjects}
          progress={progress}
          onDelete={handleDeleteProgress}
        />
      ) : (
        <ManageSubjects 
          subjects={subjects} 
          onAddSubject={handleAddSubject}
          onDeleteSubject={handleDeleteSubject}
        />
      )}
    </Layout>
  );
};

export default App;
