// frontend/src/components/student/CodingPractice.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CodeBracketIcon, PlayIcon, CheckCircleIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const CodingPractice = () => {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedProblem, setSelectedProblem] = useState(null);
  const [code, setCode] = useState('');
  const [output, setOutput] = useState('');
  const [running, setRunning] = useState(false);

  useEffect(() => {
    fetchProblems();
  }, []);

  const fetchProblems = async () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setProblems([
        {
          id: 1,
          title: 'Two Sum',
          difficulty: 'Easy',
          description: 'Given an array of integers, return indices of the two numbers such that they add up to a specific target.',
          topics: ['Arrays', 'Hash Table']
        },
        {
          id: 2,
          title: 'Reverse String',
          difficulty: 'Easy',
          description: 'Write a function that reverses a string. The input string is given as an array of characters.',
          topics: ['Strings', 'Two Pointers']
        },
        {
          id: 3,
          title: 'Valid Parentheses',
          difficulty: 'Medium',
          description: 'Given a string containing just the characters \'(\', \')\', \'{\', \'}\', \'[\' and \']\', determine if the input string is valid.',
          topics: ['Stack', 'String']
        },
        {
          id: 4,
          title: 'Merge Two Sorted Lists',
          difficulty: 'Medium',
          description: 'Merge two sorted linked lists and return it as a new sorted list.',
          topics: ['Linked List', 'Recursion']
        },
        {
          id: 5,
          title: 'Binary Tree Level Order Traversal',
          difficulty: 'Medium',
          description: 'Given the root of a binary tree, return the level order traversal of its nodes values.',
          topics: ['Tree', 'BFS']
        },
        {
          id: 6,
          title: 'Longest Substring Without Repeating Characters',
          difficulty: 'Hard',
          description: 'Given a string, find the length of the longest substring without repeating characters.',
          topics: ['String', 'Sliding Window']
        }
      ]);
      setLoading(false);
    }, 1000);
  };

  const handleSelectProblem = (problem) => {
    setSelectedProblem(problem);
    setCode(`// Solution for ${problem.title}\nfunction solution() {\n  // Write your code here\n  return result;\n}`);
    setOutput('');
  };

  const handleRunCode = () => {
    setRunning(true);
    // Simulate code execution
    setTimeout(() => {
      setOutput('Test cases passed!\n\nOutput:\nResult: Success\nTime: 0.05s\nMemory: 32MB');
      setRunning(false);
      toast.success('Code executed successfully');
    }, 1500);
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300';
      case 'Hard':
        return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-300';
    }
  };

  if (selectedProblem) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <CodeBracketIcon className="h-8 w-8 text-blue-600 mr-3" />
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{selectedProblem.title}</h2>
                <span className={`inline-block px-2 py-1 rounded text-xs ${getDifficultyColor(selectedProblem.difficulty)}`}>
                  {selectedProblem.difficulty}
                </span>
              </div>
            </div>
            <button
              onClick={() => setSelectedProblem(null)}
              className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
            >
              ← Back to Problems
            </button>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Description</h3>
            <p className="text-gray-600 dark:text-gray-400">{selectedProblem.description}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {selectedProblem.topics.map((topic, index) => (
                <span key={index} className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded text-xs">
                  {topic}
                </span>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Solution</h3>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full h-64 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-900 dark:text-white font-mono text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Write your solution here..."
            />
          </div>

          <div className="flex justify-between items-center">
            <button
              onClick={handleRunCode}
              disabled={running}
              className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
            >
              <PlayIcon className="h-4 w-4 mr-2" />
              {running ? 'Running...' : 'Run Code'}
            </button>
          </div>

          {output && (
            <div className="mt-6 p-4 bg-gray-900 dark:bg-gray-950 rounded-lg">
              <h4 className="text-sm font-semibold text-gray-300 mb-2">Output</h4>
              <pre className="text-sm text-green-400 font-mono">{output}</pre>
            </div>
          )}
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
          <CodeBracketIcon className="h-8 w-8 text-blue-600 mr-3" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Coding Practice</h2>
        </div>

        {loading ? (
          <div className="text-center py-12">Loading problems...</div>
        ) : (
          <div className="space-y-4">
            {problems.map((problem) => (
              <motion.div
                key={problem.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:border-blue-300 dark:hover:border-blue-700 transition-all cursor-pointer"
                onClick={() => handleSelectProblem(problem)}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 dark:text-white">{problem.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{problem.description}</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {problem.topics.map((topic, index) => (
                        <span key={index} className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded text-xs">
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs ${getDifficultyColor(problem.difficulty)}`}>
                    {problem.difficulty}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default CodingPractice;
