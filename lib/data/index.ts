export { currentUser } from './users';
export { courses } from './courses';
export { quizzes } from './quizzes';
export { awarenessTopics } from './awareness';
export { careerPaths as careers } from './careers';

// Mock learning paths data
export const learningPaths = [
  {
    id: '1',
    title: 'Beginner Path',
    description: 'Start from the basics of cybersecurity',
    difficulty: 'Beginner',
    modules: 12
  },
  {
    id: '2',
    title: 'Cybersecurity Fundamentals',
    description: 'Build strong foundation in cybersecurity',
    difficulty: 'Intermediate',
    modules: 18
  },
  {
    id: '3',
    title: 'Web Security Mastery',
    description: 'Deep dive into web application security',
    difficulty: 'Advanced',
    modules: 15
  }
];

// Mock news items
export const newsItems = [
  {
    id: '1',
    title: 'Critical Patch Issued for Zero-Day',
    severity: 'critical',
    date: '2 hours ago',
    content: 'A critical security patch has been released for a zero-day vulnerability'
  },
  {
    id: '2',
    title: 'Ransomware Campaign Targets Healthcare',
    severity: 'high',
    date: '5 hours ago',
    content: 'New ransomware campaign discovered targeting healthcare sector'
  }
];

// Mock labs data
export const labs = [
  {
    id: '1',
    title: 'SQL Injection Lab',
    difficulty: 'Beginner',
    category: 'Web Security',
    description: 'Learn how SQL injection attacks work'
  },
  {
    id: '2',
    title: 'XSS Attack Lab',
    difficulty: 'Intermediate',
    category: 'Web Security',
    description: 'Practice defending against XSS attacks'
  }
];

// Mock achievements
export const achievements = [
  { id: '1', title: 'First Step', icon: '🎯', unlockedAt: '2024-01-15' },
  { id: '2', title: 'SQL Master', icon: '⭐', unlockedAt: '2024-02-20' },
  { id: '3', title: 'Ethical Hacker', icon: '🔓', unlockedAt: '2024-03-10' },
  { id: '4', title: 'Quick Learner', icon: '⚡', unlockedAt: '2024-04-05' }
];
