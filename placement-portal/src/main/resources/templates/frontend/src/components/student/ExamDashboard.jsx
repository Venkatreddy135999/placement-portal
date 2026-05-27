// frontend/src/components/student/ExamDashboard.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  CodeBracketIcon,
  AcademicCapIcon,
  BookOpenIcon,
  ChatBubbleLeftRightIcon,
  PuzzlePieceIcon,
  BriefcaseIcon,
  ClockIcon,
  TrophyIcon
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';
import CodingExam from './CodingExam';
import AptitudeExam from './AptitudeExam';
import EnglishGrammarExam from './EnglishGrammarExam';
import MockInterviewExam from './MockInterviewExam';
import GamingExam from './GamingExam';

const ExamDashboard = () => {
  const [activeTab, setActiveTab] = useState('coding');
  const [selectedExam, setSelectedExam] = useState(null);

  const examCategories = [
    {
      id: 'coding',
      name: 'Coding',
      icon: CodeBracketIcon,
      color: 'from-blue-500 to-blue-600',
      description: 'LeetCode-style coding challenges',
      count: 150
    },
    {
      id: 'aptitude',
      name: 'Aptitude',
      icon: AcademicCapIcon,
      color: 'from-green-500 to-green-600',
      description: 'Quantitative and logical reasoning',
      count: 200
    },
    {
      id: 'english',
      name: 'English Grammar',
      icon: BookOpenIcon,
      color: 'from-purple-500 to-purple-600',
      description: 'Language and communication skills',
      count: 100
    },
    {
      id: 'mock-interview',
      name: 'Mock Interviews',
      icon: ChatBubbleLeftRightIcon,
      color: 'from-orange-500 to-orange-600',
      description: 'Practice interviews with AI',
      count: 50
    },
    {
      id: 'gaming',
      name: 'Gaming Problems',
      icon: PuzzlePieceIcon,
      color: 'from-pink-500 to-pink-600',
      description: 'Gamified coding challenges',
      count: 75
    }
  ];

  const codingExams = [
    {
      id: 1,
      title: 'Two Sum',
      difficulty: 'Easy',
      topics: ['Arrays', 'Hash Table'],
      timeLimit: 30,
      acceptance: '45.2%',
      description: 'Given an array of integers, return indices of the two numbers that add up to target.'
    },
    {
      id: 2,
      title: 'Longest Substring Without Repeating Characters',
      difficulty: 'Medium',
      topics: ['String', 'Sliding Window'],
      timeLimit: 45,
      acceptance: '30.1%',
      description: 'Find the length of the longest substring without repeating characters.'
    },
    {
      id: 3,
      title: 'Binary Tree Level Order Traversal',
      difficulty: 'Medium',
      topics: ['Tree', 'BFS'],
      timeLimit: 40,
      acceptance: '52.3%',
      description: 'Return level order traversal of binary tree nodes.'
    },
    {
      id: 4,
      title: 'Merge Intervals',
      difficulty: 'Medium',
      topics: ['Array', 'Sorting'],
      timeLimit: 35,
      acceptance: '38.7%',
      description: 'Merge all overlapping intervals.'
    },
    {
      id: 5,
      title: 'Valid Parentheses',
      difficulty: 'Easy',
      topics: ['String', 'Stack'],
      timeLimit: 25,
      acceptance: '38.9%',
      description: 'Determine if the input string has valid parentheses.'
    },
    {
      id: 6,
      title: 'LRU Cache',
      difficulty: 'Hard',
      topics: ['Design', 'Hash Map'],
      timeLimit: 60,
      acceptance: '32.4%',
      description: 'Design a data structure that implements LRU cache.'
    }
  ];

  const aptitudeExams = [
    {
      id: 1,
      title: 'Quantitative Aptitude - Numbers',
      difficulty: 'Medium',
      questions: 20,
      timeLimit: 30,
      description: 'Test your number system and arithmetic skills'
    },
    {
      id: 2,
      title: 'Logical Reasoning - Series',
      difficulty: 'Easy',
      questions: 15,
      timeLimit: 20,
      description: 'Complete number and letter series'
    },
    {
      id: 3,
      title: 'Data Interpretation',
      difficulty: 'Hard',
      questions: 25,
      timeLimit: 40,
      description: 'Analyze charts, graphs and tables'
    },
    {
      id: 4,
      title: 'Percentage and Ratios',
      difficulty: 'Medium',
      questions: 20,
      timeLimit: 30,
      description: 'Master percentage calculations and ratios'
    },
    {
      id: 5,
      title: 'Time and Work',
      difficulty: 'Medium',
      questions: 15,
      timeLimit: 25,
      description: 'Solve time and work problems'
    },
    {
      id: 6,
      title: 'Probability',
      difficulty: 'Hard',
      questions: 20,
      timeLimit: 35,
      description: 'Calculate probabilities and combinations'
    }
  ];

  const englishExams = [
    {
      id: 1,
      title: 'Grammar Basics',
      difficulty: 'Easy',
      questions: 30,
      timeLimit: 20,
      description: 'Test your grammar fundamentals'
    },
    {
      id: 2,
      title: 'Sentence Correction',
      difficulty: 'Medium',
      questions: 25,
      timeLimit: 25,
      description: 'Identify and correct grammatical errors'
    },
    {
      id: 3,
      title: 'Reading Comprehension',
      difficulty: 'Medium',
      questions: 20,
      timeLimit: 30,
      description: 'Read passages and answer questions'
    },
    {
      id: 4,
      title: 'Vocabulary Builder',
      difficulty: 'Easy',
      questions: 40,
      timeLimit: 25,
      description: 'Enhance your word power'
    },
    {
      id: 5,
      title: 'Synonyms and Antonyms',
      difficulty: 'Medium',
      questions: 30,
      timeLimit: 20,
      description: 'Test your vocabulary knowledge'
    },
    {
      id: 6,
      title: 'Paragraph Completion',
      difficulty: 'Hard',
      questions: 15,
      timeLimit: 30,
      description: 'Complete paragraphs with appropriate sentences'
    }
  ];

  const mockInterviews = [
    {
      id: 1,
      title: 'Technical Interview - DSA',
      difficulty: 'Hard',
      duration: 45,
      description: 'Practice data structures and algorithms interview',
      interviewer: 'AI Interviewer',
      topics: ['Arrays', 'Trees', 'Graphs', 'DP']
    },
    {
      id: 2,
      title: 'HR Interview',
      difficulty: 'Medium',
      duration: 30,
      description: 'Practice behavioral and situational questions',
      interviewer: 'AI Interviewer',
      topics: ['Behavioral', 'Situational', 'Cultural Fit']
    },
    {
      id: 3,
      title: 'System Design Interview',
      difficulty: 'Hard',
      duration: 60,
      description: 'Design scalable systems',
      interviewer: 'AI Interviewer',
      topics: ['Architecture', 'Scalability', 'Databases']
    },
    {
      id: 4,
      title: 'Java Interview',
      difficulty: 'Medium',
      duration: 40,
      description: 'Java-specific technical questions',
      interviewer: 'AI Interviewer',
      topics: ['Core Java', 'Spring', 'JVM']
    },
    {
      id: 5,
      title: 'Frontend Interview',
      difficulty: 'Medium',
      duration: 35,
      description: 'React, JavaScript, CSS interview',
      interviewer: 'AI Interviewer',
      topics: ['React', 'JavaScript', 'CSS', 'HTML']
    },
    {
      id: 6,
      title: 'Full Stack Interview',
      difficulty: 'Hard',
      duration: 50,
      description: 'Complete full stack development interview',
      interviewer: 'AI Interviewer',
      topics: ['Frontend', 'Backend', 'Database', 'API']
    }
  ];

  const gamingProblems = [
    {
      id: 1,
      title: 'Code Runner Challenge',
      difficulty: 'Easy',
      points: 100,
      timeLimit: 30,
      description: 'Solve coding challenges in a race against time',
      type: 'Speed Coding'
    },
    {
      id: 2,
      title: 'Bug Hunt',
      difficulty: 'Medium',
      points: 200,
      timeLimit: 45,
      description: 'Find and fix bugs in given code',
      type: 'Debugging'
    },
    {
      id: 3,
      title: 'Algorithm Puzzle',
      difficulty: 'Hard',
      points: 300,
      timeLimit: 60,
      description: 'Solve algorithmic puzzles',
      type: 'Puzzle'
    },
    {
      id: 4,
      title: 'Code Golf',
      difficulty: 'Medium',
      points: 150,
      timeLimit: 40,
      description: 'Write shortest possible code',
      type: 'Optimization'
    },
    {
      id: 5,
      title: 'Pair Programming',
      difficulty: 'Medium',
      points: 250,
      timeLimit: 50,
      description: 'Collaborative coding challenge',
      type: 'Team'
    },
    {
      id: 6,
      title: 'Hackathon Sprint',
      difficulty: 'Hard',
      points: 500,
      timeLimit: 120,
      description: 'Build a feature in limited time',
      type: 'Sprint'
    }
  ];

  const getExamsByCategory = () => {
    switch (activeTab) {
      case 'coding': return codingExams;
      case 'aptitude': return aptitudeExams;
      case 'english': return englishExams;
      case 'mock-interview': return mockInterviews;
      case 'gaming': return gamingProblems;
      default: return [];
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300';
      case 'Medium': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300';
      case 'Hard': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300';
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-300';
    }
  };

  const handleStartExam = (exam) => {
    setSelectedExam(exam);
    toast.success(`Starting ${exam.title}`);
  };

  if (selectedExam) {
    const ExamComponent = {
      coding: CodingExam,
      aptitude: AptitudeExam,
      english: EnglishGrammarExam,
      'mock-interview': MockInterviewExam,
      gaming: GamingExam
    }[activeTab];

    return <ExamComponent exam={selectedExam} onBack={() => setSelectedExam(null)} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Exam Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Master your skills with comprehensive practice exams
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-3 mb-8">
          {examCategories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => setActiveTab(category.id)}
                className={`flex items-center px-4 py-3 rounded-lg transition-all ${
                  activeTab === category.id
                    ? `bg-gradient-to-r ${category.color} text-white shadow-lg`
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <Icon className="h-5 w-5 mr-2" />
                <span className="font-medium">{category.name}</span>
                <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
                  activeTab === category.id ? 'bg-white/20' : 'bg-gray-200 dark:bg-gray-700'
                }`}>
                  {category.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Category Description */}
        <div className="mb-6 p-4 bg-white dark:bg-gray-800 rounded-lg">
          <div className="flex items-center">
            {(() => {
              const category = examCategories.find(c => c.id === activeTab);
              const Icon = category.icon;
              return (
                <>
                  <div className={`h-10 w-10 bg-gradient-to-r ${category.color} rounded-lg flex items-center justify-center`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="ml-3">
                    <h3 className="font-semibold text-gray-900 dark:text-white">{category.name}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{category.description}</p>
                  </div>
                </>
              );
            })()}
          </div>
        </div>

        {/* Exam List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {getExamsByCategory().map((exam, index) => (
            <motion.div
              key={exam.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-shadow p-5"
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  {exam.title}
                </h3>
                <span className={`px-2 py-1 rounded text-xs font-medium ${getDifficultyColor(exam.difficulty)}`}>
                  {exam.difficulty}
                </span>
              </div>
              
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                {exam.description}
              </p>

              <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
                <div className="flex items-center">
                  <ClockIcon className="h-4 w-4 mr-1" />
                  {exam.timeLimit} min
                </div>
                {exam.questions && (
                  <div>{exam.questions} questions</div>
                )}
                {exam.acceptance && (
                  <div>{exam.acceptance} acceptance</div>
                )}
                {exam.points && (
                  <div className="flex items-center">
                    <TrophyIcon className="h-4 w-4 mr-1" />
                    {exam.points} pts
                  </div>
                )}
              </div>

              {exam.topics && (
                <div className="flex flex-wrap gap-1 mb-4">
                  {exam.topics.map((topic, idx) => (
                    <span key={idx} className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded text-xs">
                      {topic}
                    </span>
                  ))}
                </div>
              )}

              <button
                onClick={() => handleStartExam(exam)}
                className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                Start Exam
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExamDashboard;
