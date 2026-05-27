// frontend/src/components/student/Events.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { CalendarIcon, MapPinIcon, UserGroupIcon, CurrencyDollarIcon, ClockIcon, VideoCameraIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filterType, setFilterType] = useState('all');

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      // Simulate API call with mock data
      setTimeout(() => {
        setEvents([
          {
            id: 1,
            title: 'Career Fair 2024',
            description: 'Annual career fair with 50+ companies participating. Network with recruiters and explore job opportunities.',
            eventType: 'CAREER_FAIR',
            eventDate: '2024-03-01T09:00:00',
            endDate: '2024-03-01T17:00:00',
            registrationDeadline: '2024-02-25T23:59:59',
            venue: 'Main Campus, Auditorium',
            isOnline: false,
            meetingLink: null,
            organizerName: 'Placement Cell',
            organizerEmail: 'placement@college.edu',
            organizerPhone: '+91 9876543210',
            targetAudience: ['All Students'],
            maxParticipants: 500,
            currentParticipants: 350,
            isFree: true,
            registrationFee: 0,
            bannerUrl: 'https://via.placeholder.com/800x400',
            agenda: ['Registration', 'Company Presentations', 'Networking', 'Interviews'],
            speakers: ['Industry Leaders', 'HR Managers'],
            status: 'UPCOMING'
          },
          {
            id: 2,
            title: 'Web Development Workshop',
            description: 'Hands-on workshop on modern web development with React and Node.js. Build a full-stack application in one day.',
            eventType: 'WORKSHOP',
            eventDate: '2024-02-20T10:00:00',
            endDate: '2024-02-20T18:00:00',
            registrationDeadline: '2024-02-18T23:59:59',
            venue: 'Lab 3, Computer Science Block',
            isOnline: false,
            meetingLink: null,
            organizerName: 'Web Dev Club',
            organizerEmail: 'webdev@college.edu',
            organizerPhone: '+91 9876543211',
            targetAudience: ['CSE', 'ISE Students'],
            maxParticipants: 50,
            currentParticipants: 40,
            isFree: true,
            registrationFee: 0,
            bannerUrl: 'https://via.placeholder.com/800x400',
            agenda: ['Introduction', 'React Basics', 'Node.js Backend', 'Project Work'],
            speakers: ['Senior Developers'],
            status: 'UPCOMING'
          },
          {
            id: 3,
            title: 'AI/ML Webinar by Google',
            description: 'Learn about the latest trends in AI and Machine Learning from Google engineers. Q&A session included.',
            eventType: 'WEBINAR',
            eventDate: '2024-02-25T14:00:00',
            endDate: '2024-02-25T16:00:00',
            registrationDeadline: '2024-02-24T23:59:59',
            venue: null,
            isOnline: true,
            meetingLink: 'https://meet.google.com/abc-defg-hij',
            organizerName: 'Google',
            organizerEmail: 'events@google.com',
            organizerPhone: null,
            targetAudience: ['All Students'],
            maxParticipants: 1000,
            currentParticipants: 750,
            isFree: true,
            registrationFee: 0,
            bannerUrl: 'https://via.placeholder.com/800x400',
            agenda: ['AI Trends', 'ML Applications', 'Career Opportunities', 'Q&A'],
            speakers: ['Google Engineers'],
            status: 'UPCOMING'
          },
          {
            id: 4,
            title: 'Hackathon 2024',
            description: '24-hour hackathon to solve real-world problems. Win prizes and get internship opportunities.',
            eventType: 'HACKATHON',
            eventDate: '2024-03-10T09:00:00',
            endDate: '2024-03-11T09:00:00',
            registrationDeadline: '2024-03-05T23:59:59',
            venue: 'Innovation Hub',
            isOnline: false,
            meetingLink: null,
            organizerName: 'Tech Club',
            organizerEmail: 'hackathon@college.edu',
            organizerPhone: '+91 9876543212',
            targetAudience: ['Engineering Students'],
            maxParticipants: 200,
            currentParticipants: 150,
            isFree: true,
            registrationFee: 0,
            bannerUrl: 'https://via.placeholder.com/800x400',
            agenda: ['Kickoff', 'Hacking', 'Presentations', 'Awards'],
            speakers: ['Tech Experts', 'Judges'],
            status: 'UPCOMING'
          },
          {
            id: 5,
            title: 'Alumni Meet 2024',
            description: 'Annual alumni meet to network with successful alumni and learn from their experiences.',
            eventType: 'ALUMNI_MEET',
            eventDate: '2024-04-15T10:00:00',
            endDate: '2024-04-15T17:00:00',
            registrationDeadline: '2024-04-10T23:59:59',
            venue: 'Convention Center',
            isOnline: false,
            meetingLink: null,
            organizerName: 'Alumni Association',
            organizerEmail: 'alumni@college.edu',
            organizerPhone: '+91 9876543213',
            targetAudience: ['All Students', 'Alumni'],
            maxParticipants: 300,
            currentParticipants: 200,
            isFree: true,
            registrationFee: 0,
            bannerUrl: 'https://via.placeholder.com/800x400',
            agenda: ['Welcome', 'Alumni Talks', 'Networking', 'Dinner'],
            speakers: ['Successful Alumni'],
            status: 'UPCOMING'
          },
          {
            id: 6,
            title: 'Mock Interview Session',
            description: 'Practice your interview skills with industry professionals. Get feedback and improve your chances.',
            eventType: 'TRAINING_SESSION',
            eventDate: '2024-02-28T14:00:00',
            endDate: '2024-02-28T18:00:00',
            registrationDeadline: '2024-02-26T23:59:59',
            venue: 'Interview Room, Placement Cell',
            isOnline: false,
            meetingLink: null,
            organizerName: 'Placement Cell',
            organizerEmail: 'placement@college.edu',
            organizerPhone: '+91 9876543210',
            targetAudience: ['Final Year Students'],
            maxParticipants: 30,
            currentParticipants: 25,
            isFree: true,
            registrationFee: 0,
            bannerUrl: 'https://via.placeholder.com/800x400',
            agenda: ['Introduction', 'Mock Interviews', 'Feedback', 'Tips'],
            speakers: ['HR Professionals'],
            status: 'UPCOMING'
          }
        ]);
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Error fetching events:', error);
      toast.error('Failed to load events');
      setLoading(false);
    }
  };

  const handleRegister = async (eventId) => {
    try {
      const event = events.find(e => e.id === eventId);
      if (event) {
        if (event.currentParticipants < event.maxParticipants) {
          toast.success(`Successfully registered for ${event.title}`);
          setEvents(events.map(e => 
            e.id === eventId ? { ...e, currentParticipants: e.currentParticipants + 1 } : e
          ));
        } else {
          toast.error('This event is fully booked');
        }
      }
    } catch (error) {
      console.error('Error registering for event:', error);
      toast.error('Failed to register for event');
    }
  };

  const filteredEvents = events.filter(event => {
    if (filterType === 'all') return true;
    return event.eventType === filterType;
  });

  const getEventTypeColor = (type) => {
    const colors = {
      'WORKSHOP': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
      'WEBINAR': 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300',
      'CAREER_FAIR': 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300',
      'HACKATHON': 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300',
      'ALUMNI_MEET': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300',
      'TRAINING_SESSION': 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300',
      'GUEST_LECTURE': 'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300'
    };
    return colors[type] || 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-300';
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
          <CalendarIcon className="h-8 w-8 text-blue-600 mr-3" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Events</h2>
        </div>

        <div className="mb-6 flex gap-2 flex-wrap">
          {['all', 'WORKSHOP', 'WEBINAR', 'CAREER_FAIR', 'HACKATHON', 'ALUMNI_MEET', 'TRAINING_SESSION'].map(type => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`px-3 py-1 rounded-full text-sm ${filterType === type ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'}`}
            >
              {type.replace('_', ' ')}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-12">Loading events...</div>
        ) : filteredEvents.length === 0 ? (
          <div className="text-center py-12 text-gray-600 dark:text-gray-400">
            No events found
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredEvents.map((event) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden hover:border-blue-300 dark:hover:border-blue-700 transition-all"
              >
                <div className="h-40 bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                  <CalendarIcon className="h-16 w-16 text-white" />
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className={`px-2 py-1 rounded text-xs ${getEventTypeColor(event.eventType)}`}>
                      {event.eventType.replace('_', ' ')}
                    </span>
                    <span className="text-xs text-gray-500">
                      {getDaysRemaining(event.registrationDeadline)} days left
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {event.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
                    {event.description}
                  </p>
                  <div className="space-y-2 mb-3">
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                      <ClockIcon className="h-4 w-4 mr-2" />
                      {new Date(event.eventDate).toLocaleString()}
                    </div>
                    {event.isOnline ? (
                      <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                        <VideoCameraIcon className="h-4 w-4 mr-2" />
                        Online Event
                      </div>
                    ) : (
                      <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                        <MapPinIcon className="h-4 w-4 mr-2" />
                        {event.venue}
                      </div>
                    )}
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                      <UserGroupIcon className="h-4 w-4 mr-2" />
                      {event.currentParticipants}/{event.maxParticipants}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {event.currentParticipants < event.maxParticipants ? (
                      <button
                        onClick={() => handleRegister(event.id)}
                        className="flex-1 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                      >
                        Register
                      </button>
                    ) : (
                      <button
                        disabled
                        className="flex-1 py-2 bg-gray-400 text-white rounded-lg cursor-not-allowed text-sm"
                      >
                        Full
                      </button>
                    )}
                    {event.isOnline && event.meetingLink && (
                      <button
                        onClick={() => window.open(event.meetingLink, '_blank')}
                        className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors text-sm"
                      >
                        Join
                      </button>
                    )}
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

export default Events;
