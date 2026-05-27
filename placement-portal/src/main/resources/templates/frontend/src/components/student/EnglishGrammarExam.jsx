// frontend/src/components/student/EnglishGrammarExam.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  BookOpenIcon,
  CheckCircleIcon,
  ClockIcon,
  ArrowLeftIcon
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const EnglishGrammarExam = ({ exam, onBack }) => {
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(exam.timeLimit * 60);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const questionSets = {
    'Grammar Basics': [
      {
        id: 1,
        question: 'Choose the correct form: "She ___ to the store yesterday."',
        options: ['go', 'goes', 'went', 'gone'],
        correct: 2
      },
      {
        id: 2,
        question: 'Identify the correct sentence:',
        options: [
          'He don\'t like coffee.',
          'He doesn\'t likes coffee.',
          'He doesn\'t like coffee.',
          'He not like coffee.'
        ],
        correct: 2
      },
      {
        id: 3,
        question: 'Choose the correct preposition: "The book is ___ the table."',
        options: ['in', 'on', 'at', 'to'],
        correct: 1
      },
      {
        id: 4,
        question: 'Select the correct verb form: "If I ___ you, I would accept the offer."',
        options: ['was', 'am', 'were', 'be'],
        correct: 2
      },
      {
        id: 5,
        question: 'Choose the correct article: "___ apple a day keeps the doctor away."',
        options: ['A', 'An', 'The', 'No article'],
        correct: 1
      },
      {
        id: 6,
        question: 'Identify the correct sentence:',
        options: [
          'The team is playing well.',
          'The team are playing well.',
          'The team be playing well.',
          'The team playing well.'
        ],
        correct: 0
      },
      {
        id: 7,
        question: 'Choose the correct form: "They have ___ working here for five years."',
        options: ['be', 'been', 'being', 'is'],
        correct: 1
      },
      {
        id: 8,
        question: 'Select the correct pronoun: "___ is going to the party with me."',
        options: ['He', 'Him', 'His', 'Himself'],
        correct: 0
      },
      {
        id: 9,
        question: 'Choose the correct conjunction:',
        options: ['but', 'because', 'although', 'All of the above'],
        correct: 3
      },
      {
        id: 10,
        question: 'Identify the correct sentence:',
        options: [
          'She has completed her homework yesterday.',
          'She completed her homework yesterday.',
          'She did completed her homework yesterday.',
          'She had completed her homework yesterday.'
        ],
        correct: 1
      },
      {
        id: 11,
        question: 'Choose the correct tense: "I ___ my homework when you called."',
        options: ['do', 'did', 'was doing', 'have done'],
        correct: 2
      },
      {
        id: 12,
        question: 'Select the correct form: "Neither John nor his friends ___ coming."',
        options: ['is', 'are', 'was', 'were'],
        correct: 1
      },
      {
        id: 13,
        question: 'Choose the correct preposition: "She is good ___ mathematics."',
        options: ['in', 'at', 'on', 'with'],
        correct: 1
      },
      {
        id: 14,
        question: 'Identify the correct sentence:',
        options: [
          'The news are shocking.',
          'The news is shocking.',
          'The news be shocking.',
          'The news were shocking.'
        ],
        correct: 1
      },
      {
        id: 15,
        question: 'Choose the correct form: "He ___ the exam last year."',
        options: ['passed', 'has passed', 'had passed', 'passing'],
        correct: 0
      },
      {
        id: 16,
        question: 'Select the correct article: "___ sun rises in the east."',
        options: ['A', 'An', 'The', 'No article'],
        correct: 2
      },
      {
        id: 17,
        question: 'Choose the correct form: "Each of the students ___ a book."',
        options: ['have', 'has', 'having', 'had'],
        correct: 1
      },
      {
        id: 18,
        question: 'Identify the correct sentence:',
        options: [
          'I have seen him yesterday.',
          'I saw him yesterday.',
          'I had seen him yesterday.',
          'I was seeing him yesterday.'
        ],
        correct: 1
      },
      {
        id: 19,
        question: 'Choose the correct preposition: "She is afraid ___ spiders."',
        options: ['from', 'of', 'with', 'at'],
        correct: 1
      },
      {
        id: 20,
        question: 'Select the correct form: "The children ___ playing in the garden."',
        options: ['is', 'are', 'was', 'be'],
        correct: 1
      },
      {
        id: 21,
        question: 'Choose the correct tense: "By next year, I ___ my degree."',
        options: ['will complete', 'will have completed', 'will be completing', 'complete'],
        correct: 1
      },
      {
        id: 22,
        question: 'Identify the correct sentence:',
        options: [
          'One of the students are absent.',
          'One of the students is absent.',
          'One of the students were absent.',
          'One of the students be absent.'
        ],
        correct: 1
      },
      {
        id: 23,
        question: 'Choose the correct form: "I wish I ___ a car."',
        options: ['have', 'had', 'having', 'will have'],
        correct: 1
      },
      {
        id: 24,
        question: 'Select the correct preposition: "He is interested ___ music."',
        options: ['in', 'at', 'on', 'with'],
        correct: 0
      },
      {
        id: 25,
        question: 'Choose the correct form: "The police ___ investigating the case."',
        options: ['is', 'are', 'was', 'were'],
        correct: 1
      },
      {
        id: 26,
        question: 'Identify the correct sentence:',
        options: [
          'The furniture are expensive.',
          'The furniture is expensive.',
          'The furniture be expensive.',
          'The furniture were expensive.'
        ],
        correct: 1
      },
      {
        id: 27,
        question: 'Choose the correct form: "She suggested ___ a break."',
        options: ['take', 'to take', 'taking', 'took'],
        correct: 2
      },
      {
        id: 28,
        question: 'Select the correct article: "___ Himalayas are the highest mountains."',
        options: ['A', 'An', 'The', 'No article'],
        correct: 2
      },
      {
        id: 29,
        question: 'Choose the correct form: "I look forward to ___ you."',
        options: ['meet', 'meeting', 'met', 'have met'],
        correct: 1
      },
      {
        id: 30,
        question: 'Identify the correct sentence:',
        options: [
          'Mathematics are my favorite subject.',
          'Mathematics is my favorite subject.',
          'Mathematics be my favorite subject.',
          'Mathematics were my favorite subject.'
        ],
        correct: 1
      }
    ],
    'Sentence Correction': [
      {
        id: 1,
        question: 'Correct the sentence: "He don\'t know nothing about it."',
        options: [
          'He doesn\'t know nothing about it.',
          'He doesn\'t know anything about it.',
          'He don\'t know anything about it.',
          'He didn\'t know nothing about it.'
        ],
        correct: 1
      },
      {
        id: 2,
        question: 'Correct the sentence: "She gave me a good advices."',
        options: [
          'She gave me a good advice.',
          'She gave me good advices.',
          'She gave me good advice.',
          'She gave me a good advise.'
        ],
        correct: 2
      },
      {
        id: 3,
        question: 'Correct the sentence: "The news are bad."',
        options: [
          'The news is bad.',
          'The news were bad.',
          'The news be bad.',
          'The news are being bad.'
        ],
        correct: 0
      },
      {
        id: 4,
        question: 'Correct the sentence: "I have seen him yesterday."',
        options: [
          'I saw him yesterday.',
          'I had seen him yesterday.',
          'I was seeing him yesterday.',
          'I have been seeing him yesterday.'
        ],
        correct: 0
      },
      {
        id: 5,
        question: 'Correct the sentence: "One of the students are absent."',
        options: [
          'One of the students is absent.',
          'One of the students were absent.',
          'One of the students be absent.',
          'One of the students was absent.'
        ],
        correct: 0
      },
      {
        id: 6,
        question: 'Correct the sentence: "She is more smarter than her sister."',
        options: [
          'She is smarter than her sister.',
          'She is more smart than her sister.',
          'She is most smart than her sister.',
          'She is smartest than her sister.'
        ],
        correct: 0
      },
      {
        id: 7,
        question: 'Correct the sentence: "He has completed his work yesterday."',
        options: [
          'He completed his work yesterday.',
          'He had completed his work yesterday.',
          'He was completing his work yesterday.',
          'He has been completing his work yesterday.'
        ],
        correct: 0
      },
      {
        id: 8,
        question: 'Correct the sentence: "The team is playing well together."',
        options: [
          'The team are playing well together.',
          'The team be playing well together.',
          'The team were playing well together.',
          'The team playing well together.'
        ],
        correct: 0
      },
      {
        id: 9,
        question: 'Correct the sentence: "I prefer tea than coffee."',
        options: [
          'I prefer tea to coffee.',
          'I prefer tea over coffee.',
          'I prefer tea rather coffee.',
          'I prefer tea more than coffee.'
        ],
        correct: 0
      },
      {
        id: 10,
        question: 'Correct the sentence: "She is one of the best student."',
        options: [
          'She is one of the best students.',
          'She is one of the better student.',
          'She is one of the bests student.',
          'She is one of the best students\'s.'
        ],
        correct: 0
      },
      {
        id: 11,
        question: 'Correct the sentence: "Neither John nor his friends is coming."',
        options: [
          'Neither John nor his friends are coming.',
          'Neither John nor his friends were coming.',
          'Neither John nor his friends be coming.',
          'Neither John nor his friends was coming.'
        ],
        correct: 0
      },
      {
        id: 12,
        question: 'Correct the sentence: "The furniture are expensive."',
        options: [
          'The furniture is expensive.',
          'The furniture were expensive.',
          'The furniture be expensive.',
          'The furniture was expensive.'
        ],
        correct: 0
      },
      {
        id: 13,
        question: 'Correct the sentence: "I have a lot of works to do."',
        options: [
          'I have a lot of work to do.',
          'I have lots of works to do.',
          'I have many works to do.',
          'I have much works to do.'
        ],
        correct: 0
      },
      {
        id: 14,
        question: 'Correct the sentence: "He is working here since 2010."',
        options: [
          'He has been working here since 2010.',
          'He is working here from 2010.',
          'He was working here since 2010.',
          'He had been working here since 2010.'
        ],
        correct: 0
      },
      {
        id: 15,
        question: 'Correct the sentence: "She is very beautiful than her sister."',
        options: [
          'She is more beautiful than her sister.',
          'She is most beautiful than her sister.',
          'She is beautifuler than her sister.',
          'She is beautifuller than her sister.'
        ],
        correct: 0
      },
      {
        id: 16,
        question: 'Correct the sentence: "Each of the students have a book."',
        options: [
          'Each of the students has a book.',
          'Each of the students having a book.',
          'Each of the students had a book.',
          'Each of the students having a book.'
        ],
        correct: 0
      },
      {
        id: 17,
        question: 'Correct the sentence: "I look forward to see you."',
        options: [
          'I look forward to seeing you.',
          'I look forward to saw you.',
          'I look forward to seeing of you.',
          'I look forward to see of you.'
        ],
        correct: 0
      },
      {
        id: 18,
        question: 'Correct the sentence: "The police is investigating."',
        options: [
          'The police are investigating.',
          'The police was investigating.',
          'The police be investigating.',
          'The police were investigating.'
        ],
        correct: 0
      },
      {
        id: 19,
        question: 'Correct the sentence: "She suggested that we takes a break."',
        options: [
          'She suggested that we take a break.',
          'She suggested that we took a break.',
          'She suggested that we taking a break.',
          'She suggested that we taken a break.'
        ],
        correct: 0
      },
      {
        id: 20,
        question: 'Correct the sentence: "I wish I have a car."',
        options: [
          'I wish I had a car.',
          'I wish I has a car.',
          'I wish I having a car.',
          'I wish I will have a car.'
        ],
        correct: 0
      },
      {
        id: 21,
        question: 'Correct the sentence: "He is one of the tallest boy in the class."',
        options: [
          'He is one of the tallest boys in the class.',
          'He is one of the taller boy in the class.',
          'He is one of the tallest boys in the class.',
          'He is one of the tallest boy in classes.'
        ],
        correct: 0
      },
      {
        id: 22,
        question: 'Correct the sentence: "The number of students are increasing."',
        options: [
          'The number of students is increasing.',
          'The number of students were increasing.',
          'The number of students be increasing.',
          'The number of students was increasing.'
        ],
        correct: 0
      },
      {
        id: 23,
        question: 'Correct the sentence: "She enjoys to read books."',
        options: [
          'She enjoys reading books.',
          'She enjoys to reading books.',
          'She enjoys read books.',
          'She enjoys reading of books.'
        ],
        correct: 0
      },
      {
        id: 24,
        question: 'Correct the sentence: "He is capable to do the work."',
        options: [
          'He is capable of doing the work.',
          'He is capable to doing the work.',
          'He is capable for doing the work.',
          'He is capable at doing the work.'
        ],
        correct: 0
      },
      {
        id: 25,
        question: 'Correct the sentence: "I am used to get up early."',
        options: [
          'I am used to getting up early.',
          'I am used to getting up early.',
          'I am used to get up early.',
          'I am used to got up early.'
        ],
        correct: 0
      }
    ],
    'Reading Comprehension': [
      {
        id: 1,
        question: 'Read the passage: "Climate change is one of the most pressing issues of our time. It affects every country and every person." What is the main topic?',
        options: ['Climate change', 'Economic growth', 'Technology', 'Education'],
        correct: 0
      },
      {
        id: 2,
        question: 'Based on the passage, who is affected by climate change?',
        options: ['Only developed countries', 'Only developing countries', 'Every country and person', 'Only future generations'],
        correct: 2
      },
      {
        id: 3,
        question: 'Read: "The internet has revolutionized how we communicate, work, and learn." What has the internet revolutionized?',
        options: ['Only communication', 'Only work', 'Communication, work, and learning', 'Only learning'],
        correct: 2
      },
      {
        id: 4,
        question: 'Read: "Artificial intelligence is transforming industries from healthcare to finance." Which industries are mentioned?',
        options: ['Only healthcare', 'Only finance', 'Healthcare and finance', 'Technology and education'],
        correct: 2
      },
      {
        id: 5,
        question: 'Read: "Renewable energy sources like solar and wind are becoming increasingly important." What is becoming important?',
        options: ['Fossil fuels', 'Renewable energy sources', 'Nuclear energy', 'Traditional energy'],
        correct: 1
      },
      {
        id: 6,
        question: 'Read: "The COVID-19 pandemic has changed how we work and interact with others." What has changed?',
        options: ['Only work', 'Only interactions', 'Work and interactions', 'Neither work nor interactions'],
        correct: 2
      },
      {
        id: 7,
        question: 'Read: "Education is the key to unlocking human potential and driving progress." What does education unlock?',
        options: ['Human potential', 'Economic growth', 'Technology', 'Social media'],
        correct: 0
      },
      {
        id: 8,
        question: 'Read: "Space exploration has expanded our understanding of the universe." What has expanded?',
        options: ['Our planet', 'Our understanding of the universe', 'Technology', 'Communication'],
        correct: 1
      },
      {
        id: 9,
        question: 'Read: "Social media has transformed how people connect and share information." What has social media transformed?',
        options: ['Only connections', 'Only information sharing', 'Connections and information sharing', 'Neither connections nor information'],
        correct: 2
      },
      {
        id: 10,
        question: 'Read: "Globalization has connected economies and cultures around the world." What has globalization connected?',
        options: ['Only economies', 'Only cultures', 'Economies and cultures', 'Neither economies nor cultures'],
        correct: 2
      },
      {
        id: 11,
        question: 'Read: "Biodiversity is essential for maintaining healthy ecosystems." What is biodiversity essential for?',
        options: ['Economic growth', 'Healthy ecosystems', 'Technology', 'Urban development'],
        correct: 1
      },
      {
        id: 12,
        question: 'Read: "Mental health is as important as physical health for overall well-being." What is as important as physical health?',
        options: ['Social health', 'Mental health', 'Spiritual health', 'Emotional health'],
        correct: 1
      },
      {
        id: 13,
        question: 'Read: "Automation is changing the nature of work and the skills needed." What is automation changing?',
        options: ['Only work', 'Only skills', 'Work and skills', 'Neither work nor skills'],
        correct: 2
      },
      {
        id: 14,
        question: 'Read: "Urbanization is leading to both opportunities and challenges for cities." What is urbanization leading to?',
        options: ['Only opportunities', 'Only challenges', 'Opportunities and challenges', 'Neither opportunities nor challenges'],
        correct: 2
      },
      {
        id: 15,
        question: 'Read: "Digital literacy is becoming essential in the modern workplace." What is becoming essential?',
        options: ['Traditional literacy', 'Digital literacy', 'Technical skills', 'Communication skills'],
        correct: 1
      },
      {
        id: 16,
        question: 'Read: "Sustainable development aims to meet present needs without compromising future generations." What does sustainable development aim to do?',
        options: ['Ignore future generations', 'Compromise future generations', 'Not compromise future generations', 'Focus only on present needs'],
        correct: 2
      },
      {
        id: 17,
        question: 'Read: "Remote work has become more common in recent years." What has become more common?',
        options: ['Office work', 'Remote work', 'Hybrid work', 'Freelance work'],
        correct: 1
      },
      {
        id: 18,
        question: 'Read: "Cybersecurity is critical for protecting digital assets and information." What is cybersecurity critical for?',
        options: ['Physical assets', 'Digital assets and information', 'Financial assets', 'Personal assets'],
        correct: 1
      },
      {
        id: 19,
        question: 'Read: "Genetic engineering has the potential to cure genetic diseases." What does genetic engineering have the potential to cure?',
        options: ['All diseases', 'Genetic diseases', 'Infectious diseases', 'Chronic diseases'],
        correct: 1
      },
      {
        id: 20,
        question: 'Read: "Cultural exchange programs promote understanding between different nations." What do cultural exchange programs promote?',
        options: ['Conflict', 'Understanding', 'Misunderstanding', 'Isolation'],
        correct: 1
      }
    ],
    'Vocabulary Builder': [
      {
        id: 1,
        question: 'What does "ubiquitous" mean?',
        options: ['Rare', 'Present everywhere', 'Ancient', 'Modern'],
        correct: 1
      },
      {
        id: 2,
        question: 'What does "ephemeral" mean?',
        options: ['Permanent', 'Lasting a short time', 'Eternal', 'Ancient'],
        correct: 1
      },
      {
        id: 3,
        question: 'What does "pragmatic" mean?',
        options: ['Idealistic', 'Practical', 'Theoretical', 'Emotional'],
        correct: 1
      },
      {
        id: 4,
        question: 'What does "resilient" mean?',
        options: ['Fragile', 'Able to recover quickly', 'Weak', 'Permanent'],
        correct: 1
      },
      {
        id: 5,
        question: 'What does "meticulous" mean?',
        options: ['Careless', 'Very careful', 'Fast', 'Slow'],
        correct: 1
      },
      {
        id: 6,
        question: 'What does "ambiguous" mean?',
        options: ['Clear', 'Unclear', 'Certain', 'Obvious'],
        correct: 1
      },
      {
        id: 7,
        question: 'What does "eloquent" mean?',
        options: ['Poor speaker', 'Fluent and persuasive', 'Silent', 'Confused'],
        correct: 1
      },
      {
        id: 8,
        question: 'What does "diligent" mean?',
        options: ['Lazy', 'Hardworking', 'Careless', 'Slow'],
        correct: 1
      },
      {
        id: 9,
        question: 'What does "innovative" mean?',
        options: ['Traditional', 'New and creative', 'Old-fashioned', 'Boring'],
        correct: 1
      },
      {
        id: 10,
        question: 'What does "comprehensive" mean?',
        options: ['Incomplete', 'Complete and thorough', 'Partial', 'Brief'],
        correct: 1
      },
      {
        id: 11,
        question: 'What does "versatile" mean?',
        options: ['Limited', 'Able to adapt', 'Fixed', 'Rigid'],
        correct: 1
      },
      {
        id: 12,
        question: 'What does "conscientious" mean?',
        options: ['Careless', 'Careful and thorough', 'Lazy', 'Quick'],
        correct: 1
      },
      {
        id: 13,
        question: 'What does "articulate" mean?',
        options: ['Unclear', 'Clear and expressive', 'Silent', 'Confused'],
        correct: 1
      },
      {
        id: 14,
        question: 'What does "profound" mean?',
        options: ['Shallow', 'Deep and meaningful', 'Simple', 'Obvious'],
        correct: 1
      },
      {
        id: 15,
        question: 'What does "meticulous" mean?',
        options: ['Careless', 'Very careful', 'Fast', 'Slow'],
        correct: 1
      },
      {
        id: 16,
        question: 'What does "astute" mean?',
        options: ['Foolish', 'Sharp and clever', 'Slow', 'Confused'],
        correct: 1
      },
      {
        id: 17,
        question: 'What does "benevolent" mean?',
        options: ['Cruel', 'Kind and generous', 'Mean', 'Selfish'],
        correct: 1
      },
      {
        id: 18,
        question: 'What does "candid" mean?',
        options: ['Dishonest', 'Honest and direct', 'Secretive', 'Rude'],
        correct: 1
      },
      {
        id: 19,
        question: 'What does "diligent" mean?',
        options: ['Lazy', 'Hardworking', 'Careless', 'Slow'],
        correct: 1
      },
      {
        id: 20,
        question: 'What does "empathetic" mean?',
        options: ['Unfeeling', 'Understanding others\' feelings', 'Selfish', 'Cold'],
        correct: 1
      },
      {
        id: 21,
        question: 'What does "tenacious" mean?',
        options: ['Giving up easily', 'Persistent', 'Lazy', 'Weak'],
        correct: 1
      },
      {
        id: 22,
        question: 'What does "sagacious" mean?',
        options: ['Foolish', 'Wise', 'Young', 'Inexperienced'],
        correct: 1
      },
      {
        id: 23,
        question: 'What does "gregarious" mean?',
        options: ['Solitary', 'Sociable', 'Quiet', 'Shy'],
        correct: 1
      },
      {
        id: 24,
        question: 'What does "laconic" mean?',
        options: ['Talkative', 'Using few words', 'Loud', 'Confused'],
        correct: 1
      },
      {
        id: 25,
        question: 'What does "magnanimous" mean?',
        options: ['Petty', 'Generous and forgiving', 'Selfish', 'Cruel'],
        correct: 1
      },
      {
        id: 26,
        question: 'What does "obsequious" mean?',
        options: ['Independent', 'Excessively submissive', 'Bold', 'Proud'],
        correct: 1
      },
      {
        id: 27,
        question: 'What does "quixotic" mean?',
        options: ['Practical', 'Idealistic but impractical', 'Realistic', 'Boring'],
        correct: 1
      },
      {
        id: 28,
        question: 'What does "recalcitrant" mean?',
        options: ['Obedient', 'Uncooperative', 'Friendly', 'Helpful'],
        correct: 1
      },
      {
        id: 29,
        question: 'What does "sycophant" mean?',
        options: ['Independent', 'Flatterer for gain', 'Honest', 'Brave'],
        correct: 1
      },
      {
        id: 30,
        question: 'What does "zealous" mean?',
        options: ['Lazy', 'Enthusiastic', 'Bored', 'Indifferent'],
        correct: 1
      },
      {
        id: 31,
        question: 'What does "aberrant" mean?',
        options: ['Normal', 'Deviating from the norm', 'Common', 'Expected'],
        correct: 1
      },
      {
        id: 32,
        question: 'What does "belligerent" mean?',
        options: ['Peaceful', 'Hostile', 'Friendly', 'Calm'],
        correct: 1
      },
      {
        id: 33,
        question: 'What does "cogent" mean?',
        options: ['Weak', 'Clear and convincing', 'Confusing', 'Irrelevant'],
        correct: 1
      },
      {
        id: 34,
        question: 'What does "deleterious" mean?',
        options: ['Beneficial', 'Harmful', 'Neutral', 'Positive'],
        correct: 1
      },
      {
        id: 35,
        question: 'What does "efficacious" mean?',
        options: ['Ineffective', 'Effective', 'Useless', 'Weak'],
        correct: 1
      },
      {
        id: 36,
        question: 'What does "fastidious" mean?',
        options: ['Careless', 'Very attentive to detail', 'Quick', 'Slow'],
        correct: 1
      },
      {
        id: 37,
        question: 'What does "gregarious" mean?',
        options: ['Solitary', 'Sociable', 'Quiet', 'Shy'],
        correct: 1
      },
      {
        id: 38,
        question: 'What does "iconoclast" mean?',
        options: ['Traditional', 'Attacker of beliefs', 'Follower', 'Believer'],
        correct: 1
      },
      {
        id: 39,
        question: 'What does "juxtapose" mean?',
        options: ['Combine', 'Place side by side', 'Separate', 'Hide'],
        correct: 1
      },
      {
        id: 40,
        question: 'What does "kinetic" mean?',
        options: ['Still', 'Relating to motion', 'Heavy', 'Light'],
        correct: 1
      }
    ],
    'Synonyms and Antonyms': [
      {
        id: 1,
        question: 'What is a synonym for "happy"?',
        options: ['Sad', 'Joyful', 'Angry', 'Tired'],
        correct: 1
      },
      {
        id: 2,
        question: 'What is an antonym for "happy"?',
        options: ['Joyful', 'Sad', 'Excited', 'Content'],
        correct: 1
      },
      {
        id: 3,
        question: 'What is a synonym for "big"?',
        options: ['Small', 'Large', 'Tiny', 'Little'],
        correct: 1
      },
      {
        id: 4,
        question: 'What is an antonym for "big"?',
        options: ['Large', 'Huge', 'Small', 'Giant'],
        correct: 2
      },
      {
        id: 5,
        question: 'What is a synonym for "fast"?',
        options: ['Slow', 'Quick', 'Lazy', 'Tired'],
        correct: 1
      },
      {
        id: 6,
        question: 'What is an antonym for "fast"?',
        options: ['Quick', 'Rapid', 'Slow', 'Speedy'],
        correct: 2
      },
      {
        id: 7,
        question: 'What is a synonym for "beautiful"?',
        options: ['Ugly', 'Pretty', 'Plain', 'Dull'],
        correct: 1
      },
      {
        id: 8,
        question: 'What is an antonym for "beautiful"?',
        options: ['Pretty', 'Attractive', 'Ugly', 'Lovely'],
        correct: 2
      },
      {
        id: 9,
        question: 'What is a synonym for "smart"?',
        options: ['Stupid', 'Intelligent', 'Foolish', 'Dumb'],
        correct: 1
      },
      {
        id: 10,
        question: 'What is an antonym for "smart"?',
        options: ['Intelligent', 'Clever', 'Stupid', 'Bright'],
        correct: 2
      },
      {
        id: 11,
        question: 'What is a synonym for "brave"?',
        options: ['Cowardly', 'Courageous', 'Fearful', 'Scared'],
        correct: 1
      },
      {
        id: 12,
        question: 'What is an antonym for "brave"?',
        options: ['Courageous', 'Bold', 'Cowardly', 'Fearless'],
        correct: 2
      },
      {
        id: 13,
        question: 'What is a synonym for "rich"?',
        options: ['Poor', 'Wealthy', 'Broke', 'Destitute'],
        correct: 1
      },
      {
        id: 14,
        question: 'What is an antonym for "rich"?',
        options: ['Wealthy', 'Affluent', 'Poor', 'Prosperous'],
        correct: 2
      },
      {
        id: 15,
        question: 'What is a synonym for "cold"?',
        options: ['Hot', 'Cool', 'Warm', 'Freezing'],
        correct: 1
      },
      {
        id: 16,
        question: 'What is an antonym for "cold"?',
        options: ['Cool', 'Chilly', 'Hot', 'Frosty'],
        correct: 2
      },
      {
        id: 17,
        question: 'What is a synonym for "hard"?',
        options: ['Soft', 'Difficult', 'Easy', 'Simple'],
        correct: 1
      },
      {
        id: 18,
        question: 'What is an antonym for "hard"?',
        options: ['Difficult', 'Tough', 'Soft', 'Rough'],
        correct: 2
      },
      {
        id: 19,
        question: 'What is a synonym for "new"?',
        options: ['Old', 'Fresh', 'Ancient', 'Aged'],
        correct: 1
      },
      {
        id: 20,
        question: 'What is an antonym for "new"?',
        options: ['Fresh', 'Modern', 'Old', 'Recent'],
        correct: 2
      },
      {
        id: 21,
        question: 'What is a synonym for "good"?',
        options: ['Bad', 'Excellent', 'Poor', 'Terrible'],
        correct: 1
      },
      {
        id: 22,
        question: 'What is an antonym for "good"?',
        options: ['Excellent', 'Great', 'Bad', 'Fine'],
        correct: 2
      },
      {
        id: 23,
        question: 'What is a synonym for "loud"?',
        options: ['Quiet', 'Noisy', 'Silent', 'Soft'],
        correct: 1
      },
      {
        id: 24,
        question: 'What is an antonym for "loud"?',
        options: ['Noisy', 'Boisterous', 'Quiet', 'Deafening'],
        correct: 2
      },
      {
        id: 25,
        question: 'What is a synonym for "clean"?',
        options: ['Dirty', 'Spotless', 'Filthy', 'Messy'],
        correct: 1
      },
      {
        id: 26,
        question: 'What is an antonym for "clean"?',
        options: ['Spotless', 'Pure', 'Dirty', 'Tidy'],
        correct: 2
      },
      {
        id: 27,
        question: 'What is a synonym for "kind"?',
        options: ['Cruel', 'Benevolent', 'Mean', 'Harsh'],
        correct: 1
      },
      {
        id: 28,
        question: 'What is an antonym for "kind"?',
        options: ['Benevolent', 'Gentle', 'Cruel', 'Nice'],
        correct: 2
      },
      {
        id: 29,
        question: 'What is a synonym for "strong"?',
        options: ['Weak', 'Powerful', 'Frail', 'Feeble'],
        correct: 1
      },
      {
        id: 30,
        question: 'What is an antonym for "strong"?',
        options: ['Powerful', 'Mighty', 'Weak', 'Robust'],
        correct: 2
      }
    ],
    'Paragraph Completion': [
      {
        id: 1,
        question: 'Complete the paragraph: "The internet has revolutionized communication. ___."',
        options: [
          'It has made communication slower.',
          'It has made communication faster and easier.',
          'It has stopped communication.',
          'It has no effect on communication.'
        ],
        correct: 1
      },
      {
        id: 2,
        question: 'Complete the paragraph: "Climate change is a global issue. ___."',
        options: [
          'It only affects developed countries.',
          'It affects every country and person.',
          'It is not a real problem.',
          'It will solve itself.'
        ],
        correct: 1
      },
      {
        id: 3,
        question: 'Complete the paragraph: "Education is important for success. ___."',
        options: [
          'It is not necessary.',
          'It provides knowledge and skills.',
          'It is a waste of time.',
          'Only rich people need it.'
        ],
        correct: 1
      },
      {
        id: 4,
        question: 'Complete the paragraph: "Technology has changed how we work. ___."',
        options: [
          'It has made work impossible.',
          'It has improved productivity and efficiency.',
          'It has no impact on work.',
          'It has made work slower.'
        ],
        correct: 1
      },
      {
        id: 5,
        question: 'Complete the paragraph: "Health is wealth. ___."',
        options: [
          'Money is more important.',
          'Good health is essential for a good life.',
          'Health doesn\'t matter.',
          'We can buy health.'
        ],
        correct: 1
      },
      {
        id: 6,
        question: 'Complete the paragraph: "Renewable energy is the future. ___."',
        options: [
          'Fossil fuels are better.',
          'It is sustainable and clean.',
          'It is too expensive.',
          'It doesn\'t work.'
        ],
        correct: 1
      },
      {
        id: 7,
        question: 'Complete the paragraph: "Social media connects people. ___."',
        options: [
          'It isolates people.',
          'It helps people stay connected globally.',
          'It is useless.',
          'It is dangerous.'
        ],
        correct: 1
      },
      {
        id: 8,
        question: 'Complete the paragraph: "Artificial intelligence is advancing. ___."',
        options: [
          'It is not progressing.',
          'It is transforming industries.',
          'It is a myth.',
          'It will destroy jobs.'
        ],
        correct: 1
      },
      {
        id: 9,
        question: 'Complete the paragraph: "Globalization has benefits. ___."',
        options: [
          'It has no benefits.',
          'It promotes economic growth and cultural exchange.',
          'It only harms local businesses.',
          'It is not happening.'
        ],
        correct: 1
      },
      {
        id: 10,
        question: 'Complete the paragraph: "Mental health matters. ___."',
        options: [
          'It is not important.',
          'It affects overall well-being.',
          'Only physical health matters.',
          'It is a sign of weakness.'
        ],
        correct: 1
      },
      {
        id: 11,
        question: 'Complete the paragraph: "Remote work is becoming popular. ___."',
        options: [
          'No one likes it.',
          'It offers flexibility and work-life balance.',
          'It is less productive.',
          'It is only for tech companies.'
        ],
        correct: 1
      },
      {
        id: 12,
        question: 'Complete the paragraph: "Cybersecurity is crucial. ___."',
        options: [
          'It is not needed.',
          'It protects digital assets and information.',
          'Only companies need it.',
          'It is too expensive.'
        ],
        correct: 1
      },
      {
        id: 13,
        question: 'Complete the paragraph: "Sustainable development is important. ___."',
        options: [
          'It harms the environment.',
          'It ensures resources for future generations.',
          'It is not necessary.',
          'It is too expensive.'
        ],
        correct: 1
      },
      {
        id: 14,
        question: 'Complete the paragraph: "Cultural diversity enriches society. ___."',
        options: [
          'It causes conflict.',
          'It promotes understanding and innovation.',
          'It is not important.',
          'It should be avoided.'
        ],
        correct: 1
      },
      {
        id: 15,
        question: 'Complete the paragraph: "Lifelong learning is essential. ___."',
        options: [
          'Learning stops after school.',
          'It helps adapt to changing world.',
          'It is a waste of time.',
          'Only students need to learn.'
        ],
        correct: 1
      }
    ]
  };

  const questions = questionSets[exam.title] || questionSets['Grammar Basics'];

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

  const handleAnswerChange = (questionId, optionIndex) => {
    setAnswers({ ...answers, [questionId]: optionIndex });
  };

  const handleSubmit = () => {
    let correctCount = 0;
    questions.forEach(q => {
      if (answers[q.id] === q.correct) {
        correctCount++;
      }
    });
    setScore(correctCount);
    setSubmitted(true);
    toast.success(`Exam submitted! Score: ${correctCount}/${questions.length}`);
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
            Exam Submitted Successfully!
          </h2>
          <div className="text-4xl font-bold text-blue-600 my-4">
            {score}/{questions.length}
          </div>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Your score: {((score / questions.length) * 100).toFixed(0)}%
          </p>
          <button
            onClick={onBack}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Exams
          </button>
        </motion.div>
      </div>
    );
  }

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
            <div className="text-sm text-gray-600 dark:text-gray-400">
              {Object.keys(answers).length}/{questions.length} answered
            </div>
          </div>
        </div>

        {/* Questions */}
        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6 space-y-6">
          {questions.map((question, index) => (
            <motion.div
              key={question.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="border border-gray-200 dark:border-gray-700 rounded-lg p-4"
            >
              <div className="flex items-start mb-3">
                <span className="flex-shrink-0 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
                  {index + 1}
                </span>
                <p className="text-gray-900 dark:text-white flex-1">{question.question}</p>
              </div>
              <div className="ml-11 space-y-2">
                {question.options.map((option, optionIndex) => (
                  <label
                    key={optionIndex}
                    className={`flex items-center p-3 border rounded-lg cursor-pointer transition-colors ${
                      answers[question.id] === optionIndex
                        ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20'
                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                    }`}
                  >
                    <input
                      type="radio"
                      name={`question-${question.id}`}
                      value={optionIndex}
                      checked={answers[question.id] === optionIndex}
                      onChange={() => handleAnswerChange(question.id, optionIndex)}
                      className="mr-3"
                    />
                    <span className="text-gray-700 dark:text-gray-300">{option}</span>
                  </label>
                ))}
              </div>
            </motion.div>
          ))}

          <button
            onClick={handleSubmit}
            className="w-full py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium"
          >
            Submit Exam
          </button>
        </div>
      </div>
    </div>
  );
};

export default EnglishGrammarExam;
