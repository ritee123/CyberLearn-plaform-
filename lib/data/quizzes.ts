export const quizzes = [
  {
    id: '1',
    title: 'OWASP Top 10',
    description: 'Test your knowledge of the most critical web application security risks',
    questions: 10,
    time: '07:45',
    progress: 70,
    score: 70,
  },
  {
    id: '2',
    title: 'When of the following is a type of password attack?',
    questions: 4,
    time: '5 / 10',
    multipleChoice: true,
    options: [
      { label: 'AI Cross Site Scripting (XSS)', id: 'a' },
      { label: 'SQL Injection', id: 'b' },
      { label: 'Dictionary Attack', id: 'c' },
      { label: 'Security Misconfiguration', id: 'd' },
    ],
    correct: 'c',
  },
];

export const achievements = [
  { id: '1', name: 'Quick Learner', description: 'Completed 5 courses', icon: '⭐', earned: true },
  { id: '2', name: 'Security Master', description: 'Score 100% on quizzes', icon: '👑', earned: true },
  { id: '3', name: 'Lab Expert', description: 'Completed all lab challenges', icon: '🔬', earned: false },
  { id: '4', name: 'Streak Champion', description: '30 day learning streak', icon: '🔥', earned: true },
  { id: '5', name: 'Network Ninja', description: 'Complete network security path', icon: '🥷', earned: false },
];
