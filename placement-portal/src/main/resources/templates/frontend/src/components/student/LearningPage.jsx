// frontend/src/components/student/LearningPage.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  AcademicCapIcon,
  BookOpenIcon,
  CodeBracketIcon,
  ChartBarIcon,
  ClockIcon,
  StarIcon,
  CheckCircleIcon,
  PlayIcon,
  BookmarkIcon
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const LearningPage = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('all');
  const [bookmarked, setBookmarked] = useState([]);

  const categories = [
    { id: 'all', name: 'All Topics', icon: BookOpenIcon },
    { id: 'dsa', name: 'Data Structures', icon: ChartBarIcon },
    { id: 'algorithms', name: 'Algorithms', icon: CodeBracketIcon },
    { id: 'programming', name: 'Programming', icon: AcademicCapIcon },
    { id: 'system-design', name: 'System Design', icon: ChartBarIcon }
  ];

  const courses = [
    {
      id: 1,
      title: 'Arrays and Strings',
      category: 'dsa',
      difficulty: 'Easy',
      duration: '4 hours',
      lessons: 12,
      rating: 4.8,
      students: 15420,
      description: 'Master array and string manipulation techniques with practical examples.',
      topics: ['Two Pointers', 'Sliding Window', 'Hash Maps', 'String Manipulation'],
      completed: false
    },
    {
      id: 2,
      title: 'Linked Lists',
      category: 'dsa',
      difficulty: 'Medium',
      duration: '5 hours',
      lessons: 15,
      rating: 4.7,
      students: 12350,
      description: 'Learn linked list operations and solve complex problems.',
      topics: ['Singly Linked', 'Doubly Linked', 'Circular Linked', 'Reversal'],
      completed: false
    },
    {
      id: 3,
      title: 'Trees and Graphs',
      category: 'dsa',
      difficulty: 'Hard',
      duration: '8 hours',
      lessons: 20,
      rating: 4.9,
      students: 9870,
      description: 'Deep dive into tree and graph algorithms and traversals.',
      topics: ['Binary Trees', 'BST', 'DFS', 'BFS', 'Shortest Path'],
      completed: false
    },
    {
      id: 4,
      title: 'Sorting Algorithms',
      category: 'algorithms',
      difficulty: 'Medium',
      duration: '6 hours',
      lessons: 18,
      rating: 4.6,
      students: 11200,
      description: 'Understand and implement various sorting algorithms.',
      topics: ['Quick Sort', 'Merge Sort', 'Heap Sort', 'Radix Sort'],
      completed: false
    },
    {
      id: 5,
      title: 'Dynamic Programming',
      category: 'algorithms',
      difficulty: 'Hard',
      duration: '10 hours',
      lessons: 25,
      rating: 4.8,
      students: 8900,
      description: 'Master DP patterns and solve complex optimization problems.',
      topics: ['Memoization', 'Tabulation', 'Knapsack', 'LCS', 'LIS'],
      completed: false
    },
    {
      id: 6,
      title: 'Java Programming',
      category: 'programming',
      difficulty: 'Easy',
      duration: '12 hours',
      lessons: 30,
      rating: 4.7,
      students: 20100,
      description: 'Complete Java programming from basics to advanced.',
      topics: ['OOPs', 'Collections', 'Streams', 'Multithreading'],
      completed: false
    },
    {
      id: 7,
      title: 'Python for Beginners',
      category: 'programming',
      difficulty: 'Easy',
      duration: '10 hours',
      lessons: 28,
      rating: 4.9,
      students: 25600,
      description: 'Learn Python programming from scratch with hands-on projects.',
      topics: ['Basics', 'Data Structures', 'File Handling', 'OOPs'],
      completed: false
    },
    {
      id: 8,
      title: 'System Design Fundamentals',
      category: 'system-design',
      difficulty: 'Hard',
      duration: '15 hours',
      lessons: 35,
      rating: 4.8,
      students: 7650,
      description: 'Learn to design scalable systems for real-world applications.',
      topics: ['Load Balancing', 'Caching', 'Database Design', 'Microservices'],
      completed: false
    },
    {
      id: 9,
      title: 'Stacks and Queues',
      category: 'dsa',
      difficulty: 'Medium',
      duration: '4 hours',
      lessons: 14,
      rating: 4.6,
      students: 10800,
      description: 'Master stack and queue operations and their applications.',
      topics: ['Stack Operations', 'Queue Operations', 'Priority Queue', 'Applications'],
      completed: false
    },
    {
      id: 10,
      title: 'Hash Tables',
      category: 'dsa',
      difficulty: 'Medium',
      duration: '5 hours',
      lessons: 16,
      rating: 4.7,
      students: 11500,
      description: 'Understand hash tables and solve collision problems.',
      topics: ['Hash Functions', 'Collision Resolution', 'Applications', 'Optimization'],
      completed: false
    },
    {
      id: 11,
      title: 'Graph Algorithms',
      category: 'algorithms',
      difficulty: 'Hard',
      duration: '12 hours',
      lessons: 30,
      rating: 4.8,
      students: 8200,
      description: 'Advanced graph algorithms for competitive programming.',
      topics: ['Dijkstra', 'Floyd-Warshall', 'MST', 'Topological Sort'],
      completed: false
    },
    {
      id: 12,
      title: 'JavaScript Mastery',
      category: 'programming',
      difficulty: 'Medium',
      duration: '14 hours',
      lessons: 32,
      rating: 4.7,
      students: 18900,
      description: 'Complete JavaScript guide with modern ES6+ features.',
      topics: ['ES6+', 'Async/Await', 'DOM', 'React Basics'],
      completed: false
    }
  ];

  const filteredCourses = activeCategory === 'all' 
    ? courses 
    : courses.filter(course => course.category === activeCategory);

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300';
      case 'Medium': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300';
      case 'Hard': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300';
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-300';
    }
  };

  const toggleBookmark = (courseId) => {
    if (bookmarked.includes(courseId)) {
      setBookmarked(bookmarked.filter(id => id !== courseId));
      toast.success('Removed from bookmarks');
    } else {
      setBookmarked([...bookmarked, courseId]);
      toast.success('Added to bookmarks');
    }
  };

  const handleStartCourse = (course) => {
    navigate(`/student/learning/course/${course.id}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Learning Hub
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Master your skills with comprehensive courses and tutorials
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-3 mb-8">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center px-4 py-2 rounded-lg transition-all ${
                  activeCategory === category.id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <Icon className="h-5 w-5 mr-2" />
                <span className="font-medium">{category.name}</span>
              </button>
            );
          })}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg">
            <div className="flex items-center">
              <BookOpenIcon className="h-8 w-8 text-blue-600 mr-3" />
              <div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">{courses.length}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Total Courses</div>
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg">
            <div className="flex items-center">
              <ClockIcon className="h-8 w-8 text-green-600 mr-3" />
              <div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">100+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Hours Content</div>
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg">
            <div className="flex items-center">
              <StarIcon className="h-8 w-8 text-yellow-600 mr-3" />
              <div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">4.7</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Avg Rating</div>
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg">
            <div className="flex items-center">
              <CheckCircleIcon className="h-8 w-8 text-purple-600 mr-3" />
              <div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">{bookmarked.length}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Bookmarked</div>
              </div>
            </div>
          </div>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-shadow overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${getDifficultyColor(course.difficulty)}`}>
                    {course.difficulty}
                  </span>
                  <button
                    onClick={() => toggleBookmark(course.id)}
                    className={`p-1 ${bookmarked.includes(course.id) ? 'text-yellow-500' : 'text-gray-400 hover:text-yellow-500'}`}
                  >
                    <BookmarkIcon className="h-5 w-5" />
                  </button>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {course.title}
                </h3>
                
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                  {course.description}
                </p>

                <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400 mb-4">
                  <div className="flex items-center">
                    <ClockIcon className="h-4 w-4 mr-1" />
                    {course.duration}
                  </div>
                  <div className="flex items-center">
                    <BookOpenIcon className="h-4 w-4 mr-1" />
                    {course.lessons} lessons
                  </div>
                  <div className="flex items-center">
                    <StarIcon className="h-4 w-4 mr-1 text-yellow-500" />
                    {course.rating}
                  </div>
                </div>

                <div className="flex flex-wrap gap-1 mb-4">
                  {course.topics.slice(0, 3).map((topic, idx) => (
                    <span key={idx} className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded text-xs">
                      {topic}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {course.students.toLocaleString()} students
                  </div>
                  <button 
                    onClick={() => handleStartCourse(course)}
                    className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                  >
                    <PlayIcon className="h-4 w-4 mr-2" />
                    Start
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LearningPage;
