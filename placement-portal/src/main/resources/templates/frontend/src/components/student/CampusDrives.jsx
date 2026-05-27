// frontend/src/components/student/CampusDrives.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { BuildingOfficeIcon, CalendarIcon, MapPinIcon, CurrencyDollarIcon, UserGroupIcon, CheckCircleIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const CampusDrives = () => {
  const [drives, setDrives] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchDrives();
  }, []);

  const fetchDrives = async () => {
    try {
      setLoading(true);
      // Simulate API call with mock data
      setTimeout(() => {
        setDrives([
          {
            id: 1,
            title: 'Google Campus Drive 2024',
            company: { name: 'Google', logoUrl: 'https://via.placeholder.com/50' },
            description: 'Google is hiring for Software Engineer, Data Scientist, and Product Manager roles. Great opportunity to work with cutting-edge technology.',
            driveDate: '2024-03-15',
            registrationDeadline: '2024-02-28',
            venue: 'Main Auditorium, Block A',
            eligibleDepartments: ['CSE', 'ISE', 'ECE'],
            eligibleBatches: ['2024', '2025'],
            minCgpa: 8.0,
            noOfRounds: 4,
            roundsDetails: ['Online Assessment', 'Technical Interview', 'Managerial Round', 'HR Interview'],
            packageOffered: '₹25-35 LPA',
            capacity: 200,
            currentRegistrations: 150,
            status: 'UPCOMING',
            contactPerson: 'John Doe',
            contactEmail: 'recruitment@google.com',
            contactPhone: '+91 9876543210'
          },
          {
            id: 2,
            title: 'Microsoft Campus Recruitment',
            company: { name: 'Microsoft', logoUrl: 'https://via.placeholder.com/50' },
            description: 'Microsoft is looking for talented engineers for their Azure and Office teams. Multiple positions available across different domains.',
            driveDate: '2024-03-20',
            registrationDeadline: '2024-03-05',
            venue: 'Seminar Hall, Block B',
            eligibleDepartments: ['CSE', 'ISE', 'ECE', 'EEE'],
            eligibleBatches: ['2024', '2025'],
            minCgpa: 7.5,
            noOfRounds: 3,
            roundsDetails: ['Online Test', 'Technical Interview', 'HR Interview'],
            packageOffered: '₹20-30 LPA',
            capacity: 150,
            currentRegistrations: 100,
            status: 'UPCOMING',
            contactPerson: 'Jane Smith',
            contactEmail: 'careers@microsoft.com',
            contactPhone: '+91 9876543211'
          },
          {
            id: 3,
            title: 'Amazon Hiring Drive',
            company: { name: 'Amazon', logoUrl: 'https://via.placeholder.com/50' },
            description: 'Amazon is hiring for SDE-I and SDE-II positions. Work on AWS, Prime, and other high-impact products.',
            driveDate: '2024-04-01',
            registrationDeadline: '2024-03-15',
            venue: 'Conference Room, Admin Block',
            eligibleDepartments: ['CSE', 'ISE'],
            eligibleBatches: ['2024'],
            minCgpa: 8.5,
            noOfRounds: 5,
            roundsDetails: ['Online Assessment', 'Coding Round', 'System Design', 'Technical Interview', 'Bar Raiser'],
            packageOffered: '₹30-45 LPA',
            capacity: 100,
            currentRegistrations: 80,
            status: 'UPCOMING',
            contactPerson: 'Mike Johnson',
            contactEmail: 'hiring@amazon.com',
            contactPhone: '+91 9876543212'
          },
          {
            id: 4,
            title: 'Flipkart Campus Drive',
            company: { name: 'Flipkart', logoUrl: 'https://via.placeholder.com/50' },
            description: 'Flipkart is hiring for mobile development, backend, and data engineering roles. Join the e-commerce revolution.',
            driveDate: '2024-04-10',
            registrationDeadline: '2024-03-25',
            venue: 'Tech Hub, Block C',
            eligibleDepartments: ['CSE', 'ISE', 'ECE'],
            eligibleBatches: ['2024', '2025'],
            minCgpa: 7.0,
            noOfRounds: 4,
            roundsDetails: ['Online Test', 'Coding Round', 'Technical Interview', 'HR Interview'],
            packageOffered: '₹18-28 LPA',
            capacity: 120,
            currentRegistrations: 90,
            status: 'UPCOMING',
            contactPerson: 'Sarah Williams',
            contactEmail: 'campus@flipkart.com',
            contactPhone: '+91 9876543213'
          }
        ]);
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Error fetching drives:', error);
      toast.error('Failed to load campus drives');
      setLoading(false);
    }
  };

  const handleRegister = async (driveId) => {
    try {
      const drive = drives.find(d => d.id === driveId);
      if (drive) {
        if (drive.currentRegistrations < drive.capacity) {
          toast.success(`Successfully registered for ${drive.title}`);
          setDrives(drives.map(d => 
            d.id === driveId ? { ...d, currentRegistrations: d.currentRegistrations + 1 } : d
          ));
        } else {
          toast.error('This drive is fully booked');
        }
      }
    } catch (error) {
      console.error('Error registering for drive:', error);
      toast.error('Failed to register for drive');
    }
  };

  const getDaysRemaining = (deadline) => {
    const deadlineDate = new Date(deadline);
    const today = new Date();
    const diffTime = deadlineDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6">
        <div className="flex items-center mb-6">
          <BuildingOfficeIcon className="h-8 w-8 text-blue-600 mr-3" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Campus Drives</h2>
        </div>

        {loading ? (
          <div className="text-center py-12">Loading campus drives...</div>
        ) : drives.length === 0 ? (
          <div className="text-center py-12 text-gray-600 dark:text-gray-400">
            No campus drives scheduled
          </div>
        ) : (
          <div className="space-y-6">
            {drives.map((drive) => (
              <motion.div
                key={drive.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:border-blue-300 dark:hover:border-blue-700 transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start">
                    <div className="h-16 w-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center text-white text-2xl font-bold mr-4">
                      {drive.company.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">{drive.title}</h3>
                      <p className="text-gray-600 dark:text-gray-400">{drive.company.name}</p>
                    </div>
                  </div>
                  <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-full text-sm font-medium">
                    {drive.status}
                  </span>
                </div>

                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {drive.description}
                </p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div className="flex items-center">
                    <CalendarIcon className="h-5 w-5 text-blue-600 mr-2" />
                    <div>
                      <p className="text-xs text-gray-600 dark:text-gray-400">Drive Date</p>
                      <p className="font-semibold text-gray-900 dark:text-white">{new Date(drive.driveDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <MapPinIcon className="h-5 w-5 text-blue-600 mr-2" />
                    <div>
                      <p className="text-xs text-gray-600 dark:text-gray-400">Venue</p>
                      <p className="font-semibold text-gray-900 dark:text-white">{drive.venue}</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <CurrencyDollarIcon className="h-5 w-5 text-green-600 mr-2" />
                    <div>
                      <p className="text-xs text-gray-600 dark:text-gray-400">Package</p>
                      <p className="font-semibold text-gray-900 dark:text-white">{drive.packageOffered}</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <UserGroupIcon className="h-5 w-5 text-purple-600 mr-2" />
                    <div>
                      <p className="text-xs text-gray-600 dark:text-gray-400">Registrations</p>
                      <p className="font-semibold text-gray-900 dark:text-white">{drive.currentRegistrations}/{drive.capacity}</p>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Selection Rounds:</p>
                  <div className="flex flex-wrap gap-2">
                    {drive.roundsDetails.map((round, idx) => (
                      <span key={idx} className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-sm">
                        {round}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-4 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">Registration Deadline</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {new Date(drive.registrationDeadline).toLocaleDateString()} ({getDaysRemaining(drive.registrationDeadline)} days remaining)
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">Min CGPA</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{drive.minCgpa}</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  {drive.currentRegistrations < drive.capacity ? (
                    <button
                      onClick={() => handleRegister(drive.id)}
                      className="flex-1 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                    >
                      Register Now
                    </button>
                  ) : (
                    <button
                      disabled
                      className="flex-1 py-2 bg-gray-400 text-white rounded-lg cursor-not-allowed font-medium"
                    >
                      Registration Full
                    </button>
                  )}
                  <button
                    className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    View Details
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default CampusDrives;
