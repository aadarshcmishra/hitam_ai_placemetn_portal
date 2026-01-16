import React, { useState } from 'react';
import { useAppStore } from '../store';
import { parseResumeWithGemini } from '../services/geminiService';
import { FileText, CheckCircle, AlertCircle, Loader2, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const ResumeParser: React.FC = () => {
  const { currentUser, updateStudentProfile } = useAppStore();
  const [resumeText, setResumeText] = useState(currentUser?.resumeText || '');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleAnalyze = async () => {
    if (!resumeText.trim()) return;

    setIsAnalyzing(true);
    setError(null);

    try {
      const parsedData = await parseResumeWithGemini(resumeText);
      updateStudentProfile({ 
        ...parsedData, 
        resumeText // Save the raw text too
      });
      // Optionally show success or navigate
    } catch (err) {
      setError("Failed to analyze resume. Please check your API Key or internet connection.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-slate-800">Smart Resume Analysis</h2>
        <p className="text-slate-500 mt-2">
          Paste your resume content below. Our AI engine (Gemini) will extract your skills, GPA, and projects to find the best placement matches for you.
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
        <div className="p-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
        <div className="p-6 md:p-8">
          <div className="mb-6">
            <label htmlFor="resume-text" className="block text-sm font-medium text-slate-700 mb-2">
              Resume Text Content
            </label>
            <div className="relative">
              <textarea
                id="resume-text"
                rows={12}
                className="w-full p-4 rounded-lg border border-slate-300 focus:ring-2 focus:ring-hitam-500 focus:border-transparent font-mono text-sm leading-relaxed"
                placeholder="Paste your full resume text here (Ctrl+A, Ctrl+C from your PDF)..."
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
              ></textarea>
              <div className="absolute bottom-4 right-4 text-xs text-slate-400">
                 {resumeText.length} characters
              </div>
            </div>
            <p className="text-xs text-slate-500 mt-2">
              * Note: For this demo, please copy-paste text from your PDF. In production, we would use OCR.
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-4 justify-end">
             <button 
                onClick={() => setResumeText("John Doe\nGPA: 8.9\nSkills: React, Node.js, Python, Machine Learning\nExperience: Intern at Google (Summer 2023) working on Vertex AI.\nProjects: Built a Resume Parser using Gemini API.")}
                className="px-4 py-2 text-sm text-slate-600 hover:text-hitam-600 hover:underline"
             >
                Use Sample Text
             </button>
             <button
                onClick={handleAnalyze}
                disabled={isAnalyzing || !resumeText.trim()}
                className={`flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-bold text-white transition-all
                  ${isAnalyzing || !resumeText.trim() ? 'bg-slate-300 cursor-not-allowed' : 'bg-gradient-to-r from-hitam-600 to-hitam-500 hover:shadow-lg hover:-translate-y-0.5'}`}
             >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="animate-spin" /> Analyzing...
                  </>
                ) : (
                  <>
                    <FileText size={18} /> Extract & Save Profile
                  </>
                )}
             </button>
          </div>
          
          {error && (
            <div className="mt-4 p-4 bg-red-50 text-red-700 rounded-lg flex items-center gap-2">
              <AlertCircle size={20} />
              {error}
            </div>
          )}
        </div>
      </div>

      {/* Live Preview of Parsed Data */}
      {currentUser && currentUser.name && (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 md:p-8 animate-fade-in">
           <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                 <CheckCircle className="text-green-500" /> Parsed Profile
              </h3>
              <button 
                onClick={() => navigate('/student')}
                className="text-sm text-hitam-600 hover:text-hitam-800 font-medium flex items-center gap-1"
              >
                Go to Dashboard <ArrowRight size={16}/>
              </button>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                 <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Personal Details</h4>
                 <div className="space-y-2">
                    <p><span className="font-medium text-slate-700">Name:</span> {currentUser.name || 'Not found'}</p>
                    <p><span className="font-medium text-slate-700">Email:</span> {currentUser.email || 'Not found'}</p>
                    <p><span className="font-medium text-slate-700">GPA:</span> <span className="inline-block bg-hitam-50 text-hitam-700 px-2 py-0.5 rounded font-bold">{currentUser.gpa || '0.0'}</span></p>
                 </div>
              </div>

              <div>
                 <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Skills</h4>
                 <div className="flex flex-wrap gap-2">
                    {currentUser.skills.map((skill, idx) => (
                       <span key={idx} className="px-3 py-1 bg-purple-50 text-purple-700 border border-purple-100 rounded-full text-sm">
                          {skill}
                       </span>
                    ))}
                    {currentUser.skills.length === 0 && <span className="text-slate-400 italic">No skills detected</span>}
                 </div>
              </div>

              <div className="md:col-span-2">
                 <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Projects</h4>
                 <ul className="list-disc list-inside space-y-1 text-slate-700">
                    {currentUser.projects.map((proj, idx) => (
                       <li key={idx}>{proj}</li>
                    ))}
                    {currentUser.projects.length === 0 && <span className="text-slate-400 italic">No projects detected</span>}
                 </ul>
              </div>
              
              <div className="md:col-span-2">
                 <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Experience Summary</h4>
                 <p className="text-slate-700 bg-slate-50 p-3 rounded-lg border border-slate-100">
                    {currentUser.experienceSummary || 'No experience summary available.'}
                 </p>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};