// frontend/src/components/student/AptitudeTest.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AcademicCapIcon, ClockIcon, CheckCircleIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const AptitudeTest = () => {
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentTest, setCurrentTest] = useState(null);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    fetchTests();
  }, []);

  const fetchTests = async () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setTests([
        {
          id: 1,
          title: 'Quantitative Aptitude',
          description: 'Test your mathematical and analytical skills',
          duration: 30,
          questions: 20,
          difficulty: 'Medium'
        },
        {
          id: 2,
          title: 'Logical Reasoning',
          description: 'Evaluate your logical thinking and problem-solving',
          duration: 25,
          questions: 15,
          difficulty: 'Hard'
        },
        {
          id: 3,
          title: 'Verbal Ability',
          description: 'Assess your language and communication skills',
          duration: 20,
          questions: 25,
          difficulty: 'Easy'
        }
      ]);
      setLoading(false);
    }, 1000);
  };

  const handleStartTest = (test) => {
    setCurrentTest(test);
    setAnswers({});
    setSubmitted(false);
  };

  const handleAnswerChange = (questionId, answer) => {
    setAnswers({ ...answers, [questionId]: answer });
  };

  const handleSubmitTest = () => {
    setSubmitted(true);
    toast.success('Test submitted successfully');
    setCurrentTest(null);
  };

  if (currentTest) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <AcademicCapIcon className="h-8 w-8 text-blue-600 mr-3" />
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{currentTest.title}</h2>
                <p className="text-sm text-gray-600 dark:text-gray-400">{currentTest.description}</p>
              </div>
            </div>
            <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
              <ClockIcon className="h-4 w-4 mr-1" />
              {currentTest.duration} min
            </div>
          </div>

          <div className="space-y-6">
            {[1, 2, 3, 4, 5].map((questionId) => (
              <div key={questionId} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <h3 className="font-medium text-gray-900 dark:text-white mb-3">
                  Question {questionId}: Sample question text goes here?
                </h3>
                <div className="space-y-2">
                  {['Option A', 'Option B', 'Option C', 'Option D'].map((option, index) => (
                    <label key={index} className="flex items-center p-3 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer">
                      <input
                        type="radio"
                        name={`question-${questionId}`}
                        value={option}
                        checked={answers[questionId] === option}
                        onChange={(e) => handleAnswerChange(questionId, e.target.value)}
                        className="mr-3"
                      />
                      <span className="text-gray-700 dark:text-gray-300">{option}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-end">
            <button
              onClick={handleSubmitTest}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Submit Test
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6">
        <div className="flex items-center mb-6">
          <AcademicCapIcon className="h-8 w-8 text-blue-600 mr-3" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Aptitude Tests</h2>
        </div>

        {loading ? (
          <div className="text-center py-12">Loading tests...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {tests.map((test) => (
              <motion.div
                key={test.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:border-blue-300 dark:hover:border-blue-700 transition-all"
              >
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{test.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{test.description}</p>
                <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-4">
                  <div className="flex items-center">
                    <ClockIcon className="h-4 w-4 mr-1" />
                    {test.duration} min
                  </div>
                  <div>{test.questions} questions</div>
                </div>
                <button
                  onClick={() => handleStartTest(test)}
                  className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Start Test
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default AptitudeTest;
