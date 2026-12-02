import { useState } from 'react';
import { courses, assignments, announcements, stats } from './data';
import Header from './components/Header';
import StatCard from './components/StatCard';
import CourseProgress from './components/CourseProgress';
import AssignmentList from './components/AssignmentList';
import Announcements from './components/Announcements';

const tabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'courses', label: 'Courses' },
  { id: 'assignments', label: 'Assignments' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="mx-auto max-w-7xl">
        <Header name="Student" />

        {/* Navigation: tab-ka la doortay wuxuu go'aamiyaa waxa hoos ka muuqda */}
        <nav className="mb-6 flex gap-2 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {/* Conditional rendering: tab kasta waxa uu muujinayo */}
        {activeTab === 'overview' && (
          <>
            {/* Responsive: 1 column taleefan, 2 tablet, 4 desktop */}
            <div className="mb-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat) => (
                <StatCard key={stat.label} {...stat} />
              ))}
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <CourseProgress courses={courses} />
              </div>
              <div className="space-y-6">
                <AssignmentList assignments={assignments} />
                <Announcements announcements={announcements} />
              </div>
            </div>
          </>
        )}

        {activeTab === 'courses' && <CourseProgress courses={courses} />}

        {activeTab === 'assignments' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <AssignmentList assignments={assignments} />
            <Announcements announcements={announcements} />
          </div>
        )}
      </div>
    </div>
  );
}
