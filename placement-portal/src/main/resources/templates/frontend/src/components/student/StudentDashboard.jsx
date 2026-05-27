// frontend/src/components/student/StudentDashboard.jsx
import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import { 
  HomeIcon, 
  UserCircleIcon, 
  DocumentTextIcon, 
  BriefcaseIcon,
  CalendarIcon,
  ChartBarIcon,
  AcademicCapIcon,
  BellIcon,
  CogIcon,
  CodeBracketIcon,
  ArrowRightOnRectangleIcon,
  MoonIcon,
  SunIcon,
  BookOpenIcon,
  CurrencyDollarIcon
} from '@heroicons/react/24/outline';
import ProfileManagement from './ProfileManagement';
import ResumeUpload from './ResumeUpload';
import JobSearch from './JobSearch';
import ApplicationTracker from './ApplicationTracker';
import AptitudeTest from './AptitudeTest';
import CodingPractice from './CodingPractice';
import AIDashboard from './AIDashboard';
import ExamDashboard from './ExamDashboard';
import NotificationPanel from '../shared/NotificationPanel';
import LearningPage from './LearningPage';
import Offers from './Offers';
import CourseDetail from './CourseDetail';

const navigation = [
  { name: 'Overview', href: '/student/dashboard', icon: HomeIcon },
  { name: 'Profile', href: '/student/profile', icon: UserCircleIcon },
  { name: 'Resume', href: '/student/resume', icon: DocumentTextIcon },
  { name: 'Jobs', href: '/student/jobs', icon: BriefcaseIcon },
  { name: 'Applications', href: '/student/applications', icon: CalendarIcon },
  { name: 'Exams', href: '/student/exams', icon: AcademicCapIcon },
  { name: 'Learning', href: '/student/learning', icon: BookOpenIcon },
  { name: 'Offers', href: '/student/offers', icon: CurrencyDollarIcon },
  { name: 'AI Analytics', href: '/student/analytics', icon: ChartBarIcon },
  { name: 'Notifications', href: '/student/notifications', icon: BellIcon },
  { name: 'Settings', href: '/student/settings', icon: CogIcon },
];

const StudentDashboard = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });
  const [stats, setStats] = useState({
    applications: 0,
    interviews: 0,
    shortlisted: 0,
    aiScore: 0
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const response = await axios.get('/students/analytics');
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      {/* Sidebar */}
      <AnimatePresence>
        {(sidebarOpen || window.innerWidth >= 1024) && (
          <motion.div 
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ duration: 0.3 }}
            className={`fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-800 shadow-xl 
              ${window.innerWidth >= 1024 ? 'block' : sidebarOpen ? 'block' : 'hidden'}`}
          >
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-center h-16 bg-gradient-to-r from-blue-600 to-indigo-600">
                <h1 className="text-xl font-bold text-white">Placement Portal</h1>
              </div>
              
              <nav className="flex-1 mt-5 px-2 space-y-1">
                {navigation.map((item) => {
                  const isActive = location.pathname === item.href;
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={() => setSidebarOpen(false)}
                      className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-all duration-200
                        ${isActive 
                          ? 'bg-blue-50 dark:bg-blue-900/50 text-blue-700 dark:text-blue-200' 
                          : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50'}`}
                    >
                      <item.icon className={`mr-3 h-5 w-5 ${isActive ? 'text-blue-500' : 'text-gray-400'}`} />
                      {item.name}
                    </Link>
                  );
                })}
              </nav>
              
              <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                <button
                  onClick={logout}
                  className="flex items-center w-full px-2 py-2 text-sm font-medium text-red-600 dark:text-red-400 rounded-md hover:bg-red-50 dark:hover:bg-red-900/50 transition-all duration-200"
                >
                  <ArrowRightOnRectangleIcon className="mr-3 h-5 w-5" />
                  Logout
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className="lg:pl-64 flex flex-col flex-1">
        {/* Header */}
        <header className="bg-white dark:bg-gray-800 shadow-sm sticky top-0 z-40">
          <div className="px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 focus:outline-none"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              
              <div className="flex-1 ml-4">
                <h2 className="text-2xl font-semibold text-gray-800 dark:text-white">
                  Welcome back, {user?.email?.split('@')[0]}!
                </h2>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Track your placement journey and discover opportunities
                </p>
              </div>
              
              <div className="flex items-center space-x-3">
                <button
                  onClick={toggleDarkMode}
                  className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  {darkMode ? <SunIcon className="h-5 w-5" /> : <MoonIcon className="h-5 w-5" />}
                </button>
                
                <div className="relative">
                  <button className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg px-3 py-2 transition-colors">
                    <img
                      className="h-8 w-8 rounded-full ring-2 ring-blue-500"
                      src={`https://ui-avatars.com/api/?name=${user?.email}&background=3b82f6&color=fff&bold=true`}
                      alt="User avatar"
                    />
                    <span className="hidden md:inline text-sm font-medium">{user?.email?.split('@')[0]}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1">
          <div className="py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <Routes>
                <Route path="/" element={<StudentOverview stats={stats} />} />
                <Route path="/profile" element={<ProfileManagement />} />
                <Route path="/resume" element={<ResumeUpload />} />
                <Route path="/jobs" element={<JobSearch />} />
                <Route path="/applications" element={<ApplicationTracker />} />
                <Route path="/exams" element={<ExamDashboard />} />
                <Route path="/learning" element={<LearningPage />} />
                <Route path="/learning/course/:courseId" element={<CourseDetail />} />
                <Route path="/offers" element={<Offers />} />
                <Route path="/analytics" element={<AIDashboard />} />
                <Route path="/notifications" element={<NotificationPanel />} />
              </Routes>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

// Overview Component
const StudentOverview = ({ stats }) => {
  const [recentJobs, setRecentJobs] = useState([]);
  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
    fetchRecentJobs();
    fetchAIRecommendations();
  }, []);

  const fetchRecentJobs = async () => {
    try {
      const response = await axios.get('/students/jobs?page=0&size=5');
      setRecentJobs(response.data.content);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    }
  };

  const fetchAIRecommendations = async () => {
    try {
      const response = await axios.get('/students/ai-recommendations');
      setRecommendations(response.data);
    } catch (error) {
      console.error('Error fetching recommendations:', error);
    }
  };

  const statCards = [
    { title: 'Total Applications', value: stats.applications, icon: BriefcaseIcon, color: 'bg-blue-500', change: '+12%' },
    { title: 'Interviews', value: stats.interviews, icon: CalendarIcon, color: 'bg-green-500', change: '+5%' },
    { title: 'Shortlisted', value: stats.shortlisted, icon: UserCircleIcon, color: 'bg-yellow-500', change: '+8%' },
    { title: 'AI Resume Score', value: `${stats.aiScore}%`, icon: ChartBarIcon, color: 'bg-purple-500', change: stats.aiScore > 70 ? '+15%' : '-5%' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white dark:bg-gray-800 overflow-hidden shadow-lg rounded-xl hover:shadow-xl transition-shadow duration-300"
          >
            <div className="p-5">
              <div className="flex items-center">
                <div className={`flex-shrink-0 ${stat.color} rounded-lg p-3`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">
                      {stat.title}
                    </dt>
                    <dd className="text-2xl font-semibold text-gray-900 dark:text-white">
                      {stat.value}
                    </dd>
                    <dd className="text-xs text-green-600 dark:text-green-400 mt-1">
                      {stat.change} from last month
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* AI Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 w-2 h-6 rounded-full mr-3"></span>
            AI-Powered Recommendations
          </h3>
          <div className="space-y-4">
            {recommendations.map((rec, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-100 dark:border-blue-800"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="text-sm text-gray-700 dark:text-gray-300">{rec}</p>
                  </div>
                  <button className="ml-4 text-blue-600 hover:text-blue-700 text-sm font-medium">
                    Learn More →
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Recent Jobs */}
        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <span className="bg-gradient-to-r from-green-600 to-teal-600 w-2 h-6 rounded-full mr-3"></span>
            Recommended Jobs For You
          </h3>
          <div className="space-y-4">
            {recentJobs.map((job, idx) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-blue-300 dark:hover:border-blue-700 transition-all cursor-pointer"
                onClick={() => window.location.href = `/student/jobs/${job.id}`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 dark:text-white">{job.title}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{job.company?.name}</p>
                    <div className="flex items-center mt-2 space-x-3">
                      <span className="text-xs text-gray-500">{job.location}</span>
                      <span className="text-xs text-green-600 dark:text-green-400">
                        {job.salaryRangeMin} - {job.salaryRangeMax} LPA
                      </span>
                    </div>
                  </div>
                  <div className="ml-4">
                    <div className="px-2 py-1 bg-green-100 dark:bg-green-900/30 rounded-full">
                      <span className="text-xs font-semibold text-green-700 dark:text-green-300">
                        {Math.floor(Math.random() * 30 + 70)}% Match
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-4 text-center">
            <button 
              onClick={() => window.location.href = '/student/jobs'}
              className="text-blue-600 hover:text-blue-700 text-sm font-medium"
            >
              View all jobs →
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default StudentDashboard;