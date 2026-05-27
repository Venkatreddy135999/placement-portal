// frontend/src/components/student/CourseDetail.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeftIcon,
  PlayIcon,
  BookOpenIcon,
  ClockIcon,
  UserIcon,
  CheckCircleIcon,
  LockClosedIcon
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const CourseDetail = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [currentLesson, setCurrentLesson] = useState(0);
  const [completedLessons, setCompletedLessons] = useState([]);

  // Sample course data - in a real app, this would come from an API
  const courses = {
    1: {
      id: 1,
      title: 'Data Structures and Algorithms',
      instructor: 'Dr. John Smith',
      duration: '12 hours',
      students: 15420,
      rating: 4.8,
      description: 'Master the fundamentals of data structures and algorithms essential for technical interviews and software development.',
      lessons: [
        { id: 1, title: 'Introduction to Arrays', duration: '45 min', completed: false },
        { id: 2, title: 'Linked Lists Implementation', duration: '50 min', completed: false },
        { id: 3, title: 'Stacks and Queues', duration: '40 min', completed: false },
        { id: 4, title: 'Binary Trees', duration: '55 min', completed: false },
        { id: 5, title: 'Graph Algorithms', duration: '60 min', completed: false },
        { id: 6, title: 'Sorting Algorithms', duration: '45 min', completed: false },
        { id: 7, title: 'Searching Algorithms', duration: '35 min', completed: false },
        { id: 8, title: 'Dynamic Programming', duration: '70 min', completed: false }
      ]
    },
    2: {
      id: 2,
      title: 'Full Stack Web Development',
      instructor: 'Prof. Sarah Johnson',
      duration: '20 hours',
      students: 28500,
      rating: 4.9,
      description: 'Build modern web applications from scratch using React, Node.js, and MongoDB.',
      lessons: [
        { id: 1, title: 'HTML & CSS Fundamentals', duration: '60 min', completed: false },
        { id: 2, title: 'JavaScript ES6+', duration: '75 min', completed: false },
        { id: 3, title: 'React Basics', duration: '90 min', completed: false },
        { id: 4, title: 'State Management with Redux', duration: '80 min', completed: false },
        { id: 5, title: 'Node.js and Express', duration: '85 min', completed: false },
        { id: 6, title: 'MongoDB Database', duration: '70 min', completed: false },
        { id: 7, title: 'RESTful APIs', duration: '65 min', completed: false },
        { id: 8, title: 'Authentication & Security', duration: '75 min', completed: false },
        { id: 9, title: 'Deployment', duration: '50 min', completed: false },
        { id: 10, title: 'Building a Full Stack App', duration: '120 min', completed: false }
      ]
    },
    3: {
      id: 3,
      title: 'System Design Fundamentals',
      instructor: 'Eng. Michael Chen',
      duration: '15 hours',
      students: 12300,
      rating: 4.7,
      description: 'Learn to design scalable and reliable systems for large-scale applications.',
      lessons: [
        { id: 1, title: 'System Design Overview', duration: '40 min', completed: false },
        { id: 2, title: 'Load Balancing', duration: '50 min', completed: false },
        { id: 3, title: 'Caching Strategies', duration: '45 min', completed: false },
        { id: 4, title: 'Database Sharding', duration: '55 min', completed: false },
        { id: 5, title: 'Message Queues', duration: '50 min', completed: false },
        { id: 6, title: 'Microservices Architecture', duration: '60 min', completed: false },
        { id: 7, title: 'API Design Principles', duration: '45 min', completed: false },
        { id: 8, title: 'Case Studies', duration: '70 min', completed: false }
      ]
    },
    4: {
      id: 4,
      title: 'Machine Learning Basics',
      instructor: 'Dr. Emily Davis',
      duration: '18 hours',
      students: 18900,
      rating: 4.8,
      description: 'Introduction to machine learning algorithms and their practical applications.',
      lessons: [
        { id: 1, title: 'ML Introduction', duration: '50 min', completed: false },
        { id: 2, title: 'Linear Regression', duration: '60 min', completed: false },
        { id: 3, title: 'Logistic Regression', duration: '55 min', completed: false },
        { id: 4, title: 'Decision Trees', duration: '65 min', completed: false },
        { id: 5, title: 'Random Forests', duration: '60 min', completed: false },
        { id: 6, title: 'Neural Networks', duration: '75 min', completed: false },
        { id: 7, title: 'Model Evaluation', duration: '50 min', completed: false },
        { id: 8, title: 'Project: Build a Classifier', duration: '90 min', completed: false }
      ]
    },
    5: {
      id: 5,
      title: 'Cloud Computing with AWS',
      instructor: 'Cloud Architect Robert Wilson',
      duration: '14 hours',
      students: 9800,
      rating: 4.6,
      description: 'Master AWS services and deploy applications to the cloud.',
      lessons: [
        { id: 1, title: 'Cloud Computing Basics', duration: '45 min', completed: false },
        { id: 2, title: 'EC2 and Compute', duration: '60 min', completed: false },
        { id: 3, title: 'S3 Storage', duration: '50 min', completed: false },
        { id: 4, title: 'RDS Databases', duration: '55 min', completed: false },
        { id: 5, title: 'Lambda Functions', duration: '50 min', completed: false },
        { id: 6, title: 'API Gateway', duration: '45 min', completed: false },
        { id: 7, title: 'CI/CD with CodePipeline', duration: '60 min', completed: false },
        { id: 8, title: 'Security Best Practices', duration: '55 min', completed: false }
      ]
    },
    6: {
      id: 6,
      title: 'Cybersecurity Essentials',
      instructor: 'Security Expert Lisa Brown',
      duration: '16 hours',
      students: 7600,
      rating: 4.7,
      description: 'Learn essential cybersecurity concepts and protect systems from threats.',
      lessons: [
        { id: 1, title: 'Security Fundamentals', duration: '50 min', completed: false },
        { id: 2, title: 'Network Security', duration: '60 min', completed: false },
        { id: 3, title: 'Web Application Security', duration: '65 min', completed: false },
        { id: 4, title: 'Cryptography Basics', duration: '55 min', completed: false },
        { id: 5, title: 'Ethical Hacking', duration: '70 min', completed: false },
        { id: 6, title: 'Security Auditing', duration: '60 min', completed: false },
        { id: 7, title: 'Incident Response', duration: '55 min', completed: false },
        { id: 8, title: 'Compliance and Regulations', duration: '50 min', completed: false }
      ]
    }
  };

  useEffect(() => {
    const courseData = courses[courseId];
    if (courseData) {
      setCourse(courseData);
    } else {
      toast.error('Course not found');
      navigate('/student/learning');
    }
  }, [courseId, navigate]);

  const handleLessonClick = (index) => {
    setCurrentLesson(index);
  };

  const handleCompleteLesson = (lessonId) => {
    if (!completedLessons.includes(lessonId)) {
      setCompletedLessons([...completedLessons, lessonId]);
      toast.success('Lesson completed!');
    }
  };

  const handleBack = () => {
    navigate('/student/learning');
  };

  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-gray-600 dark:text-gray-400">Loading...</div>
      </div>
    );
  }

  const progress = (completedLessons.length / course.lessons.length) * 100;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={handleBack}
            className="flex items-center text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-4"
          >
            <ArrowLeftIcon className="h-5 w-5 mr-2" />
            Back to Learning
          </button>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{course.title}</h1>
          <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
            <span className="flex items-center">
              <UserIcon className="h-4 w-4 mr-1" />
              {course.instructor}
            </span>
            <span className="flex items-center">
              <ClockIcon className="h-4 w-4 mr-1" />
              {course.duration}
            </span>
            <span className="flex items-center">
              <BookOpenIcon className="h-4 w-4 mr-1" />
              {course.students.toLocaleString()} students
            </span>
            <span className="text-yellow-500">★ {course.rating}</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Course Progress</span>
            <span className="text-sm font-medium text-blue-600 dark:text-blue-400">{progress.toFixed(0)}%</span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-blue-500 to-indigo-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Lessons List */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Course Content</h2>
              <div className="space-y-2">
                {course.lessons.map((lesson, index) => (
                  <motion.div
                    key={lesson.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => handleLessonClick(index)}
                    className={`p-3 rounded-lg cursor-pointer transition-all ${
                      currentLesson === index
                        ? 'bg-blue-50 dark:bg-blue-900/20 border-2 border-blue-500'
                        : completedLessons.includes(lesson.id)
                        ? 'bg-green-50 dark:bg-green-900/20 border-2 border-green-500'
                        : 'bg-gray-50 dark:bg-gray-700 border-2 border-transparent hover:border-gray-300 dark:hover:border-gray-600'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center mb-1">
                          {completedLessons.includes(lesson.id) ? (
                            <CheckCircleIcon className="h-4 w-4 text-green-600 mr-2" />
                          ) : currentLesson === index ? (
                            <PlayIcon className="h-4 w-4 text-blue-600 mr-2" />
                          ) : (
                            <LockClosedIcon className="h-4 w-4 text-gray-400 mr-2" />
                          )}
                          <span className={`text-sm font-medium ${
                            currentLesson === index
                              ? 'text-blue-700 dark:text-blue-300'
                              : 'text-gray-700 dark:text-gray-300'
                          }`}>
                            {lesson.title}
                          </span>
                        </div>
                        <span className="text-xs text-gray-500 dark:text-gray-400">{lesson.duration}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Lesson Content */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  {course.lessons[currentLesson].title}
                </h2>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {course.lessons[currentLesson].duration}
                </span>
              </div>

              {/* Video Player Placeholder */}
              <div className="aspect-video bg-gray-900 rounded-lg mb-6 flex items-center justify-center">
                <div className="text-center">
                  <PlayIcon className="h-16 w-16 text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-400">Video Player</p>
                  <p className="text-sm text-gray-500 mt-2">Lesson content would play here</p>
                </div>
              </div>

              {/* Lesson Description */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Lesson Overview</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  In this lesson, you will learn the key concepts and practical applications of {course.lessons[currentLesson].title.toLowerCase()}.
                  This includes hands-on examples and best practices that you can apply in real-world scenarios.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between">
                <button
                  onClick={() => handleCompleteLesson(course.lessons[currentLesson].id)}
                  disabled={completedLessons.includes(course.lessons[currentLesson].id)}
                  className={`flex items-center px-6 py-3 rounded-lg transition-colors ${
                    completedLessons.includes(course.lessons[currentLesson].id)
                      ? 'bg-green-600 text-white cursor-not-allowed'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  {completedLessons.includes(course.lessons[currentLesson].id) ? (
                    <>
                      <CheckCircleIcon className="h-5 w-5 mr-2" />
                      Completed
                    </>
                  ) : (
                    <>
                      <CheckCircleIcon className="h-5 w-5 mr-2" />
                      Mark as Complete
                    </>
                  )}
                </button>

                <div className="flex space-x-2">
                  <button
                    onClick={() => handleLessonClick(currentLesson - 1)}
                    disabled={currentLesson === 0}
                    className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Previous
                  </button>
                  <button
                    onClick={() => handleLessonClick(currentLesson + 1)}
                    disabled={currentLesson === course.lessons.length - 1}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
