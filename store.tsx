import React, { createContext, useContext, useState, useEffect } from 'react';
import { AppState, Drive, StudentProfile } from './types';
import { INITIAL_DRIVES, MOCK_STUDENT } from './constants';

interface AppContextType extends AppState {
  setRole: (role: 'student' | 'admin') => void;
  addDrive: (drive: Drive) => void;
  updateStudentProfile: (profile: Partial<StudentProfile>) => void;
  setDrives: (drives: Drive[]) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [userRole, setUserRole] = useState<'student' | 'admin'>('student');
  const [currentUser, setCurrentUser] = useState<StudentProfile | null>(MOCK_STUDENT);
  const [drives, setDrives] = useState<Drive[]>(INITIAL_DRIVES);

  const addDrive = (drive: Drive) => {
    setDrives(prev => [drive, ...prev]);
  };

  const updateStudentProfile = (profile: Partial<StudentProfile>) => {
    setCurrentUser(prev => prev ? { ...prev, ...profile } : null);
  };

  return (
    <AppContext.Provider value={{ currentUser, drives, userRole, setRole: setUserRole, addDrive, updateStudentProfile, setDrives }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppStore = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppStore must be used within an AppProvider');
  }
  return context;
};