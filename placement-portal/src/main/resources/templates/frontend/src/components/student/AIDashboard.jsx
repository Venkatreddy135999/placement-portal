// frontend/src/components/student/AIDashboard.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { 
  ChartBarIcon,
  SparklesIcon,
  DocumentTextIcon,
  AcademicCapIcon
} from '@heroicons/react/24/outline';

const AIDashboard = () => {
  const [analytics, setAnalytics] = useState({
    resumeScore: 0,
    skillMatch: 0,
    interviewReadiness: 0,
    overallScore: 0
  });
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await axios.get('/students/analytics');
      setAnalytics(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching analytics:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const metrics = [
    { 
      title: 'Resume Score', 
      value: `${analytics.resumeScore}%`, 
      icon: DocumentTextIcon, 
      color: 'from-blue-500 to-blue-600',
      description: 'AI-powered resume analysis'
    },
    { 
      title: 'Skill Match', 
      value: `${analytics.skillMatch}%`, 
      icon: AcademicCapIcon, 
      color: 'from-green-500 to-green-600',
      description: 'Job-relevant skills assessment'
    },
    { 
      title: 'Interview Readiness', 
      value: `${analytics.interviewReadiness}%`, 
      icon: ChartBarIcon, 
      color: 'from-purple-500 to-purple-600',
      description: 'Preparedness evaluation'
    },
    { 
      title: 'Overall Score', 
      value: `${analytics.overallScore}%`, 
      icon: SparklesIcon, 
      color: 'from-indigo-500 to-indigo-600',
      description: 'Comprehensive placement readiness'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
          <SparklesIcon className="h-8 w-8 text-blue-600 mr-3" />
          AI Analytics Dashboard
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          AI-powered insights to boost your placement prospects
        </p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric, index) => (
          <motion.div
            key={metric.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white dark:bg-gray-800 overflow-hidden shadow-lg rounded-xl hover:shadow-xl transition-shadow duration-300"
          >
            <div className={`bg-gradient-to-r ${metric.color} p-4`}>
              <metric.icon className="h-8 w-8 text-white" />
            </div>
            <div className="p-5">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
                {metric.title}
              </h3>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                {metric.value}
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
                {metric.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* AI Recommendations Section */}
      <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
          <SparklesIcon className="h-6 w-6 text-blue-600 mr-2" />
          AI-Powered Recommendations
        </h3>
        <div className="space-y-4">
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-100 dark:border-blue-800">
            <h4 className="font-medium text-gray-900 dark:text-white mb-2">
              Improve Your Resume
            </h4>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              Add more quantifiable achievements and technical skills to increase your resume score.
            </p>
          </div>
          <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-100 dark:border-green-800">
            <h4 className="font-medium text-gray-900 dark:text-white mb-2">
              Focus on Key Skills
            </h4>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              Practice data structures, algorithms, and system design to improve your technical interview readiness.
            </p>
          </div>
          <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-100 dark:border-purple-800">
            <h4 className="font-medium text-gray-900 dark:text-white mb-2">
              Mock Interviews
            </h4>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              Schedule mock interviews to improve your communication and problem-solving skills.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default AIDashboard;
