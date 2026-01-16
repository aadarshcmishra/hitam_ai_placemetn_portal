import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppStore } from '../store';
import { ArrowLeft, Building, DollarSign, Calendar, GraduationCap, CheckCircle, Trophy, BookOpen } from 'lucide-react';

export const DriveDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { drives } = useAppStore();
  const drive = drives.find(d => d.id === id);

  if (!drive) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl font-bold text-slate-700">Opportunity not found</h2>
        <Link to="/student" className="text-hitam-600 hover:underline mt-2 inline-block">Back to Dashboard</Link>
      </div>
    );
  }

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'Job': return 'bg-blue-100 text-blue-700';
      case 'Exam': return 'bg-red-100 text-red-700';
      case 'Hackathon': return 'bg-purple-100 text-purple-700';
      default: return 'bg-green-100 text-green-700';
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Link to="/student" className="inline-flex items-center text-slate-500 hover:text-hitam-600 transition-colors">
        <ArrowLeft size={16} className="mr-1" /> Back to Dashboard
      </Link>

      <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
        {/* Header Banner */}
        <div className="bg-slate-900 h-32 relative">
           <div className="absolute -bottom-8 left-8 bg-white p-4 rounded-lg shadow-md border border-slate-100">
              {drive.category === 'Exam' ? <BookOpen className="h-10 w-10 text-hitam-600" /> : <Building className="h-10 w-10 text-hitam-600" />}
           </div>
        </div>
        
        <div className="pt-12 px-8 pb-8">
           <div className="flex justify-between items-start">
              <div>
                 <h1 className="text-3xl font-bold text-slate-800">{drive.role}</h1>
                 <p className="text-xl text-slate-500 mt-1">{drive.companyName}</p>
              </div>
              <div className="flex flex-col items-end gap-2">
                 <div className="flex gap-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-bold ${getCategoryColor(drive.category)}`}>
                        {drive.category}
                    </span>
                    <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-sm font-bold">
                        {drive.type}
                    </span>
                 </div>
                 <span className="text-sm text-slate-400">Posted: {drive.postedDate}</span>
              </div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 py-6 border-y border-slate-100">
              {drive.salary && (
                <div className="flex items-center gap-3">
                   <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                      {drive.category === 'Hackathon' ? <Trophy size={24} /> : <DollarSign size={24} />}
                   </div>
                   <div>
                      <p className="text-xs text-slate-400 uppercase font-bold">
                        {drive.category === 'Hackathon' ? 'Prize' : drive.category === 'Exam' ? 'Fee' : 'Salary'}
                      </p>
                      <p className="font-semibold text-slate-800">{drive.salary}</p>
                   </div>
                </div>
              )}
              
              <div className="flex items-center gap-3">
                 <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
                    <GraduationCap size={24} />
                 </div>
                 <div>
                    <p className="text-xs text-slate-400 uppercase font-bold">Eligibility</p>
                    <p className="font-semibold text-slate-800">{drive.eligibility.minGpa > 0 ? `${drive.eligibility.minGpa}+ GPA` : 'Open to All'}</p>
                 </div>
              </div>
              <div className="flex items-center gap-3">
                 <div className="p-2 bg-orange-50 text-orange-600 rounded-lg">
                    <Calendar size={24} />
                 </div>
                 <div>
                    <p className="text-xs text-slate-400 uppercase font-bold">
                        {drive.category === 'Exam' || drive.category === 'Event' ? 'Date' : 'Deadline'}
                    </p>
                    <p className="font-semibold text-slate-800">{drive.deadline}</p>
                 </div>
              </div>
           </div>

           <div className="mt-8 space-y-6">
              <div>
                 <h3 className="text-lg font-bold text-slate-800 mb-2">Description</h3>
                 <p className="text-slate-600 leading-relaxed whitespace-pre-line">{drive.description}</p>
              </div>

              <div>
                 <h3 className="text-lg font-bold text-slate-800 mb-3">
                    {drive.category === 'Exam' ? 'Syllabus / Topics' : 'Required Skills'}
                 </h3>
                 <div className="flex flex-wrap gap-2">
                    {drive.requiredSkills.map(skill => (
                       <span key={skill} className="px-3 py-1.5 bg-slate-100 text-slate-700 rounded-md font-medium text-sm border border-slate-200">
                          {skill}
                       </span>
                    ))}
                 </div>
              </div>
              
              {drive.matchReasoning && (
                 <div className="bg-hitam-50 border border-hitam-200 rounded-lg p-4">
                    <h4 className="font-bold text-hitam-800 flex items-center gap-2 mb-2">
                       <CheckCircle size={16} /> AI Match Analysis
                    </h4>
                    <p className="text-hitam-700 text-sm">{drive.matchReasoning}</p>
                 </div>
              )}

              <div className="pt-4">
                 <button className="w-full md:w-auto px-8 py-3 bg-hitam-600 text-white rounded-lg font-bold shadow-lg hover:bg-hitam-700 transition-transform active:scale-95">
                    {drive.category === 'Exam' ? 'Register for Exam' : 'Apply Now'}
                 </button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};