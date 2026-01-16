import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAppStore } from '../store';
import { Briefcase, UserCircle, Upload, PlusCircle, LayoutDashboard } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { userRole, setRole, currentUser } = useAppStore();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path ? "bg-hitam-600 text-white" : "text-slate-100 hover:bg-hitam-600/50";

  return (
    <nav className="bg-gradient-to-r from-hitam-900 to-hitam-600 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <div className="bg-white p-1.5 rounded-lg">
            <Briefcase className="h-6 w-6 text-hitam-600" />
          </div>
          <div>
             <h1 className="text-xl font-bold tracking-tight">HITAM.ai</h1>
             <p className="text-xs text-hitam-100 opacity-80 uppercase tracking-widest">Placement Portal</p>
          </div>
        </Link>

        <div className="flex items-center space-x-6">
          <div className="hidden md:flex space-x-1">
            {userRole === 'student' ? (
              <>
                <Link to="/student" className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${isActive('/student')}`}>
                  <LayoutDashboard size={18} />
                  Drives
                </Link>
                <Link to="/student/resume" className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${isActive('/student/resume')}`}>
                  <Upload size={18} />
                  My Resume
                </Link>
              </>
            ) : (
              <Link to="/admin" className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${isActive('/admin')}`}>
                <PlusCircle size={18} />
                Manage Drives
              </Link>
            )}
          </div>

          <div className="flex items-center gap-4 border-l border-hitam-500 pl-4">
            <button 
              onClick={() => setRole(userRole === 'student' ? 'admin' : 'student')}
              className="text-xs bg-hitam-900/50 hover:bg-hitam-900 px-3 py-1 rounded-full border border-hitam-500 transition-colors"
            >
              View as: <span className="font-bold uppercase">{userRole}</span>
            </button>
            <div className="flex items-center gap-2">
              <UserCircle className="h-8 w-8 text-hitam-100" />
              <div className="hidden md:block text-sm text-right leading-none">
                <div className="font-semibold">{userRole === 'student' ? currentUser?.name : 'Placement Officer'}</div>
                <div className="text-xs text-hitam-200">{userRole === 'student' ? currentUser?.rollNumber : 'Admin'}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};