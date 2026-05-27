// frontend/src/components/student/GamingExam.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  PuzzlePieceIcon,
  CheckCircleIcon,
  ClockIcon,
  ArrowLeftIcon,
  TrophyIcon,
  StarIcon
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const GamingExam = ({ exam, onBack }) => {
  const [currentLevel, setCurrentLevel] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(exam.timeLimit * 60);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);

  const levelSets = {
    'Code Runner Challenge': [
      {
        id: 1,
        title: 'Level 1: Warm Up',
        points: 100,
        question: 'Find the missing number in the sequence: 2, 4, 8, 16, ?',
        options: ['24', '32', '40', '48'],
        correct: 1,
        hint: 'Each number is doubled from the previous one.'
      },
      {
        id: 2,
        title: 'Level 2: Pattern Recognition',
        points: 200,
        question: 'What comes next: A, C, F, J, ?',
        options: ['N', 'O', 'P', 'Q'],
        correct: 1,
        hint: 'The pattern adds 2, 3, 4, then 5 letters.'
      },
      {
        id: 3,
        title: 'Level 3: Logic Puzzle',
        points: 300,
        question: 'If all Bloops are Razzles and all Razzles are Lazzles, then all Bloops are definitely Lazzles?',
        options: ['True', 'False', 'Cannot determine', 'Sometimes'],
        correct: 0,
        hint: 'This is a transitive property in logic.'
      },
      {
        id: 4,
        title: 'Level 4: Code Breaker',
        points: 400,
        question: 'Decode: IFMMP = HELLO, then XPSME = ?',
        options: ['WORLD', 'WORD', 'WORK', 'WORM'],
        correct: 0,
        hint: 'Each letter is shifted by 1 in the alphabet.'
      },
      {
        id: 5,
        title: 'Level 5: Master Challenge',
        points: 500,
        question: 'A farmer has 17 sheep. All but 9 die. How many are left?',
        options: ['8', '9', '17', '0'],
        correct: 1,
        hint: 'Read the question carefully - "all but 9".'
      }
    ],
    'Bug Hunt': [
      {
        id: 1,
        title: 'Level 1: Simple Bug',
        points: 100,
        question: 'What is wrong with: if (x = 5) { ... }',
        options: ['Nothing', 'Assignment instead of comparison', 'Missing semicolon', 'Wrong brackets'],
        correct: 1,
        hint: 'Notice the single equals sign.'
      },
      {
        id: 2,
        title: 'Level 2: Array Index',
        points: 200,
        question: 'What is the bug: for (int i = 0; i <= arr.length; i++)',
        options: ['No bug', 'Off-by-one error', 'Wrong comparison', 'Missing increment'],
        correct: 1,
        hint: 'Array indices go from 0 to length-1.'
      },
      {
        id: 3,
        title: 'Level 3: Memory Leak',
        points: 300,
        question: 'What causes memory leaks in JavaScript?',
        options: ['Using let', 'Circular references', 'Using const', 'Arrow functions'],
        correct: 1,
        hint: 'Objects referencing each other prevent garbage collection.'
      },
      {
        id: 4,
        title: 'Level 4: Race Condition',
        points: 400,
        question: 'What is a race condition?',
        options: ['Fast code execution', 'Concurrent access to shared data', 'Code with errors', 'Slow execution'],
        correct: 1,
        hint: 'Happens when multiple threads access data simultaneously.'
      },
      {
        id: 5,
        title: 'Level 5: Null Pointer',
        points: 500,
        question: 'How to prevent null pointer exceptions?',
        options: ['Ignore them', 'Null checks', 'Remove all nulls', 'Use try-catch only'],
        correct: 1,
        hint: 'Always validate before using objects.'
      }
    ],
    'Algorithm Puzzle': [
      {
        id: 1,
        title: 'Level 1: Sorting',
        points: 100,
        question: 'Which sorting algorithm has O(n log n) average time?',
        options: ['Bubble Sort', 'Quick Sort', 'Selection Sort', 'Insertion Sort'],
        correct: 1,
        hint: 'Uses divide and conquer strategy.'
      },
      {
        id: 2,
        title: 'Level 2: Searching',
        points: 200,
        question: 'Binary search requires what condition?',
        options: ['Random access', 'Sorted array', 'Linked list', 'Large array'],
        correct: 1,
        hint: 'Cannot work on unsorted data.'
      },
      {
        id: 3,
        title: 'Level 3: Graph Traversal',
        points: 300,
        question: 'Which uses a queue for traversal?',
        options: ['DFS', 'BFS', 'Both', 'Neither'],
        correct: 1,
        hint: 'Explores level by level.'
      },
      {
        id: 4,
        title: 'Level 4: Dynamic Programming',
        points: 400,
        question: 'What is memoization?',
        options: ['Memory allocation', 'Caching results', 'Memory deallocation', 'Garbage collection'],
        correct: 1,
        hint: 'Stores computed results to avoid recomputation.'
      },
      {
        id: 5,
        title: 'Level 5: Greedy Algorithm',
        points: 500,
        question: 'When does greedy algorithm work best?',
        options: ['Always', 'When local optimal leads to global optimal', 'Never', 'For sorting only'],
        correct: 1,
        hint: 'Makes locally optimal choices at each step.'
      }
    ],
    'Code Golf': [
      {
        id: 1,
        title: 'Level 1: Shortest Code',
        points: 100,
        question: 'Shortest way to check if a number is even in JavaScript?',
        options: ['x % 2 == 0', 'x % 2', 'x % 2 === 0', '!(x % 2)'],
        correct: 3,
        hint: 'Think about using logical NOT.'
      },
      {
        id: 2,
        title: 'Level 2: Array Sum',
        points: 200,
        question: 'Shortest way to sum array in JavaScript?',
        options: ['arr.reduce((a,b)=>a+b)', 'arr.reduce((a,b)=>a+b,0)', 'arr.sum()', 'arr.total()'],
        correct: 1,
        hint: 'Use reduce with initial value.'
      },
      {
        id: 3,
        title: 'Level 3: String Reverse',
        points: 300,
        question: 'Shortest way to reverse string in JavaScript?',
        options: ['s.split("").reverse().join("")', 's.reverse()', 's.flip()', 's.backwards()'],
        correct: 0,
        hint: 'Split, reverse, and join.'
      },
      {
        id: 4,
        title: 'Level 4: Max Value',
        points: 400,
        question: 'Shortest way to find max in array?',
        options: ['Math.max(...arr)', 'arr.max()', 'arr.maximum()', 'arr.top()'],
        correct: 0,
        hint: 'Use spread operator with Math.max.'
      },
      {
        id: 5,
        title: 'Level 5: Unique Values',
        points: 500,
        question: 'Shortest way to get unique values from array?',
        options: ['[...new Set(arr)]', 'arr.unique()', 'arr.distinct()', 'arr.removeDuplicates()'],
        correct: 0,
        hint: 'Use Set constructor.'
      }
    ],
    'Pair Programming': [
      {
        id: 1,
        title: 'Level 1: Collaboration',
        points: 100,
        question: 'What is key to successful pair programming?',
        options: ['Same skill level', 'Communication', 'Same coding style', 'Same language'],
        correct: 1,
        hint: 'Talking through problems is essential.'
      },
      {
        id: 2,
        title: 'Level 2: Driver-Navigator',
        points: 200,
        question: 'What does the navigator do?',
        options: ['Types code', 'Reviews and guides', 'Writes tests', 'Manages git'],
        correct: 1,
        hint: 'Provides direction while driver types.'
      },
      {
        id: 3,
        title: 'Level 3: Conflict Resolution',
        points: 300,
        question: 'How to handle disagreement on approach?',
        options: ['Force your way', 'Discuss and decide', 'Give up', 'Ask manager'],
        correct: 1,
        hint: 'Healthy debate leads to better solutions.'
      },
      {
        id: 4,
        title: 'Level 4: Code Review',
        points: 400,
        question: 'Best practice for code review in pairs?',
        options: ['Skip review', 'Review continuously', 'Review at end', 'Never review'],
        correct: 1,
        hint: 'Real-time feedback is most effective.'
      },
      {
        id: 5,
        title: 'Level 5: Productivity',
        points: 500,
        question: 'How to maintain productivity in pairs?',
        options: ['Work separately', 'Take breaks together', 'Never switch roles', 'Work in silence'],
        correct: 1,
        hint: 'Regular breaks and role switching help.'
      }
    ],
    'Hackathon Sprint': [
      {
        id: 1,
        title: 'Level 1: Planning',
        points: 100,
        question: 'First step in a hackathon?',
        options: ['Start coding', 'Plan and ideate', 'Write tests', 'Deploy'],
        correct: 1,
        hint: 'Proper planning prevents poor performance.'
      },
      {
        id: 2,
        title: 'Level 2: MVP',
        points: 200,
        question: 'What does MVP stand for?',
        options: ['Most Valuable Player', 'Minimum Viable Product', 'Maximum Value Product', 'Main Value Point'],
        correct: 1,
        hint: 'Focus on core features first.'
      },
      {
        id: 3,
        title: 'Level 3: Time Management',
        points: 300,
        question: 'Best strategy for time-limited coding?',
        options: ['Perfect everything', 'Prioritize features', 'Skip testing', 'Work alone'],
        correct: 1,
        hint: 'Focus on what delivers most value.'
      },
      {
        id: 4,
        title: 'Level 4: Team Coordination',
        points: 400,
        question: 'How to coordinate team in hackathon?',
        options: ['No coordination', 'Clear roles and communication', 'Everyone does everything', 'Random assignment'],
        correct: 1,
        hint: 'Defined roles prevent overlap.'
      },
      {
        id: 5,
        title: 'Level 5: Presentation',
        points: 500,
        question: 'What makes a good hackathon pitch?',
        options: ['Long technical details', 'Clear problem-solution-demo', 'Only code', 'No demo'],
        correct: 1,
        hint: 'Show the problem, your solution, and it working.'
      }
    ]
  };

  const levels = levelSets[exam.title] || levelSets['Code Runner Challenge'];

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

  const handleAnswer = (optionIndex) => {
    const currentLvl = levels[currentLevel];
    const isCorrect = optionIndex === currentLvl.correct;

    if (isCorrect) {
      setScore(score + currentLvl.points);
      setAnswers({ ...answers, [currentLvl.id]: optionIndex });
      toast.success(`Correct! +${currentLvl.points} points`);
      
      if (currentLevel < levels.length - 1) {
        setTimeout(() => setCurrentLevel(currentLevel + 1), 1000);
      } else {
        setTimeout(handleSubmit, 1000);
      }
    } else {
      setLives(lives - 1);
      toast.error('Wrong answer! Try again.');
      
      if (lives <= 1) {
        setTimeout(handleSubmit, 1000);
      }
    }
  };

  const handleSubmit = () => {
    setSubmitted(true);
    toast.success('Game completed!');
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 text-center max-w-md"
        >
          <TrophyIcon className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Game Completed!
          </h2>
          <div className="text-4xl font-bold text-pink-600 my-4">
            {score} points
          </div>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Levels completed: {Object.keys(answers).length}/{levels.length}
          </p>
          <div className="flex justify-center mb-4">
            {[1, 2, 3].map((star) => (
              <StarIcon
                key={star}
                className={`h-6 w-6 ${star <= Math.ceil(score / 500) ? 'text-yellow-500' : 'text-gray-300'}`}
              />
            ))}
          </div>
          <button
            onClick={onBack}
            className="px-6 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-colors"
          >
            Back to Exams
          </button>
        </motion.div>
      </div>
    );
  }

  const currentLvl = levels[currentLevel];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 py-6">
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
            <div className="flex items-center px-4 py-2 bg-pink-100 dark:bg-pink-900/20 rounded-lg">
              <TrophyIcon className="h-5 w-5 text-pink-600 mr-2" />
              <span className="font-bold text-pink-700 dark:text-pink-300">{score}</span>
            </div>
            <div className="flex items-center">
              {[1, 2, 3].map((life) => (
                <div
                  key={life}
                  className={`w-3 h-3 rounded-full mx-1 ${life <= lives ? 'bg-red-500' : 'bg-gray-300'}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Game Interface */}
        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-8">
          {/* Level Progress */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{currentLvl.title}</h3>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                Level {currentLevel + 1}/{levels.length}
              </span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-pink-500 to-purple-500 h-2 rounded-full transition-all"
                style={{ width: `${((currentLevel + 1) / levels.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Question */}
          <div className="mb-8">
            <div className="bg-gradient-to-r from-pink-50 to-purple-50 dark:from-pink-900/20 dark:to-purple-900/20 rounded-xl p-6 mb-6">
              <p className="text-xl font-semibold text-gray-900 dark:text-white text-center">
                {currentLvl.question}
              </p>
            </div>

            {/* Points */}
            <div className="text-center mb-6">
              <span className="inline-flex items-center px-4 py-2 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 rounded-full">
                <StarIcon className="h-4 w-4 mr-2" />
                {currentLvl.points} points
              </span>
            </div>

            {/* Options */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentLvl.options.map((option, index) => (
                <motion.button
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => handleAnswer(index)}
                  className="p-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl hover:border-pink-500 hover:bg-pink-50 dark:hover:bg-pink-900/20 transition-all text-left"
                >
                  <span className="text-gray-700 dark:text-gray-300 font-medium">{option}</span>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Hint */}
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
            <p className="text-sm text-blue-800 dark:text-blue-200">
              <strong>💡 Hint:</strong> {currentLvl.hint}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GamingExam;
