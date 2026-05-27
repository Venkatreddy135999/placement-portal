// frontend/src/components/student/MockInterviewExam.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ChatBubbleLeftRightIcon,
  CheckCircleIcon,
  ClockIcon,
  ArrowLeftIcon,
  MicrophoneIcon,
  VideoCameraIcon
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const MockInterviewExam = ({ exam, onBack }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(exam.duration * 60);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [isRecording, setIsRecording] = useState(false);

  const questionSets = {
    'Technical Interview - DSA': [
      {
        id: 1,
        question: 'Explain the concept of Big O notation and give examples.',
        type: 'technical',
        tips: 'Discuss time and space complexity with real-world examples.'
      },
      {
        id: 2,
        question: 'How would you implement a binary search algorithm?',
        type: 'technical',
        tips: 'Explain the divide and conquer approach and edge cases.'
      },
      {
        id: 3,
        question: 'Describe the difference between BFS and DFS traversal.',
        type: 'technical',
        tips: 'Compare their use cases and time/space complexity.'
      },
      {
        id: 4,
        question: 'How would you detect a cycle in a linked list?',
        type: 'technical',
        tips: 'Explain Floyd\'s cycle detection algorithm.'
      },
      {
        id: 5,
        question: 'Explain how a hash map works internally.',
        type: 'technical',
        tips: 'Discuss collision resolution and load factor.'
      },
      {
        id: 6,
        question: 'How would you find the longest common subsequence?',
        type: 'technical',
        tips: 'Explain dynamic programming approach.'
      },
      {
        id: 7,
        question: 'Describe the difference between a stack and a queue.',
        type: 'technical',
        tips: 'Explain LIFO vs FIFO and use cases.'
      },
      {
        id: 8,
        question: 'How would you implement a priority queue?',
        type: 'technical',
        tips: 'Explain heap data structure and operations.'
      }
    ],
    'HR Interview': [
      {
        id: 1,
        question: 'Tell me about yourself and your background.',
        type: 'behavioral',
        tips: 'Focus on your relevant experience, skills, and what makes you unique.'
      },
      {
        id: 2,
        question: 'Describe a challenging situation you faced and how you overcame it.',
        type: 'behavioral',
        tips: 'Use the STAR method: Situation, Task, Action, Result.'
      },
      {
        id: 3,
        question: 'Why do you want to work for our company?',
        type: 'behavioral',
        tips: 'Research the company and align your values with theirs.'
      },
      {
        id: 4,
        question: 'What are your greatest strengths and weaknesses?',
        type: 'behavioral',
        tips: 'Be honest and provide examples for strengths, show growth for weaknesses.'
      },
      {
        id: 5,
        question: 'Describe a time you worked in a team.',
        type: 'behavioral',
        tips: 'Highlight collaboration, communication, and conflict resolution.'
      },
      {
        id: 6,
        question: 'Where do you see yourself in 5 years?',
        type: 'behavioral',
        tips: 'Show ambition while being realistic and aligned with the role.'
      },
      {
        id: 7,
        question: 'How do you handle stress and pressure?',
        type: 'behavioral',
        tips: 'Provide specific coping strategies and examples.'
      },
      {
        id: 8,
        question: 'Why should we hire you?',
        type: 'behavioral',
        tips: 'Highlight your unique skills and how they benefit the company.'
      }
    ],
    'System Design Interview': [
      {
        id: 1,
        question: 'How would you design a scalable URL shortening service?',
        type: 'system-design',
        tips: 'Consider database design, caching, load balancing, and scalability.'
      },
      {
        id: 2,
        question: 'Design a real-time chat application like WhatsApp.',
        type: 'system-design',
        tips: 'Consider WebSocket, message queues, and database design.'
      },
      {
        id: 3,
        question: 'How would you design a news feed system like Facebook?',
        type: 'system-design',
        tips: 'Consider content ranking, caching, and distributed systems.'
      },
      {
        id: 4,
        question: 'Design a file storage system like Google Drive.',
        type: 'system-design',
        tips: 'Consider file distribution, versioning, and access control.'
      },
      {
        id: 5,
        question: 'How would you design a rate limiter?',
        type: 'system-design',
        tips: 'Consider token bucket, sliding window, and distributed implementation.'
      },
      {
        id: 6,
        question: 'Design a distributed key-value store.',
        type: 'system-design',
        tips: 'Consider consistency, availability, and partition tolerance.'
      }
    ],
    'Java Interview': [
      {
        id: 1,
        question: 'Explain the difference between == and equals() in Java.',
        type: 'technical',
        tips: 'Discuss reference comparison vs value comparison.'
      },
      {
        id: 2,
        question: 'What is the difference between ArrayList and LinkedList?',
        type: 'technical',
        tips: 'Compare performance characteristics and use cases.'
      },
      {
        id: 3,
        question: 'Explain Java memory management and garbage collection.',
        type: 'technical',
        tips: 'Discuss heap, stack, and GC algorithms.'
      },
      {
        id: 4,
        question: 'What are the different types of exceptions in Java?',
        type: 'technical',
        tips: 'Explain checked vs unchecked exceptions.'
      },
      {
        id: 5,
        question: 'Explain the concept of multithreading in Java.',
        type: 'technical',
        tips: 'Discuss threads, synchronization, and concurrency.'
      },
      {
        id: 6,
        question: 'What is the Spring Framework and its key features?',
        type: 'technical',
        tips: 'Explain dependency injection and AOP.'
      },
      {
        id: 7,
        question: 'How does HashMap work internally in Java?',
        type: 'technical',
        tips: 'Explain hashing, collision resolution, and resizing.'
      },
      {
        id: 8,
        question: 'What is the difference between interface and abstract class?',
        type: 'technical',
        tips: 'Compare multiple inheritance, default methods, and use cases.'
      }
    ],
    'Frontend Interview': [
      {
        id: 1,
        question: 'Explain the difference between var, let, and const.',
        type: 'technical',
        tips: 'Discuss scope, hoisting, and reassignment.'
      },
      {
        id: 2,
        question: 'What is the Virtual DOM in React?',
        type: 'technical',
        tips: 'Explain reconciliation and performance benefits.'
      },
      {
        id: 3,
        question: 'Explain CSS Box Model.',
        type: 'technical',
        tips: 'Discuss margin, border, padding, and content.'
      },
      {
        id: 4,
        question: 'What are React hooks and why are they used?',
        type: 'technical',
        tips: 'Explain useState, useEffect, and custom hooks.'
      },
      {
        id: 5,
        question: 'Explain the difference between state and props.',
        type: 'technical',
        tips: 'Discuss component data flow and immutability.'
      },
      {
        id: 6,
        question: 'What is event bubbling and capturing in JavaScript?',
        type: 'technical',
        tips: 'Explain event propagation and stopPropagation.'
      },
      {
        id: 7,
        question: 'How do you optimize React application performance?',
        type: 'technical',
        tips: 'Discuss memoization, lazy loading, and code splitting.'
      },
      {
        id: 8,
        question: 'Explain the concept of closures in JavaScript.',
        type: 'technical',
        tips: 'Discuss lexical scope and practical use cases.'
      }
    ],
    'Full Stack Interview': [
      {
        id: 1,
        question: 'Explain the difference between SQL and NoSQL databases.',
        type: 'technical',
        tips: 'Compare relational vs document databases and use cases.'
      },
      {
        id: 2,
        question: 'How would you design RESTful API endpoints?',
        type: 'technical',
        tips: 'Discuss HTTP methods, status codes, and resource naming.'
      },
      {
        id: 3,
        question: 'Explain the concept of authentication vs authorization.',
        type: 'technical',
        tips: 'Discuss JWT, OAuth, and session management.'
      },
      {
        id: 4,
        question: 'How do you handle database transactions?',
        type: 'technical',
        tips: 'Explain ACID properties and rollback mechanisms.'
      },
      {
        id: 5,
        question: 'What is microservices architecture?',
        type: 'technical',
        tips: 'Discuss pros, cons, and when to use it.'
      },
      {
        id: 6,
        question: 'How would you implement caching in a web application?',
        type: 'technical',
        tips: 'Discuss Redis, CDN, and cache invalidation strategies.'
      },
      {
        id: 7,
        question: 'Explain the concept of CORS.',
        type: 'technical',
        tips: 'Discuss cross-origin requests and security implications.'
      },
      {
        id: 8,
        question: 'How do you handle file uploads in a web application?',
        type: 'technical',
        tips: 'Discuss multipart/form-data, streaming, and storage.'
      }
    ]
  };

  const questions = questionSets[exam.title] || questionSets['Technical Interview - DSA'];

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerChange = (value) => {
    setAnswers({ ...answers, [questions[currentQuestion].id]: value });
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      toast.success('Recording started');
    } else {
      toast.success('Recording stopped');
    }
  };

  const handleSubmit = () => {
    const answeredCount = Object.keys(answers).length;
    setScore(answeredCount);
    setSubmitted(true);
    toast.success(`Interview completed! ${answeredCount}/${questions.length} questions answered`);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 text-center max-w-md"
        >
          <CheckCircleIcon className="h-16 w-16 text-green-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Interview Completed!
          </h2>
          <div className="text-4xl font-bold text-orange-600 my-4">
            {score}/{questions.length}
          </div>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Questions answered: {((score / questions.length) * 100).toFixed(0)}%
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
            Your responses have been recorded for AI evaluation.
          </p>
          <button
            onClick={onBack}
            className="px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
          >
            Back to Exams
          </button>
        </motion.div>
      </div>
    );
  }

  const currentQ = questions[currentQuestion];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-5xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-4 mb-6 flex items-center justify-between">
          <div className="flex items-center">
            <button
              onClick={onBack}
              className="mr-4 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
            >
              <ArrowLeftIcon className="h-6 w-6" />
            </button>
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">{exam.title}</h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">{exam.description}</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className={`flex items-center px-4 py-2 rounded-lg ${timeLeft < 60 ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}>
              <ClockIcon className="h-5 w-5 mr-2" />
              <span className="font-mono font-bold">{formatTime(timeLeft)}</span>
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              {currentQuestion + 1}/{questions.length}
            </div>
          </div>
        </div>

        {/* Interview Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Question Panel */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6">
              <div className="flex items-center mb-4">
                <ChatBubbleLeftRightIcon className="h-8 w-8 text-orange-600 mr-3" />
                <div>
                  <span className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                    Question {currentQuestion + 1}
                  </span>
                  <span className="ml-2 px-2 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 rounded text-xs">
                    {currentQ.type}
                  </span>
                </div>
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                {currentQ.question}
              </h3>

              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 mb-4">
                <p className="text-sm text-blue-800 dark:text-blue-200">
                  <strong>💡 Tip:</strong> {currentQ.tips}
                </p>
              </div>

              <textarea
                value={answers[currentQ.id] || ''}
                onChange={(e) => handleAnswerChange(e.target.value)}
                placeholder="Type your answer here or use voice recording..."
                className="w-full h-48 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-900 dark:text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
              />

              <div className="flex items-center justify-between mt-4">
                <button
                  onClick={handlePrevious}
                  disabled={currentQuestion === 0}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                <button
                  onClick={toggleRecording}
                  className={`flex items-center px-4 py-2 rounded-lg transition-colors ${
                    isRecording
                      ? 'bg-red-600 text-white hover:bg-red-700'
                      : 'bg-gray-600 text-white hover:bg-gray-700'
                  }`}
                >
                  <MicrophoneIcon className="h-4 w-4 mr-2" />
                  {isRecording ? 'Stop Recording' : 'Record Answer'}
                </button>
                {currentQuestion === questions.length - 1 ? (
                  <button
                    onClick={handleSubmit}
                    className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
                  >
                    Submit Interview
                  </button>
                ) : (
                  <button
                    onClick={handleNext}
                    className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
                  >
                    Next
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Side Panel */}
          <div className="space-y-6">
            {/* Video Preview */}
            <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6">
              <div className="flex items-center mb-4">
                <VideoCameraIcon className="h-6 w-6 text-gray-600 dark:text-gray-400 mr-2" />
                <h4 className="font-semibold text-gray-900 dark:text-white">Camera Preview</h4>
              </div>
              <div className="aspect-video bg-gray-900 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <VideoCameraIcon className="h-12 w-12 text-gray-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-500">Camera off</p>
                </div>
              </div>
              <button className="w-full mt-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                Enable Camera
              </button>
            </div>

            {/* Progress */}
            <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Progress</h4>
              <div className="space-y-2">
                {questions.map((q, index) => (
                  <div
                    key={q.id}
                    className={`flex items-center p-2 rounded-lg ${
                      index === currentQuestion
                        ? 'bg-orange-100 dark:bg-orange-900/20'
                        : answers[q.id]
                        ? 'bg-green-100 dark:bg-green-900/20'
                        : 'bg-gray-100 dark:bg-gray-700'
                    }`}
                  >
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                      answers[q.id]
                        ? 'bg-green-600 text-white'
                        : index === currentQuestion
                        ? 'bg-orange-600 text-white'
                        : 'bg-gray-400 text-white'
                    }`}>
                      {answers[q.id] ? '✓' : index + 1}
                    </span>
                    <span className="ml-2 text-sm text-gray-700 dark:text-gray-300 truncate">
                      Q{index + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MockInterviewExam;
