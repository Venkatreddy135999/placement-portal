// frontend/src/components/student/AptitudeExam.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  AcademicCapIcon,
  CheckCircleIcon,
  ClockIcon,
  ArrowLeftIcon
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const AptitudeExam = ({ exam, onBack }) => {
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(exam.timeLimit * 60);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const questionSets = {
    'Quantitative Aptitude - Numbers': [
      {
        id: 1,
        question: 'If A can do a work in 10 days and B can do the same work in 15 days, in how many days will they complete the work together?',
        options: ['5 days', '6 days', '7 days', '8 days'],
        correct: 1
      },
      {
        id: 2,
        question: 'A train 200m long running at 60 km/hr crosses a platform 300m long in how many seconds?',
        options: ['30 seconds', '36 seconds', '40 seconds', '45 seconds'],
        correct: 0
      },
      {
        id: 3,
        question: 'If the ratio of A to B is 3:4 and B to C is 5:6, what is the ratio of A to C?',
        options: ['5:8', '15:24', '3:6', '5:9'],
        correct: 0
      },
      {
        id: 4,
        question: 'A man buys a shirt for Rs. 500 and sells it for Rs. 600. What is his profit percentage?',
        options: ['15%', '18%', '20%', '22%'],
        correct: 2
      },
      {
        id: 5,
        question: 'If 15% of a number is 45, what is the number?',
        options: ['250', '300', '350', '400'],
        correct: 1
      },
      {
        id: 6,
        question: 'The average of 5 numbers is 20. If one number is excluded, the average becomes 18. What is the excluded number?',
        options: ['25', '26', '28', '30'],
        correct: 2
      },
      {
        id: 7,
        question: 'If x + 1/x = 5, what is the value of x² + 1/x²?',
        options: ['23', '25', '27', '29'],
        correct: 0
      },
      {
        id: 8,
        question: 'A number when divided by 296 leaves a remainder of 75. If the same number is divided by 37, what will be the remainder?',
        options: ['1', '2', '3', '4'],
        correct: 0
      },
      {
        id: 9,
        question: 'The sum of two numbers is 20 and their difference is 10. What is the product of the two numbers?',
        options: ['50', '75', '100', '125'],
        correct: 1
      },
      {
        id: 10,
        question: 'If a number is increased by 20% and then decreased by 20%, what is the net change?',
        options: ['4% decrease', '4% increase', 'No change', '2% decrease'],
        correct: 0
      },
      {
        id: 11,
        question: 'What is the least number that should be added to 1056 to make it exactly divisible by 23?',
        options: ['1', '2', '3', '4'],
        correct: 1
      },
      {
        id: 12,
        question: 'The LCM of two numbers is 48 and their HCF is 4. If one number is 12, what is the other number?',
        options: ['8', '16', '24', '32'],
        correct: 1
      },
      {
        id: 13,
        question: 'A shopkeeper sells an item at 20% profit. If he had bought it for 10% less and sold it for Rs. 18 less, he would have gained 25%. What is the cost price?',
        options: ['Rs. 300', 'Rs. 400', 'Rs. 500', 'Rs. 600'],
        correct: 1
      },
      {
        id: 14,
        question: 'If 3x + 4y = 10 and 2x - 3y = 5, what is the value of x?',
        options: ['1', '2', '3', '4'],
        correct: 1
      },
      {
        id: 15,
        question: 'A sum of money at simple interest doubles in 10 years. In how many years will it triple?',
        options: ['15 years', '20 years', '25 years', '30 years'],
        correct: 1
      },
      {
        id: 16,
        question: 'The square root of 0.000049 is?',
        options: ['0.007', '0.07', '0.0007', '0.7'],
        correct: 0
      },
      {
        id: 17,
        question: 'If a/b = 2/3 and b/c = 4/5, what is a/c?',
        options: ['6/5', '8/15', '8/5', '6/15'],
        correct: 1
      },
      {
        id: 18,
        question: 'A number is 20% more than another number. What percentage is the smaller number of the larger?',
        options: ['80%', '83.33%', '85%', '87.5%'],
        correct: 1
      },
      {
        id: 19,
        question: 'The difference between compound interest and simple interest on Rs. 1000 for 2 years at 5% per annum is?',
        options: ['Rs. 2.50', 'Rs. 3.50', 'Rs. 4.50', 'Rs. 5.50'],
        correct: 0
      },
      {
        id: 20,
        question: 'If 5 men can complete a work in 10 days, how many men are needed to complete the same work in 5 days?',
        options: ['8', '10', '12', '15'],
        correct: 1
      }
    ],
    'Logical Reasoning - Series': [
      {
        id: 1,
        question: 'Complete the series: 2, 6, 12, 20, 30, ?',
        options: ['40', '42', '44', '46'],
        correct: 1
      },
      {
        id: 2,
        question: 'Complete the series: A, C, F, J, O, ?',
        options: ['T', 'U', 'V', 'W'],
        correct: 1
      },
      {
        id: 3,
        question: 'Complete the series: 3, 8, 15, 24, 35, ?',
        options: ['46', '48', '50', '52'],
        correct: 1
      },
      {
        id: 4,
        question: 'Complete the series: 1, 4, 9, 16, 25, ?',
        options: ['30', '32', '36', '40'],
        correct: 2
      },
      {
        id: 5,
        question: 'Complete the series: 2, 5, 11, 23, 47, ?',
        options: ['95', '97', '99', '101'],
        correct: 0
      },
      {
        id: 6,
        question: 'If A is the brother of B, B is the sister of C, and C is the father of D, how is A related to D?',
        options: ['Uncle', 'Nephew', 'Cousin', 'Brother'],
        correct: 0
      },
      {
        id: 7,
        question: 'Complete the series: AB, BC, CD, DE, EF, ?',
        options: ['FG', 'GH', 'HI', 'IJ'],
        correct: 0
      },
      {
        id: 8,
        question: 'Complete the series: 1, 1, 2, 3, 5, 8, ?',
        options: ['11', '12', '13', '14'],
        correct: 2
      },
      {
        id: 9,
        question: 'Complete the series: 4, 9, 16, 25, 36, ?',
        options: ['45', '49', '50', '55'],
        correct: 1
      },
      {
        id: 10,
        question: 'Complete the series: Z, Y, X, W, V, ?',
        options: ['T', 'U', 'S', 'R'],
        correct: 1
      },
      {
        id: 11,
        question: 'Complete the series: 2, 4, 8, 16, 32, ?',
        options: ['48', '56', '64', '72'],
        correct: 2
      },
      {
        id: 12,
        question: 'If ROSE is coded as 6821, then CODE is coded as?',
        options: ['3214', '4321', '3412', '2314'],
        correct: 0
      },
      {
        id: 13,
        question: 'Complete the series: 1, 4, 27, 256, ?',
        options: ['625', '3125', '1296', '2401'],
        correct: 1
      },
      {
        id: 14,
        question: 'If CAT is coded as 3120, then DOG is coded as?',
        options: ['4157', '4175', '4517', '5417'],
        correct: 0
      },
      {
        id: 15,
        question: 'Complete the series: 0, 1, 1, 2, 3, 5, 8, ?',
        options: ['11', '12', '13', '14'],
        correct: 2
      }
    ],
    'Data Interpretation': [
      {
        id: 1,
        question: 'A bag contains 5 red, 7 blue, and 8 green balls. One ball is drawn at random. What is the probability of getting a blue ball?',
        options: ['1/3', '7/20', '7/15', '1/2'],
        correct: 1
      },
      {
        id: 2,
        question: 'In a class of 50 students, 30 like cricket, 25 like football, and 10 like both. How many students like neither?',
        options: ['5', '10', '15', '20'],
        correct: 0
      },
      {
        id: 3,
        question: 'If the price of a product increases by 20% and then decreases by 20%, what is the net change?',
        options: ['4% decrease', '4% increase', 'No change', '2% decrease'],
        correct: 0
      },
      {
        id: 4,
        question: 'A company has 200 employees. 60% are male and 40% are female. If 30% of males and 20% of females are managers, how many managers are there?',
        options: ['44', '52', '60', '68'],
        correct: 1
      },
      {
        id: 5,
        question: 'The ratio of boys to girls in a school is 3:2. If there are 600 students, how many girls are there?',
        options: ['200', '240', '300', '360'],
        correct: 1
      },
      {
        id: 6,
        question: 'A shop sells 3 types of items with prices Rs. 10, Rs. 20, and Rs. 30. If 50 items are sold for Rs. 1000, how many of each type were sold?',
        options: ['20, 20, 10', '10, 30, 10', '15, 25, 10', '25, 15, 10'],
        correct: 0
      },
      {
        id: 7,
        question: 'In a survey, 70% of people like tea, 60% like coffee, and 40% like both. What percentage like at least one?',
        options: ['70%', '80%', '90%', '100%'],
        correct: 2
      },
      {
        id: 8,
        question: 'A train travels at 60 km/hr for 2 hours and 80 km/hr for 3 hours. What is the average speed?',
        options: ['68 km/hr', '70 km/hr', '72 km/hr', '74 km/hr'],
        correct: 2
      },
      {
        id: 9,
        question: 'If 20% of students in a class are girls and there are 40 girls, how many students are in the class?',
        options: ['150', '180', '200', '220'],
        correct: 2
      },
      {
        id: 10,
        question: 'A pie chart shows 30% for category A, 25% for B, 20% for C, and the rest for D. What percentage is D?',
        options: ['15%', '20%', '25%', '30%'],
        correct: 2
      },
      {
        id: 11,
        question: 'The population of a city is 100,000. It increases by 10% in year 1 and 15% in year 2. What is the final population?',
        options: ['125,000', '126,500', '127,500', '128,000'],
        correct: 1
      },
      {
        id: 12,
        question: 'A bar graph shows sales: Jan=100, Feb=120, Mar=90, Apr=110. What is the average monthly sales?',
        options: ['100', '105', '110', '115'],
        correct: 1
      },
      {
        id: 13,
        question: 'If 3 out of 5 students pass an exam, and there are 200 students, how many passed?',
        options: ['100', '120', '150', '180'],
        correct: 1
      },
      {
        id: 14,
        question: 'A line graph shows temperature: Mon=25°C, Tue=28°C, Wed=26°C, Thu=30°C. What is the average temperature?',
        options: ['26°C', '27°C', '27.25°C', '28°C'],
        correct: 2
      },
      {
        id: 15,
        question: 'In a company, 40% work in sales, 30% in marketing, and the rest in operations. If there are 500 employees, how many work in operations?',
        options: ['100', '125', '150', '175'],
        correct: 2
      },
      {
        id: 16,
        question: 'A histogram shows age distribution: 20-30=50, 30-40=80, 40-50=60, 50-60=40. What is the total?',
        options: ['200', '210', '220', '230'],
        correct: 3
      },
      {
        id: 17,
        question: 'If a product costs Rs. 100 and has a 20% discount, what is the selling price?',
        options: ['Rs. 70', 'Rs. 75', 'Rs. 80', 'Rs. 85'],
        correct: 2
      },
      {
        id: 18,
        question: 'A scatter plot shows correlation. If x increases as y increases, what type of correlation?',
        options: ['Negative', 'Positive', 'No correlation', 'Perfect negative'],
        correct: 1
      },
      {
        id: 19,
        question: 'If 60% of students like math and 40% like science, and 30% like both, what percentage like only math?',
        options: ['20%', '30%', '40%', '50%'],
        correct: 1
      },
      {
        id: 20,
        question: 'A table shows: A=50, B=30, C=40, D=60. What is the mode?',
        options: ['30', '40', '50', '60'],
        correct: 3
      },
      {
        id: 21,
        question: 'If the median of 5 numbers is 20 and the mean is 22, what is the sum?',
        options: ['100', '110', '120', '130'],
        correct: 1
      },
      {
        id: 22,
        question: 'A box plot shows Q1=10, Q2=20, Q3=30. What is the IQR?',
        options: ['10', '15', '20', '25'],
        correct: 2
      },
      {
        id: 23,
        question: 'If a dataset has values 5, 10, 15, 20, 25, what is the variance?',
        options: ['50', '62.5', '75', '87.5'],
        correct: 1
      },
      {
        id: 24,
        question: 'In a normal distribution, what percentage falls within 1 standard deviation?',
        options: ['50%', '68%', '95%', '99%'],
        correct: 1
      },
      {
        id: 25,
        question: 'If the range is 50 and the minimum is 10, what is the maximum?',
        options: ['40', '50', '60', '70'],
        correct: 2
      }
    ],
    'Percentage and Ratios': [
      {
        id: 1,
        question: 'What is 25% of 200?',
        options: ['40', '50', '60', '75'],
        correct: 1
      },
      {
        id: 2,
        question: 'If a number is increased by 25% and becomes 125, what was the original number?',
        options: ['90', '100', '110', '120'],
        correct: 1
      },
      {
        id: 3,
        question: 'The ratio of boys to girls is 3:2. If there are 15 boys, how many girls are there?',
        options: ['8', '10', '12', '15'],
        correct: 1
      },
      {
        id: 4,
        question: 'What is 20% more than 100?',
        options: ['110', '115', '120', '125'],
        correct: 2
      },
      {
        id: 5,
        question: 'If A:B = 2:3 and B:C = 4:5, what is A:C?',
        options: ['2:5', '8:15', '4:5', '3:5'],
        correct: 1
      },
      {
        id: 6,
        question: 'A discount of 15% on Rs. 1000 is?',
        options: ['Rs. 100', 'Rs. 125', 'Rs. 150', 'Rs. 175'],
        correct: 2
      },
      {
        id: 7,
        question: 'If 30% of a number is 60, what is the number?',
        options: ['150', '180', '200', '220'],
        correct: 2
      },
      {
        id: 8,
        question: 'The ratio of two numbers is 5:3. If the sum is 64, what is the larger number?',
        options: ['32', '36', '40', '44'],
        correct: 2
      },
      {
        id: 9,
        question: 'What percentage is 20 of 80?',
        options: ['20%', '25%', '30%', '35%'],
        correct: 1
      },
      {
        id: 10,
        question: 'If the ratio of income to expenditure is 5:3 and expenditure is Rs. 6000, what is the income?',
        options: ['Rs. 8000', 'Rs. 9000', 'Rs. 10000', 'Rs. 12000'],
        correct: 2
      },
      {
        id: 11,
        question: 'A number decreased by 20% becomes 80. What was the original number?',
        options: ['90', '95', '100', '105'],
        correct: 2
      },
      {
        id: 12,
        question: 'If A:B = 3:4 and B:C = 5:6, what is A:B:C?',
        options: ['3:4:6', '15:20:24', '15:20:30', '9:12:18'],
        correct: 1
      },
      {
        id: 13,
        question: 'What is 40% of 25% of 200?',
        options: ['15', '20', '25', '30'],
        correct: 1
      },
      {
        id: 14,
        question: 'The ratio of two numbers is 7:5. If the difference is 12, what are the numbers?',
        options: ['35, 23', '42, 30', '49, 37', '56, 44'],
        correct: 1
      },
      {
        id: 15,
        question: 'If 15% of x = 30, what is 20% of x?',
        options: ['35', '40', '45', '50'],
        correct: 1
      },
      {
        id: 16,
        question: 'A shopkeeper offers 10% discount and still makes 20% profit. What is the markup percentage?',
        options: ['25%', '30%', '33.33%', '35%'],
        correct: 2
      },
      {
        id: 17,
        question: 'If the ratio of milk to water is 4:1 and total is 25L, how much is water?',
        options: ['4L', '5L', '6L', '7L'],
        correct: 1
      },
      {
        id: 18,
        question: 'What percentage is 3/8?',
        options: ['30%', '35%', '37.5%', '40%'],
        correct: 2
      },
      {
        id: 19,
        question: 'If A:B = 2:3 and A is 20, what is B?',
        options: ['25', '30', '35', '40'],
        correct: 1
      },
      {
        id: 20,
        question: 'A number is increased by 30% and then decreased by 30%. What is the net change?',
        options: ['9% decrease', '9% increase', 'No change', '3% decrease'],
        correct: 0
      }
    ],
    'Time and Work': [
      {
        id: 1,
        question: 'If A can do a work in 10 days and B can do it in 15 days, how long will they take together?',
        options: ['5 days', '6 days', '7 days', '8 days'],
        correct: 1
      },
      {
        id: 2,
        question: 'A can do a work in 20 days. After working for 5 days, B joins and they finish in 10 more days. How long would B take alone?',
        options: ['15 days', '20 days', '25 days', '30 days'],
        correct: 1
      },
      {
        id: 3,
        question: '3 men can do a work in 10 days. How many men are needed to do it in 6 days?',
        options: ['4', '5', '6', '7'],
        correct: 1
      },
      {
        id: 4,
        question: 'A is twice as efficient as B. If B takes 30 days, how long will A take?',
        options: ['10 days', '15 days', '20 days', '25 days'],
        correct: 1
      },
      {
        id: 5,
        question: 'A pipe can fill a tank in 4 hours and another can empty it in 6 hours. How long to fill if both are open?',
        options: ['10 hours', '12 hours', '14 hours', '16 hours'],
        correct: 1
      },
      {
        id: 6,
        question: 'A and B together can do a work in 12 days. A alone takes 20 days. How long does B take?',
        options: ['25 days', '30 days', '35 days', '40 days'],
        correct: 1
      },
      {
        id: 7,
        question: 'If 6 men can do a work in 8 days, how many days will 4 men take?',
        options: ['10 days', '11 days', '12 days', '14 days'],
        correct: 2
      },
      {
        id: 8,
        question: 'A does 1/3 of work in 5 days. How long will he take to complete the work?',
        options: ['12 days', '15 days', '18 days', '20 days'],
        correct: 1
      },
      {
        id: 9,
        question: 'Two pipes can fill a tank in 3 and 6 hours respectively. How long to fill if both are open?',
        options: ['1 hour', '2 hours', '3 hours', '4 hours'],
        correct: 1
      },
      {
        id: 10,
        question: 'A is 50% more efficient than B. If B takes 30 days, how long will A take?',
        options: ['15 days', '18 days', '20 days', '25 days'],
        correct: 2
      },
      {
        id: 11,
        question: 'A and B together do a work in 10 days. A alone takes 15 days. How long does B take?',
        options: ['25 days', '30 days', '35 days', '40 days'],
        correct: 1
      },
      {
        id: 12,
        question: 'If 10 men can do a work in 12 days, how many days will 15 men take?',
        options: ['6 days', '7 days', '8 days', '9 days'],
        correct: 2
      },
      {
        id: 13,
        question: 'A can do a work in 6 days and B in 8 days. They work together for 2 days, then A leaves. How long will B take to finish?',
        options: ['2 days', '3 days', '4 days', '5 days'],
        correct: 1
      },
      {
        id: 14,
        question: 'A pipe fills a tank in 5 hours. Due to a leak, it takes 6 hours. How long would the leak take to empty?',
        options: ['25 hours', '30 hours', '35 hours', '40 hours'],
        correct: 1
      },
      {
        id: 15,
        question: 'A and B can do a work in 8 and 12 days respectively. They work together for 3 days, then B leaves. How long will A take to finish?',
        options: ['2 days', '3 days', '4 days', '5 days'],
        correct: 1
      }
    ],
    'Probability': [
      {
        id: 1,
        question: 'A coin is tossed twice. What is the probability of getting at least one head?',
        options: ['1/2', '3/4', '2/3', '1/4'],
        correct: 1
      },
      {
        id: 2,
        question: 'A die is rolled. What is the probability of getting an even number?',
        options: ['1/2', '1/3', '1/4', '1/6'],
        correct: 0
      },
      {
        id: 3,
        question: 'Two dice are rolled. What is the probability of getting a sum of 7?',
        options: ['1/6', '1/9', '1/12', '1/18'],
        correct: 0
      },
      {
        id: 4,
        question: 'A bag has 3 red and 2 blue balls. What is the probability of drawing a red ball?',
        options: ['2/5', '3/5', '1/2', '3/4'],
        correct: 1
      },
      {
        id: 5,
        question: 'What is the probability of getting a king from a deck of cards?',
        options: ['1/13', '1/26', '1/52', '4/13'],
        correct: 0
      },
      {
        id: 6,
        question: 'If P(A) = 0.3 and P(B) = 0.4, and A and B are independent, what is P(A and B)?',
        options: ['0.1', '0.12', '0.7', '0.35'],
        correct: 1
      },
      {
        id: 7,
        question: 'A card is drawn from a deck. What is the probability of getting a heart?',
        options: ['1/4', '1/13', '1/2', '1/26'],
        correct: 0
      },
      {
        id: 8,
        question: 'Three coins are tossed. What is the probability of getting exactly 2 heads?',
        options: ['1/8', '3/8', '1/2', '5/8'],
        correct: 1
      },
      {
        id: 9,
        question: 'A bag has 5 red, 4 blue, 3 green balls. What is the probability of NOT getting a green ball?',
        options: ['7/12', '5/12', '9/12', '3/12'],
        correct: 2
      },
      {
        id: 10,
        question: 'If P(A) = 0.6, what is P(not A)?',
        options: ['0.3', '0.4', '0.5', '0.6'],
        correct: 1
      },
      {
        id: 11,
        question: 'Two dice are rolled. What is the probability of getting doubles?',
        options: ['1/6', '1/12', '1/18', '1/36'],
        correct: 0
      },
      {
        id: 12,
        question: 'A bag has 6 red and 4 blue balls. Two balls are drawn without replacement. What is the probability both are red?',
        options: ['1/3', '1/2', '3/10', '2/5'],
        correct: 2
      },
      {
        id: 13,
        question: 'What is the probability of getting a face card from a deck?',
        options: ['1/13', '3/13', '4/13', '1/4'],
        correct: 1
      },
      {
        id: 14,
        question: 'If P(A) = 0.5 and P(B) = 0.6, and P(A or B) = 0.8, what is P(A and B)?',
        options: ['0.1', '0.2', '0.3', '0.4'],
        correct: 2
      },
      {
        id: 15,
        question: 'A die is rolled twice. What is the probability of getting a 6 at least once?',
        options: ['1/36', '11/36', '1/6', '5/36'],
        correct: 1
      },
      {
        id: 16,
        question: 'What is the probability of getting a number greater than 4 when rolling a die?',
        options: ['1/3', '1/2', '1/6', '2/3'],
        correct: 0
      },
      {
        id: 17,
        question: 'A bag has 10 balls: 4 red, 3 blue, 3 green. What is the probability of getting a red or blue ball?',
        options: ['7/10', '3/10', '4/10', '1/2'],
        correct: 0
      },
      {
        id: 18,
        question: 'If the probability of an event is 0.25, what are the odds in favor?',
        options: ['1:3', '1:4', '3:1', '4:1'],
        correct: 0
      },
      {
        id: 19,
        question: 'Two cards are drawn from a deck. What is the probability both are aces?',
        options: ['1/221', '1/169', '1/2652', '1/52'],
        correct: 0
      },
      {
        id: 20,
        question: 'A number is chosen from 1 to 100. What is the probability it is divisible by 3 or 5?',
        options: ['0.33', '0.47', '0.53', '0.67'],
        correct: 1
      }
    ]
  };

  const questions = questionSets[exam.title] || questionSets['Quantitative Aptitude - Numbers'];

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
                <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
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
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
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
            className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Submit Exam
          </button>
        </div>
      </div>
    </div>
  );
};

export default AptitudeExam;
