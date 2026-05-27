// frontend/src/components/student/CodingExam.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  CodeBracketIcon,
  PlayIcon,
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  ArrowLeftIcon
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const CodingExam = ({ exam, onBack }) => {
  const [code, setCode] = useState('');
  const [output, setOutput] = useState('');
  const [running, setRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(exam.timeLimit * 60);
  const [submitted, setSubmitted] = useState(false);
  const [testResults, setTestResults] = useState([]);
  const [showHiddenTests, setShowHiddenTests] = useState(false);

  const problemSets = {
    'Two Sum': {
      description: 'Given an array of integers, return indices of the two numbers that add up to target.',
      example: 'Input: nums = [2,7,11,15], target = 9\nOutput: [0,1]\nExplanation: Because nums[0] + nums[1] == 9, we return [0, 1].',
      constraints: ['2 ≤ nums.length ≤ 10^4', '-10^9 ≤ nums[i] ≤ 10^9', '-10^9 ≤ target ≤ 10^9'],
      visibleTestCases: [
        { id: 1, input: 'nums = [2,7,11,15], target = 9', expected: '[0,1]', passed: false },
        { id: 2, input: 'nums = [3,2,4], target = 6', expected: '[1,2]', passed: false },
        { id: 3, input: 'nums = [3,3], target = 6', expected: '[0,1]', passed: false },
        { id: 4, input: 'nums = [1,5,3,7,9], target = 12', expected: '[2,3]', passed: false },
        { id: 5, input: 'nums = [0,4,3,0], target = 0', expected: '[0,3]', passed: false }
      ],
      hiddenTestCases: [
        { id: 6, input: 'nums = [10,20,30,40,50], target = 60', expected: '[0,4]' },
        { id: 7, input: 'nums = [-1,-2,-3,-4,-5], target = -8', expected: '[2,4]' },
        { id: 8, input: 'nums = [1,2,3,4,5,6], target = 11', expected: '[4,5]' },
        { id: 9, input: 'nums = [100,200,300], target = 400', expected: '[1,2]' },
        { id: 10, input: 'nums = [5,5,5,5], target = 10', expected: '[0,1]' },
        { id: 11, input: 'nums = [1,2,3,4,5,6,7,8,9,10], target = 19', expected: '[8,9]' },
        { id: 12, input: 'nums = [0,0,0,0], target = 0', expected: '[0,1]' },
        { id: 13, input: 'nums = [1000,2000,3000,4000], target = 5000', expected: '[1,3]' },
        { id: 14, input: 'nums = [-10,10,-20,20], target = 0', expected: '[0,1]' },
        { id: 15, input: 'nums = [1,1,1,1,1], target = 2', expected: '[0,1]' }
      ]
    },
    'Longest Substring Without Repeating Characters': {
      description: 'Find the length of the longest substring without repeating characters.',
      example: 'Input: s = "abcabcbb"\nOutput: 3\nExplanation: The answer is "abc", with the length of 3.',
      constraints: ['0 ≤ s.length ≤ 5 * 10^4', 's consists of English letters, digits, symbols and spaces'],
      visibleTestCases: [
        { id: 1, input: 's = "abcabcbb"', expected: '3', passed: false },
        { id: 2, input: 's = "bbbbb"', expected: '1', passed: false },
        { id: 3, input: 's = "pwwkew"', expected: '3', passed: false },
        { id: 4, input: 's = ""', expected: '0', passed: false },
        { id: 5, input: 's = "abcdef"', expected: '6', passed: false }
      ],
      hiddenTestCases: [
        { id: 6, input: 's = "abba"', expected: '2' },
        { id: 7, input: 's = "dvdf"', expected: '3' },
        { id: 8, input: 's = "anviaj"', expected: '5' },
        { id: 9, input: 's = "tmmzuxt"', expected: '5' },
        { id: 10, input: 's = "abcdeafghij"', expected: '10' },
        { id: 11, input: 's = "a"', expected: '1' },
        { id: 12, input: 's = "aa"', expected: '1' },
        { id: 13, input: 's = "ab"', expected: '2' },
        { id: 14, input: 's = "aab"', expected: '2' },
        { id: 15, input: 's = "abcabcabc"', expected: '3' }
      ]
    },
    'Binary Tree Level Order Traversal': {
      description: 'Return level order traversal of binary tree nodes.',
      example: 'Input: root = [3,9,20,null,null,15,7]\nOutput: [[3],[9,20],[15,7]]',
      constraints: ['The number of nodes in the tree is in the range [0, 2000]', '-1000 ≤ Node.val ≤ 1000'],
      visibleTestCases: [
        { id: 1, input: 'root = [3,9,20,null,null,15,7]', expected: '[[3],[9,20],[15,7]]', passed: false },
        { id: 2, input: 'root = [1]', expected: '[[1]]', passed: false },
        { id: 3, input: 'root = []', expected: '[]', passed: false },
        { id: 4, input: 'root = [1,2,3,4,5]', expected: '[[1],[2,3],[4,5]]', passed: false },
        { id: 5, input: 'root = [1,null,2,null,3]', expected: '[[1],[2],[3]]', passed: false }
      ],
      hiddenTestCases: [
        { id: 6, input: 'root = [1,2,3,null,4,5,6]', expected: '[[1],[2,3],[4,5,6]]' },
        { id: 7, input: 'root = [1,2,3,4]', expected: '[[1],[2,3],[4]]' },
        { id: 8, input: 'root = [1,2,3,4,5,6,7,8,9]', expected: '[[1],[2,3],[4,5,6,7],[8,9]]' },
        { id: 9, input: 'root = [0,-1]', expected: '[[0],[-1]]' },
        { id: 10, input: 'root = [1,2,3,4,5,6,7,8,9,10]', expected: '[[1],[2,3],[4,5,6,7],[8,9,10]]' },
        { id: 11, input: 'root = [1,2,null,3,null,4]', expected: '[[1],[2],[3],[4]]' },
        { id: 12, input: 'root = [1,2,3,null,4,5]', expected: '[[1],[2,3],[4,5]]' },
        { id: 13, input: 'root = [1,2,3,4,5,6,7,8,9,10,11]', expected: '[[1],[2,3],[4,5,6,7],[8,9,10,11]]' },
        { id: 14, input: 'root = [1,2,3,4,5,6,7,8,9,10,11,12]', expected: '[[1],[2,3],[4,5,6,7],[8,9,10,11,12]]' },
        { id: 15, input: 'root = [1,2,3,4,5,6,7,8,9,10,11,12,13]', expected: '[[1],[2,3],[4,5,6,7],[8,9,10,11,12,13]]' }
      ]
    },
    'Merge Intervals': {
      description: 'Merge all overlapping intervals.',
      example: 'Input: intervals = [[1,3],[2,6],[8,10],[15,18]]\nOutput: [[1,6],[8,10],[15,18]]',
      constraints: ['1 ≤ intervals.length ≤ 10^4', 'intervals[i].length == 2', '0 ≤ starti ≤ endi ≤ 10^4'],
      visibleTestCases: [
        { id: 1, input: 'intervals = [[1,3],[2,6],[8,10],[15,18]]', expected: '[[1,6],[8,10],[15,18]]', passed: false },
        { id: 2, input: 'intervals = [[1,4],[4,5]]', expected: '[[1,5]]', passed: false },
        { id: 3, input: 'intervals = [[1,4],[0,4]]', expected: '[[0,4]]', passed: false },
        { id: 4, input: 'intervals = [[1,4],[2,3]]', expected: '[[1,4]]', passed: false },
        { id: 5, input: 'intervals = [[1,2]]', expected: '[[1,2]]', passed: false }
      ],
      hiddenTestCases: [
        { id: 6, input: 'intervals = [[1,4],[0,2],[3,5]]', expected: '[[0,5]]' },
        { id: 7, input: 'intervals = [[1,3],[5,7],[2,4],[6,8]]', expected: '[[1,4],[5,8]]' },
        { id: 8, input: 'intervals = [[1,10],[2,3],[4,5],[6,7]]', expected: '[[1,10]]' },
        { id: 9, input: 'intervals = [[1,2],[3,4],[5,6]]', expected: '[[1,2],[3,4],[5,6]]' },
        { id: 10, input: 'intervals = [[1,5],[2,3],[4,6]]', expected: '[[1,6]]' },
        { id: 11, input: 'intervals = [[0,0],[1,2]]', expected: '[[0,0],[1,2]]' },
        { id: 12, input: 'intervals = [[1,4],[0,0]]', expected: '[[0,0],[1,4]]' },
        { id: 13, input: 'intervals = [[1,4],[2,3],[5,7],[6,8]]', expected: '[[1,4],[5,8]]' },
        { id: 14, input: 'intervals = [[1,10],[11,20]]', expected: '[[1,10],[11,20]]' },
        { id: 15, input: 'intervals = [[1,10],[10,20]]', expected: '[[1,20]]' }
      ]
    },
    'Valid Parentheses': {
      description: 'Determine if the input string has valid parentheses.',
      example: 'Input: s = "()"\nOutput: true',
      constraints: ['1 ≤ s.length ≤ 10^4', 's consists of parentheses only: ()[]{}'],
      visibleTestCases: [
        { id: 1, input: 's = "()"', expected: 'true', passed: false },
        { id: 2, input: 's = "()[]{}"', expected: 'true', passed: false },
        { id: 3, input: 's = "(]"', expected: 'false', passed: false },
        { id: 4, input: 's = "([)]"', expected: 'false', passed: false },
        { id: 5, input: 's = "{[]}"', expected: 'true', passed: false }
      ],
      hiddenTestCases: [
        { id: 6, input: 's = ""', expected: 'true' },
        { id: 7, input: 's = "("', expected: 'false' },
        { id: 8, input: 's = ")"', expected: 'false' },
        { id: 9, input: 's = "((()))"', expected: 'true' },
        { id: 10, input: 's = "(()"', expected: 'false' },
        { id: 11, input: 's = "())"', expected: 'false' },
        { id: 12, input: 's = "((({{{[[[]]]}}})))"', expected: 'true' },
        { id: 13, input: 's = "((({{{[[[}}})))"', expected: 'false' },
        { id: 14, input: 's = "[{()}]"', expected: 'true' },
        { id: 15, input: 's = "[{(})]"', expected: 'false' }
      ]
    },
    'LRU Cache': {
      description: 'Design a data structure that implements LRU cache.',
      example: 'LRUCache lRUCache = new LRUCache(2);\nlRUCache.put(1, 1); // cache is {1=1}\nlRUCache.put(2, 2); // cache is {1=1, 2=2}\nlRUCache.get(1);    // return 1',
      constraints: ['1 ≤ capacity ≤ 3000', '0 ≤ key ≤ 10^4', '0 ≤ value ≤ 10^5'],
      visibleTestCases: [
        { id: 1, input: 'capacity=2, operations=[put(1,1),put(2,2),get(1),put(3,3),get(2),put(4,4),get(1),get(3),get(4)]', expected: '[1,-1,-1,3,4]', passed: false },
        { id: 2, input: 'capacity=1, operations=[put(2,1),get(2),put(3,2),get(2),put(4,3),get(1),get(3),get(4)]', expected: '[1,-1,-1,2,3]', passed: false },
        { id: 3, input: 'capacity=3, operations=[put(1,1),put(2,2),put(3,3),put(4,4),get(4),get(3),get(2),get(1),put(5,5),get(1),get(2),get(3),get(4),get(5)]', expected: '[4,3,2,-1,-1,2,-1,3,-1,5]', passed: false },
        { id: 4, input: 'capacity=2, operations=[put(1,0),put(2,2),get(1),put(3,3),get(2),put(4,4),get(1),get(3),get(4)]', expected: '[0,-1,-1,3,4]', passed: false },
        { id: 5, input: 'capacity=2, operations=[get(2),put(2,6),get(1),put(1,5),put(1,2),get(1),get(2)]', expected: '[-1,-1,2,6]', passed: false }
      ],
      hiddenTestCases: [
        { id: 6, input: 'capacity=10, operations=[put(1,1),put(2,2),put(3,3),put(4,4),put(5,5),get(1),get(2),get(3),get(4),get(5)]', expected: '[1,2,3,4,5]' },
        { id: 7, input: 'capacity=1, operations=[put(1,1),get(1),put(2,2),get(1),get(2)]', expected: '[1,-1,2]' },
        { id: 8, input: 'capacity=3, operations=[put(1,1),put(2,2),put(3,3),get(1),get(2),get(3),put(4,4),get(1),get(2),get(3),get(4)]', expected: '[1,2,3,-1,-1,-1,4]' },
        { id: 9, input: 'capacity=5, operations=[put(1,1),put(2,2),put(3,3),put(4,4),put(5,5),put(6,6),get(1),get(2),get(3),get(4),get(5),get(6)]', expected: '[-1,-1,-1,-1,-1,6]' },
        { id: 10, input: 'capacity=2, operations=[put(1,1),put(2,2),get(1),put(3,3),get(2),put(4,4),get(1),get(3),get(4)]', expected: '[1,-1,-1,3,4]' },
        { id: 11, input: 'capacity=3, operations=[put(1,1),put(2,2),put(3,3),get(1),put(4,4),get(2),put(5,5),get(3),put(6,6),get(4)]', expected: '[1,2,-1,-1,4]' },
        { id: 12, input: 'capacity=4, operations=[put(1,1),put(2,2),put(3,3),put(4,4),get(1),get(2),get(3),get(4),put(5,5),get(1),get(2),get(3),get(4),get(5)]', expected: '[1,2,3,4,-1,-1,-1,-1,5]' },
        { id: 13, input: 'capacity=2, operations=[put(1,1),put(2,2),get(1),put(3,3),get(2),put(4,4),get(1),get(3),get(4)]', expected: '[1,-1,-1,3,4]' },
        { id: 14, input: 'capacity=3, operations=[put(1,1),put(2,2),put(3,3),get(1),put(4,4),get(2),put(5,5),get(3),put(6,6),get(4),get(5)]', expected: '[1,2,-1,-1,5]' },
        { id: 15, input: 'capacity=5, operations=[put(1,1),put(2,2),put(3,3),put(4,4),put(5,5),put(6,6),put(7,7),get(1),get(2),get(3),get(4),get(5),get(6),get(7)]', expected: '[-1,-1,-1,-1,-1,6,7]' }
      ]
    }
  };

  const currentProblem = problemSets[exam.title] || problemSets['Two Sum'];
  const visibleTestCases = currentProblem.visibleTestCases;
  const hiddenTestCases = currentProblem.hiddenTestCases;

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

  const handleRunCode = () => {
    setRunning(true);
    setTimeout(() => {
      // Simulate running test cases
      const results = visibleTestCases.map(tc => ({
        ...tc,
        passed: Math.random() > 0.2 // 80% chance of passing
      }));
      setTestResults(results);
      
      const passedCount = results.filter(r => r.passed).length;
      setOutput(`Test Case Results:\nPassed: ${passedCount}/5\n\n${results.map(r => `Test ${r.id}: ${r.passed ? '✓ PASSED' : '✗ FAILED'}`).join('\n')}`);
      setRunning(false);
      toast.success(`Code executed: ${passedCount}/5 test cases passed`);
    }, 1500);
  };

  const handleSubmit = () => {
    setSubmitted(true);
    toast.success('Exam submitted successfully');
    setTimeout(() => {
      onBack();
    }, 2000);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 text-center"
        >
          <CheckCircleIcon className="h-16 w-16 text-green-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Exam Submitted Successfully!
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Your submission has been recorded.
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-6">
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
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Problem Description */}
          <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Problem Description</h3>
            <div className="prose dark:prose-invert max-w-none">
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                {currentProblem.description}
              </p>
              <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 mb-4">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Example:</h4>
                <pre className="text-sm text-gray-700 dark:text-gray-300">
{currentProblem.example}
                </pre>
              </div>
              <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Constraints:</h4>
                <ul className="list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1">
                  {currentProblem.constraints.map((constraint, idx) => (
                    <li key={idx}>{constraint}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Code Editor */}
          <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Solution</h3>
              <select className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white text-sm">
                <option>Java</option>
                <option>Python</option>
                <option>JavaScript</option>
                <option>C++</option>
              </select>
            </div>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full h-64 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-900 dark:text-white font-mono text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              placeholder="Write your solution here..."
            />
            <div className="flex justify-between mt-4">
              <button
                onClick={handleRunCode}
                disabled={running}
                className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
              >
                <PlayIcon className="h-4 w-4 mr-2" />
                {running ? 'Running...' : 'Run Code'}
              </button>
              <button
                onClick={handleSubmit}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Submit
              </button>
            </div>
            {output && (
              <div className="mt-4 p-4 bg-gray-900 dark:bg-gray-950 rounded-lg">
                <h4 className="text-sm font-semibold text-gray-300 mb-2">Output</h4>
                <pre className="text-sm text-green-400 font-mono">{output}</pre>
              </div>
            )}

            {/* Test Cases Section */}
            <div className="mt-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-sm font-semibold text-gray-900 dark:text-white">Test Cases</h4>
                <button
                  onClick={() => setShowHiddenTests(!showHiddenTests)}
                  className="text-xs text-blue-600 hover:text-blue-700 dark:text-blue-400"
                >
                  {showHiddenTests ? 'Hide Hidden Tests' : 'Show Hidden Tests (10)'}
                </button>
              </div>
              
              {/* Visible Test Cases */}
              <div className="space-y-2 mb-4">
                <h5 className="text-xs font-medium text-gray-600 dark:text-gray-400">Visible Test Cases (5)</h5>
                {visibleTestCases.map((testCase, index) => (
                  <div key={testCase.id} className="p-3 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
                          <span className="font-medium">Input:</span> {testCase.input}
                        </p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">
                          <span className="font-medium">Expected:</span> {testCase.expected}
                        </p>
                      </div>
                      {testResults[index] && (
                        <span className={`ml-2 ${testResults[index].passed ? 'text-green-600' : 'text-red-600'}`}>
                          {testResults[index].passed ? '✓' : '✗'}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Hidden Test Cases */}
              {showHiddenTests && (
                <div className="space-y-2">
                  <h5 className="text-xs font-medium text-gray-600 dark:text-gray-400">Hidden Test Cases (10)</h5>
                  {hiddenTestCases.map((testCase) => (
                    <div key={testCase.id} className="p-3 bg-gray-100 dark:bg-gray-800 rounded-lg border border-gray-300 dark:border-gray-600 opacity-60">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
                            <span className="font-medium">Input:</span> {testCase.input}
                          </p>
                          <p className="text-xs text-gray-600 dark:text-gray-400">
                            <span className="font-medium">Expected:</span> {testCase.expected}
                          </p>
                        </div>
                        <span className="ml-2 text-gray-400">?</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodingExam;
