// frontend/src/components/recruiter/RecruiterDashboard.jsx
import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  HomeIcon, 
  BriefcaseIcon,
  UserGroupIcon,
  ChartBarIcon,
  DocumentTextIcon,
  CogIcon,
  ArrowRightOnRectangleIcon
} from '@heroicons/react/24/outline';
import { useAuth } from '../../context/AuthContext';

const navigation = [
  { name: 'Overview', href: '/recruiter/dashboard', icon: HomeIcon },
  { name: 'Post Job', href: '/recruiter/post-job', icon: BriefcaseIcon },
  { name: 'Candidates', href: '/recruiter/candidates', icon: UserGroupIcon },
  { name: 'Pipeline', href: '/recruiter/pipeline', icon: ChartBarIcon },
  { name: 'Applications', href: '/recruiter/applications', icon: DocumentTextIcon },
  { name: 'Settings', href: '/recruiter/settings', icon: CogIcon },
];

const RecruiterDashboard = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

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
              <div className="flex items-center justify-center h-16 bg-gradient-to-r from-green-600 to-teal-600">
                <h1 className="text-xl font-bold text-white">Recruiter Portal</h1>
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
                          ? 'bg-green-50 dark:bg-green-900/50 text-green-700 dark:text-green-200' 
                          : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50'}`}
                    >
                      <item.icon className={`mr-3 h-5 w-5 ${isActive ? 'text-green-500' : 'text-gray-400'}`} />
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
                  Welcome, Recruiter
                </h2>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="flex items-center space-x-2 text-gray-700 dark:text-gray-300">
                    <span className="text-sm font-medium">{user?.email?.split('@')[0]}</span>
                  </div>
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
                <Route path="/" element={<RecruiterOverview />} />
                <Route path="/post-job" element={<div className="text-center py-12">Post a Job</div>} />
                <Route path="/candidates" element={<div className="text-center py-12">Candidate Management</div>} />
                <Route path="/pipeline" element={<div className="text-center py-12">Hiring Pipeline</div>} />
                <Route path="/applications" element={<div className="text-center py-12">Applications</div>} />
                <Route path="/settings" element={<div className="text-center py-12">Settings</div>} />
              </Routes>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

// Overview Component
const RecruiterOverview = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { title: 'Active Jobs', value: '12', icon: BriefcaseIcon, color: 'bg-blue-500' },
          { title: 'Total Applications', value: '345', icon: DocumentTextIcon, color: 'bg-green-500' },
          { title: 'Shortlisted', value: '45', icon: UserGroupIcon, color: 'bg-purple-500' },
          { title: 'Interviews Scheduled', value: '23', icon: ChartBarIcon, color: 'bg-orange-500' },
        ].map((stat, index) => (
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
                  </dl>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Recruiter Dashboard Overview
        </h3>
        <p className="text-gray-600 dark:text-gray-400">
          Welcome to the recruiter dashboard. Use the sidebar to navigate to different sections.
        </p>
      </div>
    </motion.div>
  );
};

export default RecruiterDashboard;
