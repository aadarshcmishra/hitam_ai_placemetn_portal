import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { StudentDashboard } from './components/StudentDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { AppProvider } from './store';
import { ResumeParser } from './components/ResumeParser';
import { DriveDetails } from './components/DriveDetails';

const App: React.FC = () => {
  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen flex flex-col font-sans text-slate-800">
          <Navbar />
          <main className="flex-grow container mx-auto px-4 py-8 max-w-7xl">
            <Routes>
              <Route path="/" element={<Navigate to="/student" replace />} />
              <Route path="/student" element={<StudentDashboard />} />
              <Route path="/student/resume" element={<ResumeParser />} />
              <Route path="/student/drive/:id" element={<DriveDetails />} />
              <Route path="/admin" element={<AdminDashboard />} />
            </Routes>
          </main>
          <footer className="bg-slate-900 text-slate-400 py-6 text-center text-sm">
            <p>&copy; {new Date().getFullYear()} HITAM.ai - Career Development Centre</p>
          </footer>
        </div>
      </Router>
    </AppProvider>
  );
};

export default App;