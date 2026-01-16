import React, { useState } from 'react';
import { useAppStore } from '../store';
import { Drive, OpportunityCategory } from '../types';
import { Plus, Trash2, Building, Users, MapPin } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { drives, addDrive, setDrives } = useAppStore();
  const [showForm, setShowForm] = useState(false);
  
  // Initial form state
  const initialFormState: Omit<Drive, 'id' | 'postedDate'> = {
    companyName: '',
    role: '',
    description: '',
    type: 'On-Campus',
    category: 'Job',
    salary: '',
    deadline: '',
    eligibility: {
      minGpa: 0,
      branches: ['CSE'],
      batch: '2024'
    },
    requiredSkills: []
  };

  const [formData, setFormData] = useState(initialFormState);
  const [skillInput, setSkillInput] = useState('');

  const handleAddSkill = () => {
    if (skillInput.trim()) {
      setFormData(prev => ({
        ...prev,
        requiredSkills: [...prev.requiredSkills, skillInput.trim()]
      }));
      setSkillInput('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newDrive: Drive = {
      ...formData,
      id: Date.now().toString(),
      postedDate: new Date().toISOString().split('T')[0]
    };
    addDrive(newDrive);
    setShowForm(false);
    setFormData(initialFormState);
  };

  const deleteDrive = (id: string) => {
    setDrives(drives.filter(d => d.id !== id));
  };

  const getLabelForSalary = (category: OpportunityCategory) => {
    if (category === 'Exam') return 'Exam Fee';
    if (category === 'Hackathon') return 'Prize Pool';
    if (category === 'Workshop') return 'Registration Fee';
    if (category === 'Event') return 'Entry Fee (Optional)';
    return 'Salary / Stipend';
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Placement Cell Dashboard</h2>
          <p className="text-slate-500">Manage jobs, exams, and events</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="bg-hitam-600 hover:bg-hitam-700 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors"
        >
          <Plus size={18} /> {showForm ? 'Cancel' : 'Post New Opportunity'}
        </button>
      </div>

      {/* Add Drive Form */}
      {showForm && (
        <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6 animate-fade-in-down">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Create New Opportunity</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700">Category</label>
                <select className="w-full mt-1 p-2 border rounded-md"
                  value={formData.category} onChange={e => setFormData({...formData, category: e.target.value as OpportunityCategory})}>
                  <option value="Job">Job</option>
                  <option value="Internship">Internship</option>
                  <option value="Exam">Exam</option>
                  <option value="Hackathon">Hackathon</option>
                  <option value="Workshop">Workshop</option>
                  <option value="Event">Event</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">
                  {formData.category === 'Exam' ? 'Exam Name' : formData.category === 'Event' ? 'Event Title' : 'Role / Job Title'}
                </label>
                <input required type="text" className="w-full mt-1 p-2 border rounded-md" 
                  value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">
                   {formData.category === 'Exam' ? 'Conducting Body' : 'Company / Organizer'}
                </label>
                <input required type="text" className="w-full mt-1 p-2 border rounded-md" 
                  value={formData.companyName} onChange={e => setFormData({...formData, companyName: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Scope</label>
                <select className="w-full mt-1 p-2 border rounded-md"
                  value={formData.type} onChange={e => setFormData({...formData, type: e.target.value as any})}>
                  <option value="On-Campus">On-Campus</option>
                  <option value="Off-Campus">Off-Campus</option>
                </select>
              </div>
              <div>
                 <label className="block text-sm font-medium text-slate-700">{getLabelForSalary(formData.category)}</label>
                 <input type="text" placeholder="Optional" className="w-full mt-1 p-2 border rounded-md" 
                  value={formData.salary || ''} onChange={e => setFormData({...formData, salary: e.target.value})} />
              </div>
            </div>

            <div className="space-y-4">
               <div>
                <label className="block text-sm font-medium text-slate-700">Description</label>
                <textarea required rows={3} className="w-full mt-1 p-2 border rounded-md" 
                  value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <div>
                    <label className="block text-sm font-medium text-slate-700">Min GPA (0 if none)</label>
                    <input required type="number" step="0.1" className="w-full mt-1 p-2 border rounded-md" 
                      value={formData.eligibility.minGpa} onChange={e => setFormData({...formData, eligibility: {...formData.eligibility, minGpa: parseFloat(e.target.value)}})} />
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-700">Date / Deadline</label>
                    <input required type="date" className="w-full mt-1 p-2 border rounded-md" 
                      value={formData.deadline} onChange={e => setFormData({...formData, deadline: e.target.value})} />
                 </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Required Skills / Topics</label>
                <div className="flex gap-2 mt-1">
                  <input type="text" className="flex-grow p-2 border rounded-md" placeholder="Add skill..."
                    value={skillInput} onChange={e => setSkillInput(e.target.value)} 
                    onKeyPress={e => e.key === 'Enter' && (e.preventDefault(), handleAddSkill())}
                  />
                  <button type="button" onClick={handleAddSkill} className="px-3 py-2 bg-slate-200 rounded-md hover:bg-slate-300">Add</button>
                </div>
                <div className="flex flex-wrap gap-1 mt-2">
                  {formData.requiredSkills.map(skill => (
                    <span key={skill} className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full flex items-center gap-1">
                      {skill} 
                      <button type="button" onClick={() => setFormData(prev => ({...prev, requiredSkills: prev.requiredSkills.filter(s => s !== skill)}))} className="hover:text-red-500">&times;</button>
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="md:col-span-2 pt-4 border-t">
              <button type="submit" className="w-full bg-hitam-600 text-white py-2 rounded-lg font-bold hover:bg-hitam-700 transition-colors">
                Publish Opportunity
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Drives List Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-50 text-slate-700 font-semibold uppercase tracking-wider text-xs border-b border-slate-200">
              <tr>
                <th className="px-6 py-4">Title</th>
                <th className="px-6 py-4">Organizer</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Scope</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {drives.map(drive => (
                <tr key={drive.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-900">{drive.role}</td>
                  <td className="px-6 py-4">{drive.companyName}</td>
                  <td className="px-6 py-4">
                     <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                        drive.category === 'Job' ? 'bg-blue-100 text-blue-700' : 
                        drive.category === 'Exam' ? 'bg-red-100 text-red-700' :
                        drive.category === 'Hackathon' ? 'bg-purple-100 text-purple-700' :
                        'bg-orange-100 text-orange-700'
                     }`}>
                        {drive.category}
                     </span>
                  </td>
                  <td className="px-6 py-4 text-xs">{drive.type}</td>
                  <td className="px-6 py-4">{drive.deadline}</td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => deleteDrive(drive.id)}
                      className="text-red-500 hover:text-red-700 p-1 rounded hover:bg-red-50"
                      title="Delete Drive"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};