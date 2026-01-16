import React, { useState } from 'react';
import { useAppStore } from '../store';
import { DriveCard } from './DriveCard';
import { Search, Filter, Sparkles, Briefcase, Calendar, BookOpen, Code, Layers } from 'lucide-react';
import { calculateMatchWithGemini } from '../services/geminiService';
import { OpportunityCategory } from '../types';

export const StudentDashboard: React.FC = () => {
  const { drives, currentUser, setDrives } = useAppStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<OpportunityCategory | 'All'>('All');
  const [calculatingMatches, setCalculatingMatches] = useState(false);

  // Filter logic
  const filteredDrives = drives.filter(drive => {
    const matchesSearch = drive.companyName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          drive.role.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || drive.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAiMatch = async () => {
    if (!currentUser) return;
    setCalculatingMatches(true);
    
    // Process matches one by one or in parallel
    const updatedDrives = await Promise.all(drives.map(async (drive) => {
      // Only calculate if not already calculated to save API calls
      if (drive.matchScore !== undefined) return drive;
      
      const result = await calculateMatchWithGemini(currentUser, drive);
      return { ...drive, matchScore: result.score, matchReasoning: result.reasoning };
    }));

    setDrives(updatedDrives);
    setCalculatingMatches(false);
  };

  const categories: { id: OpportunityCategory | 'All', label: string, icon: React.ReactNode }[] = [
    { id: 'All', label: 'All', icon: <Layers size={16} /> },
    { id: 'Job', label: 'Jobs', icon: <Briefcase size={16} /> },
    { id: 'Internship', label: 'Internships', icon: <Briefcase size={16} /> },
    { id: 'Exam', label: 'Exams', icon: <BookOpen size={16} /> },
    { id: 'Event', label: 'Events', icon: <Calendar size={16} /> },
    { id: 'Hackathon', label: 'Hackathons', icon: <Code size={16} /> },
    { id: 'Workshop', label: 'Workshops', icon: <UsersIcon size={16} /> },
  ];

  return (
    <div className="space-y-6">
      {/* Header & Stats */}
      <div className="flex flex-col md:flex-row justify-between items-end md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Opportunities Dashboard</h2>
          <p className="text-slate-500">Explore jobs, exams, events and more curated for you</p>
        </div>
        <button 
          onClick={handleAiMatch}
          disabled={calculatingMatches || !currentUser?.resumeText}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-white shadow-md transition-all
            ${calculatingMatches 
              ? 'bg-purple-400 cursor-wait' 
              : currentUser?.resumeText 
                ? 'bg-purple-600 hover:bg-purple-700 hover:shadow-lg hover:-translate-y-0.5' 
                : 'bg-slate-400 cursor-not-allowed'}`}
          title={!currentUser?.resumeText ? "Please upload/parse resume first" : "Calculate match scores"}
        >
          <Sparkles size={18} className={calculatingMatches ? "animate-spin" : ""} />
          {calculatingMatches ? 'Analyzing Fit...' : 'AI Match Analysis'}
        </button>
      </div>

      {!currentUser?.resumeText && (
         <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r shadow-sm">
            <div className="flex">
               <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-amber-400" viewBox="0 0 20 20" fill="currentColor">
                     <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
               </div>
               <div className="ml-3">
                  <p className="text-sm text-amber-700">
                     You haven't parsed your resume yet. <a href="#/student/resume" className="font-medium underline hover:text-amber-800">Go to Resume Upload</a> to unlock AI matching recommendations.
                  </p>
               </div>
            </div>
         </div>
      )}

      {/* Filters */}
      <div className="space-y-4">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-col md:flex-row gap-4">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5" />
            <input 
              type="text" 
              placeholder="Search opportunities..." 
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-hitam-500 focus:border-transparent"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                activeCategory === cat.id 
                  ? 'bg-hitam-600 text-white shadow-md' 
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {cat.icon}
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDrives.length > 0 ? (
          filteredDrives
            // Sort by match score if available
            .sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0))
            .map(drive => (
            <DriveCard key={drive.id} drive={drive} />
          ))
        ) : (
          <div className="col-span-full py-12 text-center text-slate-400">
             <p className="text-lg">No opportunities found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

const UsersIcon = ({size}: {size: number}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
);