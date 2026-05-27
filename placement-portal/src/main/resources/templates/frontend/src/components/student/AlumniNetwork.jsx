// frontend/src/components/student/AlumniNetwork.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { UserGroupIcon, BriefcaseIcon, MapPinIcon, AcademicCapIcon, CheckCircleIcon, ChatBubbleLeftRightIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const AlumniNetwork = () => {
  const [alumni, setAlumni] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchAlumni();
  }, []);

  const fetchAlumni = async () => {
    try {
      setLoading(true);
      // Simulate API call with mock data
      setTimeout(() => {
        setAlumni([
          {
            id: 1,
            fullName: 'Rahul Sharma',
            graduationYear: 2020,
            currentCompany: 'Google',
            currentPosition: 'Software Engineer',
            currentLocation: 'Bangalore, India',
            linkedinUrl: 'https://linkedin.com/in/rahul',
            industry: 'Technology',
            yearsOfExperience: 4,
            isMentor: true,
            mentorshipAreas: ['Software Development', 'System Design', 'Career Guidance'],
            isAvailableForReferral: true,
            willingToConductMockInterviews: true,
            bio: 'Passionate about building scalable systems and helping students kickstart their careers.',
            profilePictureUrl: 'https://via.placeholder.com/100',
            isVerified: true
          },
          {
            id: 2,
            fullName: 'Priya Patel',
            graduationYear: 2019,
            currentCompany: 'Microsoft',
            currentPosition: 'Product Manager',
            currentLocation: 'Hyderabad, India',
            linkedinUrl: 'https://linkedin.com/in/priya',
            industry: 'Technology',
            yearsOfExperience: 5,
            isMentor: true,
            mentorshipAreas: ['Product Management', 'Agile', 'Leadership'],
            isAvailableForReferral: true,
            willingToConductMockInterviews: false,
            bio: 'Experienced product manager with expertise in SaaS products and user experience.',
            profilePictureUrl: 'https://via.placeholder.com/100',
            isVerified: true
          },
          {
            id: 3,
            fullName: 'Amit Kumar',
            graduationYear: 2021,
            currentCompany: 'Amazon',
            currentPosition: 'Data Scientist',
            currentLocation: 'Mumbai, India',
            linkedinUrl: 'https://linkedin.com/in/amit',
            industry: 'Data Science',
            yearsOfExperience: 3,
            isMentor: true,
            mentorshipAreas: ['Machine Learning', 'Data Analysis', 'Python'],
            isAvailableForReferral: true,
            willingToConductMockInterviews: true,
            bio: 'Data scientist specializing in ML and deep learning. Love mentoring students.',
            profilePictureUrl: 'https://via.placeholder.com/100',
            isVerified: true
          },
          {
            id: 4,
            fullName: 'Sneha Reddy',
            graduationYear: 2020,
            currentCompany: 'Flipkart',
            currentPosition: 'Mobile Developer',
            currentLocation: 'Bangalore, India',
            linkedinUrl: 'https://linkedin.com/in/sneha',
            industry: 'Technology',
            yearsOfExperience: 4,
            isMentor: false,
            mentorshipAreas: [],
            isAvailableForReferral: true,
            willingToConductMockInterviews: false,
            bio: 'Building mobile apps that impact millions of users.',
            profilePictureUrl: 'https://via.placeholder.com/100',
            isVerified: true
          },
          {
            id: 5,
            fullName: 'Vikram Singh',
            graduationYear: 2018,
            currentCompany: 'Uber',
            currentPosition: 'Backend Engineer',
            currentLocation: 'Delhi, India',
            linkedinUrl: 'https://linkedin.com/in/vikram',
            industry: 'Technology',
            yearsOfExperience: 6,
            isMentor: true,
            mentorshipAreas: ['Backend Development', 'System Architecture', 'Microservices'],
            isAvailableForReferral: true,
            willingToConductMockInterviews: true,
            bio: 'Expert in building distributed systems and high-scale applications.',
            profilePictureUrl: 'https://via.placeholder.com/100',
            isVerified: true
          },
          {
            id: 6,
            fullName: 'Neha Gupta',
            graduationYear: 2021,
            currentCompany: 'Adobe',
            currentPosition: 'UX Designer',
            currentLocation: 'Pune, India',
            linkedinUrl: 'https://linkedin.com/in/neha',
            industry: 'Design',
            yearsOfExperience: 3,
            isMentor: true,
            mentorshipAreas: ['UI/UX Design', 'User Research', 'Design Systems'],
            isAvailableForReferral: false,
            willingToConductMockInterviews: false,
            bio: 'Creating intuitive and beautiful user experiences.',
            profilePictureUrl: 'https://via.placeholder.com/100',
            isVerified: true
          }
        ]);
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Error fetching alumni:', error);
      toast.error('Failed to load alumni network');
      setLoading(false);
    }
  };

  const handleConnect = async (alumniId) => {
    try {
      toast.success('Connection request sent successfully');
    } catch (error) {
      console.error('Error sending connection request:', error);
      toast.error('Failed to send connection request');
    }
  };

  const filteredAlumni = alumni.filter(alum => {
    if (filter === 'all') return alum.isVerified;
    if (filter === 'mentors') return alum.isMentor && alum.isVerified;
    if (filter === 'referral') return alum.isAvailableForReferral && alum.isVerified;
    return alum.isVerified;
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6">
        <div className="flex items-center mb-6">
          <UserGroupIcon className="h-8 w-8 text-blue-600 mr-3" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Alumni Network</h2>
        </div>

        <div className="mb-6 flex gap-4">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg ${filter === 'all' ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'}`}
          >
            All Alumni
          </button>
          <button
            onClick={() => setFilter('mentors')}
            className={`px-4 py-2 rounded-lg ${filter === 'mentors' ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'}`}
          >
            Mentors
          </button>
          <button
            onClick={() => setFilter('referral')}
            className={`px-4 py-2 rounded-lg ${filter === 'referral' ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'}`}
          >
            Available for Referral
          </button>
        </div>

        {loading ? (
          <div className="text-center py-12">Loading alumni network...</div>
        ) : filteredAlumni.length === 0 ? (
          <div className="text-center py-12 text-gray-600 dark:text-gray-400">
            No alumni found
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAlumni.map((alum) => (
              <motion.div
                key={alum.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:border-blue-300 dark:hover:border-blue-700 transition-all"
              >
                <div className="flex items-start mb-4">
                  <div className="h-16 w-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-xl font-bold mr-4">
                    {alum.fullName.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{alum.fullName}</h3>
                      {alum.isVerified && (
                        <CheckCircleIcon className="h-5 w-5 text-blue-600 ml-2" />
                      )}
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{alum.currentPosition}</p>
                    <p className="text-sm text-blue-600 dark:text-blue-400">{alum.currentCompany}</p>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                    <AcademicCapIcon className="h-4 w-4 mr-2" />
                    Class of {alum.graduationYear}
                  </div>
                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                    <MapPinIcon className="h-4 w-4 mr-2" />
                    {alum.currentLocation}
                  </div>
                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                    <BriefcaseIcon className="h-4 w-4 mr-2" />
                    {alum.yearsOfExperience} years experience
                  </div>
                </div>

                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                  {alum.bio}
                </p>

                {alum.isMentor && alum.mentorshipAreas.length > 0 && (
                  <div className="mb-4">
                    <p className="text-xs font-semibold text-gray-900 dark:text-white mb-1">Mentorship Areas:</p>
                    <div className="flex flex-wrap gap-1">
                      {alum.mentorshipAreas.slice(0, 2).map((area, idx) => (
                        <span key={idx} className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded text-xs">
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex gap-2">
                  <button
                    onClick={() => handleConnect(alum.id)}
                    className="flex-1 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm flex items-center justify-center"
                  >
                    <ChatBubbleLeftRightIcon className="h-4 w-4 mr-1" />
                    Connect
                  </button>
                  {alum.linkedinUrl && (
                    <button
                      onClick={() => window.open(alum.linkedinUrl, '_blank')}
                      className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors text-sm"
                    >
                      LinkedIn
                    </button>
                  )}
                </div>

                {alum.isAvailableForReferral && (
                  <div className="mt-3 p-2 bg-green-50 dark:bg-green-900/20 rounded text-xs text-green-700 dark:text-green-300 flex items-center">
                    <CheckCircleIcon className="h-4 w-4 mr-1" />
                    Available for referral
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default AlumniNetwork;
