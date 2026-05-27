// frontend/src/components/student/TrainingPrograms.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { AcademicCapIcon, MagnifyingGlassIcon, ClockIcon, CurrencyDollarIcon, UserGroupIcon, PlayIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const TrainingPrograms = () => {
  const [trainings, setTrainings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  useEffect(() => {
    fetchTrainings();
  }, []);

  const fetchTrainings = async () => {
    try {
      setLoading(true);
      // Simulate API call with mock data
      setTimeout(() => {
        setTrainings([
          {
            id: 1,
            title: 'Full Stack Web Development',
            providerName: 'Coursera',
            description: 'Comprehensive full-stack development course covering React, Node.js, MongoDB, and deployment strategies.',
            skillsCovered: ['React', 'Node.js', 'MongoDB', 'JavaScript', 'Git'],
            trainingType: 'ONLINE',
            difficultyLevel: 'INTERMEDIATE',
            durationHours: 40,
            startDate: '2024-02-01',
            endDate: '2024-03-15',
            enrollmentDeadline: '2024-01-31',
            capacity: 100,
            currentEnrollments: 75,
            isFree: false,
            price: 5000,
            courseUrl: 'https://coursera.com/fullstack',
            thumbnailUrl: 'https://via.placeholder.com/400x200',
            status: 'PUBLISHED'
          },
          {
            id: 2,
            title: 'Data Science with Python',
            providerName: 'Udemy',
            description: 'Learn data science fundamentals including Python, pandas, numpy, matplotlib, and machine learning basics.',
            skillsCovered: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Machine Learning'],
            trainingType: 'ONLINE',
            difficultyLevel: 'BEGINNER',
            durationHours: 35,
            startDate: '2024-02-05',
            endDate: '2024-03-20',
            enrollmentDeadline: '2024-02-04',
            capacity: 150,
            currentEnrollments: 120,
            isFree: true,
            price: 0,
            courseUrl: 'https://udemy.com/datascience',
            thumbnailUrl: 'https://via.placeholder.com/400x200',
            status: 'PUBLISHED'
          },
          {
            id: 3,
            title: 'Cloud Computing Fundamentals',
            providerName: 'AWS',
            description: 'Introduction to cloud computing with AWS. Learn EC2, S3, Lambda, and other core AWS services.',
            skillsCovered: ['AWS', 'EC2', 'S3', 'Lambda', 'Cloud Computing'],
            trainingType: 'ONLINE',
            difficultyLevel: 'BEGINNER',
            durationHours: 25,
            startDate: '2024-02-10',
            endDate: '2024-03-10',
            enrollmentDeadline: '2024-02-09',
            capacity: 200,
            currentEnrollments: 150,
            isFree: true,
            price: 0,
            courseUrl: 'https://aws.training/cloud',
            thumbnailUrl: 'https://via.placeholder.com/400x200',
            status: 'PUBLISHED'
          },
          {
            id: 4,
            title: 'Advanced React Patterns',
            providerName: 'Frontend Masters',
            description: 'Deep dive into advanced React patterns, hooks, performance optimization, and state management.',
            skillsCovered: ['React', 'Hooks', 'Redux', 'Performance', 'State Management'],
            trainingType: 'ONLINE',
            difficultyLevel: 'ADVANCED',
            durationHours: 30,
            startDate: '2024-02-15',
            endDate: '2024-03-25',
            enrollmentDeadline: '2024-02-14',
            capacity: 80,
            currentEnrollments: 60,
            isFree: false,
            price: 8000,
            courseUrl: 'https://frontendmasters.com/react',
            thumbnailUrl: 'https://via.placeholder.com/400x200',
            status: 'PUBLISHED'
          },
          {
            id: 5,
            title: 'Machine Learning Engineering',
            providerName: 'Google',
            description: 'Learn ML engineering best practices, model deployment, MLOps, and production ML systems.',
            skillsCovered: ['Machine Learning', 'MLOps', 'TensorFlow', 'Deployment', 'Python'],
            trainingType: 'HYBRID',
            difficultyLevel: 'ADVANCED',
            durationHours: 50,
            startDate: '2024-02-20',
            endDate: '2024-04-10',
            enrollmentDeadline: '2024-02-19',
            capacity: 50,
            currentEnrollments: 35,
            isFree: false,
            price: 12000,
            courseUrl: 'https://google.ai/mle',
            thumbnailUrl: 'https://via.placeholder.com/400x200',
            status: 'PUBLISHED'
          },
          {
            id: 6,
            title: 'Cybersecurity Basics',
            providerName: 'Cisco',
            description: 'Introduction to cybersecurity concepts, network security, ethical hacking, and security best practices.',
            skillsCovered: ['Cybersecurity', 'Network Security', 'Ethical Hacking', 'Security'],
            trainingType: 'ONLINE',
            difficultyLevel: 'BEGINNER',
            durationHours: 20,
            startDate: '2024-02-25',
            endDate: '2024-03-15',
            enrollmentDeadline: '2024-02-24',
            capacity: 120,
            currentEnrollments: 90,
            isFree: true,
            price: 0,
            courseUrl: 'https://cisco.training/security',
            thumbnailUrl: 'https://via.placeholder.com/400x200',
            status: 'PUBLISHED'
          }
        ]);
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Error fetching trainings:', error);
      toast.error('Failed to load training programs');
      setLoading(false);
    }
  };

  const handleEnroll = async (trainingId) => {
    try {
      const training = trainings.find(t => t.id === trainingId);
      if (training) {
        if (training.currentEnrollments < training.capacity) {
          toast.success(`Successfully enrolled in ${training.title}`);
          setTrainings(trainings.map(t => 
            t.id === trainingId ? { ...t, currentEnrollments: t.currentEnrollments + 1 } : t
          ));
        } else {
          toast.error('This training is fully booked');
        }
      }
    } catch (error) {
      console.error('Error enrolling in training:', error);
      toast.error('Failed to enroll in training');
    }
  };

  const filteredTrainings = trainings.filter(training => {
    const matchesSearch = training.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         training.providerName?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' || 
                         (filterType === 'free' && training.isFree) ||
                         (filterType === 'paid' && !training.isFree);
    return matchesSearch && matchesFilter;
  });

  const getDifficultyColor = (level) => {
    switch (level) {
      case 'BEGINNER': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300';
      case 'INTERMEDIATE': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300';
      case 'ADVANCED': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300';
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-300';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6">
        <div className="flex items-center mb-6">
          <AcademicCapIcon className="h-8 w-8 text-blue-600 mr-3" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Training Programs</h2>
        </div>

        <div className="mb-6 flex gap-4">
          <div className="flex-1 relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search training programs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All</option>
            <option value="free">Free</option>
            <option value="paid">Paid</option>
          </select>
        </div>

        {loading ? (
          <div className="text-center py-12">Loading training programs...</div>
        ) : filteredTrainings.length === 0 ? (
          <div className="text-center py-12 text-gray-600 dark:text-gray-400">
            No training programs found
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTrainings.map((training) => (
              <motion.div
                key={training.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden hover:border-blue-300 dark:hover:border-blue-700 transition-all"
              >
                <div className="h-40 bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                  <AcademicCapIcon className="h-16 w-16 text-white" />
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white line-clamp-1">
                      {training.title}
                    </h3>
                    <span className={`px-2 py-1 rounded text-xs ${getDifficultyColor(training.difficultyLevel)}`}>
                      {training.difficultyLevel}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                    {training.providerName}
                  </p>
                  <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400 mb-3">
                    <div className="flex items-center">
                      <ClockIcon className="h-4 w-4 mr-1" />
                      {training.durationHours}h
                    </div>
                    <div className="flex items-center">
                      <UserGroupIcon className="h-4 w-4 mr-1" />
                      {training.currentEnrollments}/{training.capacity}
                    </div>
                  </div>
                  <div className="flex items-center justify-between mb-3">
                    <span className={`font-semibold ${training.isFree ? 'text-green-600' : 'text-blue-600'}`}>
                      {training.isFree ? 'Free' : `₹${training.price}`}
                    </span>
                    <span className="text-xs text-gray-500">
                      Deadline: {new Date(training.enrollmentDeadline).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => window.open(training.courseUrl, '_blank')}
                      className="flex-1 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors text-sm flex items-center justify-center"
                    >
                      <PlayIcon className="h-4 w-4 mr-1" />
                      Preview
                    </button>
                    <button
                      onClick={() => handleEnroll(training.id)}
                      disabled={training.currentEnrollments >= training.capacity}
                      className="flex-1 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {training.currentEnrollments >= training.capacity ? 'Full' : 'Enroll'}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default TrainingPrograms;
