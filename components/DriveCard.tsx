import React from 'react';
import { Link } from 'react-router-dom';
import { Drive } from '../types';
import { Calendar, Briefcase, DollarSign, BookOpen, Code, Trophy, Users } from 'lucide-react';

interface DriveCardProps {
  drive: Drive;
}

export const DriveCard: React.FC<DriveCardProps> = ({ drive }) => {
  // Helper to determine match color
  const getMatchColor = (score?: number) => {
    if (score === undefined) return 'bg-slate-100 text-slate-600';
    if (score >= 80) return 'bg-green-100 text-green-700 border-green-200';
    if (score >= 50) return 'bg-yellow-100 text-yellow-700 border-yellow-200';
    return 'bg-red-50 text-red-700 border-red-200';
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Exam': return <BookOpen size={16} className="text-slate-400" />;
      case 'Hackathon': return <Code size={16} className="text-slate-400" />;
      case 'Event': 
      case 'Workshop': return <Users size={16} className="text-slate-400" />;
      default: return <Briefcase size={16} className="text-slate-400" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Job': return 'bg-blue-100 text-blue-700';
      case 'Internship': return 'bg-indigo-100 text-indigo-700';
      case 'Exam': return 'bg-red-100 text-red-700';
      case 'Hackathon': return 'bg-purple-100 text-purple-700';
      case 'Workshop': return 'bg-amber-100 text-amber-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow duration-300 flex flex-col h-full relative overflow-hidden group">
       {/* Category Badge */}
       <div className="absolute top-0 right-0 p-4 flex gap-2">
          <span className={`px-2 py-1 rounded text-xs font-bold uppercase tracking-wide ${getCategoryColor(drive.category)}`}>
            {drive.category}
          </span>
       </div>

       <div className="p-6 flex-grow">
          {/* Company & Role */}
          <div className="mb-4 pr-16">
             <h3 className="text-lg font-bold text-slate-800 line-clamp-1">{drive.role}</h3>
             <p className="text-hitam-600 font-medium line-clamp-1">{drive.companyName}</p>
          </div>

          {/* Key Info */}
          <div className="space-y-2 mb-4 text-sm text-slate-600">
            {drive.salary && (
              <div className="flex items-center gap-2">
                 {drive.category === 'Hackathon' ? <Trophy size={16} className="text-yellow-500" /> : <DollarSign size={16} className="text-slate-400" />}
                 <span>{drive.salary}</span>
              </div>
            )}
            
            <div className="flex items-center gap-2">
               {getCategoryIcon(drive.category)}
               <span>{drive.category === 'Exam' ? 'Eligibility: ' : 'Min GPA: '}{drive.eligibility.minGpa > 0 ? drive.eligibility.minGpa : 'Open to All'}</span>
            </div>

            <div className="flex items-center gap-2">
               <Calendar size={16} className="text-slate-400" />
               <span>{drive.category === 'Exam' || drive.category === 'Event' ? 'Date' : 'Deadline'}: {drive.deadline}</span>
            </div>
          </div>

          {/* AI Match Section */}
          {drive.matchScore !== undefined && (
            <div className={`mt-4 mb-2 p-3 rounded-lg border text-sm ${getMatchColor(drive.matchScore)}`}>
               <div className="flex items-center justify-between mb-1">
                  <span className="font-bold flex items-center gap-1">
                     <SparklesIcon /> {drive.matchScore}% Match
                  </span>
               </div>
               <p className="text-xs opacity-90 leading-relaxed line-clamp-2">
                  {drive.matchReasoning}
               </p>
            </div>
          )}

          {/* Tags */}
          <div className="flex flex-wrap gap-1 mt-4">
             {drive.requiredSkills.slice(0, 3).map(skill => (
                <span key={skill} className="px-2 py-0.5 bg-slate-100 text-slate-500 rounded text-xs">
                   {skill}
                </span>
             ))}
             {drive.requiredSkills.length > 3 && (
                <span className="px-2 py-0.5 bg-slate-100 text-slate-500 rounded text-xs">+{drive.requiredSkills.length - 3}</span>
             )}
          </div>
       </div>

       <div className="p-4 border-t border-slate-100 bg-slate-50/50">
          <Link 
            to={`/student/drive/${drive.id}`} 
            className="block w-full text-center py-2 rounded-lg bg-white border border-slate-300 text-slate-700 font-medium hover:bg-slate-50 hover:border-hitam-500 hover:text-hitam-600 transition-all"
          >
            View Details
          </Link>
       </div>
    </div>
  );
};

const SparklesIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 3.214L13 21l-2.286-6.857L5 12l5.714-3.214z" />
  </svg>
);