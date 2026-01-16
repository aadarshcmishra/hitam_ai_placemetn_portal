import { Drive, StudentProfile } from './types';

export const INITIAL_DRIVES: Drive[] = [
  {
    id: '1',
    companyName: 'Google',
    role: 'Software Engineer, University Graduate',
    description: 'Join Google as a software engineer to build scalable systems. Requires strong DSA and system design knowledge.',
    type: 'Off-Campus',
    category: 'Job',
    salary: '20 LPA',
    deadline: '2024-05-30',
    eligibility: {
      minGpa: 7.5,
      branches: ['CSE', 'ECE', 'IT'],
      batch: '2024'
    },
    requiredSkills: ['Java', 'C++', 'Python', 'Algorithms', 'Distributed Systems'],
    postedDate: '2024-04-15'
  },
  {
    id: '2',
    companyName: 'ServiceNow',
    role: 'Associate Software Engineer',
    description: 'Work on enterprise cloud platform. Looking for React and Java developers.',
    type: 'On-Campus',
    category: 'Job',
    salary: '15 LPA',
    deadline: '2024-05-20',
    eligibility: {
      minGpa: 8.0,
      branches: ['CSE', 'IT'],
      batch: '2024'
    },
    requiredSkills: ['React', 'Java', 'JavaScript', 'Database Management'],
    postedDate: '2024-04-18'
  },
  {
    id: '3',
    companyName: 'TCS Digital',
    role: 'System Engineer',
    description: 'Digital role for innovative projects in IoT and AI.',
    type: 'On-Campus',
    category: 'Job',
    salary: '7 LPA',
    deadline: '2024-06-01',
    eligibility: {
      minGpa: 6.5,
      branches: ['All'],
      batch: '2024'
    },
    requiredSkills: ['Python', 'Communication', 'Basic Coding', 'IoT'],
    postedDate: '2024-04-20'
  },
  {
    id: '4',
    companyName: 'Tech Mahindra',
    role: 'Frontend Intern',
    description: '3-month internship for frontend development using Angular or React.',
    type: 'On-Campus',
    category: 'Internship',
    salary: '25k / Month',
    deadline: '2024-05-10',
    eligibility: {
      minGpa: 6.0,
      branches: ['CSE', 'IT', 'ECE'],
      batch: '2025'
    },
    requiredSkills: ['HTML', 'CSS', 'JavaScript', 'React'],
    postedDate: '2024-04-22'
  },
  {
    id: '5',
    companyName: 'Aspiring Minds',
    role: 'AMCAT Assessment',
    description: 'Standardized adaptability test for job placements. Mandatory for all 3rd year students.',
    type: 'On-Campus',
    category: 'Exam',
    salary: 'Registration: ₹500',
    deadline: '2024-06-15',
    eligibility: {
      minGpa: 0,
      branches: ['All'],
      batch: '2025'
    },
    requiredSkills: ['Aptitude', 'Logical Reasoning', 'Verbal Ability', 'Core Domain'],
    postedDate: '2024-05-01'
  },
  {
    id: '6',
    companyName: 'HITAM Innovation Cell',
    role: 'Annual Hackathon 2024',
    description: '24-hour coding hackathon to solve real-world problems. Great opportunity to showcase projects.',
    type: 'On-Campus',
    category: 'Hackathon',
    salary: 'Prize Pool: ₹1 Lakh',
    deadline: '2024-05-25',
    eligibility: {
      minGpa: 0,
      branches: ['All'],
      batch: 'All'
    },
    requiredSkills: ['Innovation', 'Coding', 'Teamwork', 'Presentation'],
    postedDate: '2024-05-02'
  },
  {
    id: '7',
    companyName: 'Google Cloud',
    role: 'GenAI Study Jam',
    description: 'Workshop on Generative AI using Vertex AI. Participants get free cloud credits and certificates.',
    type: 'Off-Campus',
    category: 'Workshop',
    deadline: '2024-05-12',
    eligibility: {
      minGpa: 0,
      branches: ['CSE', 'IT', 'AI/ML'],
      batch: 'All'
    },
    requiredSkills: ['Basic Python', 'Cloud Concepts'],
    postedDate: '2024-05-03'
  }
];

export const MOCK_STUDENT: StudentProfile = {
  name: "Arjun Reddy",
  email: "arjun.2024@hitam.org",
  rollNumber: "20HITAM101",
  department: "CSE",
  gpa: 8.2,
  skills: ["Java", "React", "Python", "SQL"],
  projects: ["Library Management System", "Portfolio Website"],
  experienceSummary: "Intern at Local Startup (2 months)",
  resumeText: "" // Starts empty
};