export interface Skill {
  name: string;
  level?: 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface StudentProfile {
  name: string;
  email: string;
  rollNumber: string;
  department: string;
  gpa: number;
  skills: string[];
  projects: string[];
  experienceSummary: string;
  resumeText: string;
}

export type OpportunityCategory = 'Job' | 'Internship' | 'Exam' | 'Event' | 'Workshop' | 'Hackathon';

export interface Drive {
  id: string;
  companyName: string; // Acts as Company Name or Organizer Name
  role: string; // Acts as Job Title, Exam Name, or Event Title
  description: string;
  type: 'On-Campus' | 'Off-Campus';
  category: OpportunityCategory;
  salary?: string; // Optional: Salary, Stipend, Prize Pool, or Fee
  deadline: string;
  eligibility: {
    minGpa: number;
    branches: string[];
    batch: string;
  };
  requiredSkills: string[]; // Can be "Topics covered" for exams/events
  postedDate: string;
  matchScore?: number; // Calculated dynamically
  matchReasoning?: string; // Calculated dynamically
}

export interface AppState {
  currentUser: StudentProfile | null;
  drives: Drive[];
  userRole: 'student' | 'admin';
}