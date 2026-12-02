// Xogta dashboard-ka. Midabka progress bar-ka waa class DHAMMAYSTIRAN ('bg-blue-500'),
// maaha 'blue'. Tailwind ma arko class la isku dhejiyay sida `bg-${color}-500`.
export const courses = [
  { id: 1, name: 'React Fundamentals', progress: 75, instructor: 'Sarah Wilson', nextLesson: 'Components & Props', barColor: 'bg-blue-500' },
  { id: 2, name: 'JavaScript Advanced', progress: 45, instructor: 'Mike Johnson', nextLesson: 'Async/Await', barColor: 'bg-purple-500' },
  { id: 3, name: 'UI/UX Design', progress: 90, instructor: 'Emily Chen', nextLesson: 'Color Theory', barColor: 'bg-pink-500' },
];

export const assignments = [
  { id: 1, title: 'Build a Todo App', course: 'React Fundamentals', dueDate: '2024-03-20', status: 'pending' },
  { id: 2, title: 'API Integration', course: 'JavaScript Advanced', dueDate: '2024-03-18', status: 'completed' },
  { id: 3, title: 'Design System', course: 'UI/UX Design', dueDate: '2024-03-25', status: 'in-progress' },
];

export const announcements = [
  { id: 1, title: 'New Course Available', message: 'Check out our new TypeScript course!', time: '2 hours ago' },
  { id: 2, title: 'Maintenance Notice', message: 'Platform updates scheduled for tonight', time: '5 hours ago' },
];

export const stats = [
  { label: 'Average Grade', value: '88%', icon: '📊' },
  { label: 'Courses', value: '3', icon: '📚' },
  { label: 'Study Hours', value: '45h', icon: '⏰' },
  { label: 'Assignments', value: '12', icon: '✍️' },
];
