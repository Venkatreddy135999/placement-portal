// frontend/src/components/student/JobApplicationForm.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  XMarkIcon,
  DocumentTextIcon,
  CloudArrowUpIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const JobApplicationForm = ({ job, onClose, onSubmit }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    currentCompany: '',
    currentRole: '',
    experience: '',
    expectedSalary: '',
    noticePeriod: '',
    resume: null,
    coverLetter: '',
    skillAnswers: {},
    additionalInfo: ''
  });
  const [resumeFile, setResumeFile] = useState(null);

  const jobSpecificQuestions = {
    'Software Engineer': [
      { id: 'q1', question: 'What is your experience with system design?', type: 'text' },
      { id: 'q2', question: 'Describe a complex algorithm you implemented recently.', type: 'textarea' },
      { id: 'q3', question: 'Rate your proficiency in Java (1-10):', type: 'number' },
      { id: 'q4', question: 'Rate your proficiency in Python (1-10):', type: 'number' }
    ],
    'Full Stack Developer': [
      { id: 'q1', question: 'What is your experience with React?', type: 'text' },
      { id: 'q2', question: 'Describe a full-stack project you built.', type: 'textarea' },
      { id: 'q3', question: 'Rate your proficiency in Node.js (1-10):', type: 'number' },
      { id: 'q4', question: 'Rate your proficiency in MongoDB (1-10):', type: 'number' }
    ],
    'Data Scientist': [
      { id: 'q1', question: 'What machine learning frameworks have you used?', type: 'text' },
      { id: 'q2', question: 'Describe a ML project you worked on.', type: 'textarea' },
      { id: 'q3', question: 'Rate your proficiency in TensorFlow (1-10):', type: 'number' },
      { id: 'q4', question: 'Rate your proficiency in SQL (1-10):', type: 'number' }
    ],
    'DevOps Engineer': [
      { id: 'q1', question: 'What is your experience with Docker?', type: 'text' },
      { id: 'q2', question: 'Describe a CI/CD pipeline you set up.', type: 'textarea' },
      { id: 'q3', question: 'Rate your proficiency in Kubernetes (1-10):', type: 'number' },
      { id: 'q4', question: 'Rate your proficiency in AWS (1-10):', type: 'number' }
    ],
    'Frontend Developer': [
      { id: 'q1', question: 'What is your experience with React?', type: 'text' },
      { id: 'q2', question: 'Describe a complex UI component you built.', type: 'textarea' },
      { id: 'q3', question: 'Rate your proficiency in JavaScript (1-10):', type: 'number' },
      { id: 'q4', question: 'Rate your proficiency in TypeScript (1-10):', type: 'number' }
    ],
    'Backend Developer': [
      { id: 'q1', question: 'What is your experience with Spring Boot?', type: 'text' },
      { id: 'q2', question: 'Describe a microservices architecture you worked on.', type: 'textarea' },
      { id: 'q3', question: 'Rate your proficiency in Java (1-10):', type: 'number' },
      { id: 'q4', question: 'Rate your proficiency in PostgreSQL (1-10):', type: 'number' }
    ],
    'Mobile Developer': [
      { id: 'q1', question: 'What is your experience with React Native?', type: 'text' },
      { id: 'q2', question: 'Describe a mobile app you developed.', type: 'textarea' },
      { id: 'q3', question: 'Rate your proficiency in iOS (1-10):', type: 'number' },
      { id: 'q4', question: 'Rate your proficiency in Android (1-10):', type: 'number' }
    ],
    'Cloud Architect': [
      { id: 'q1', question: 'What is your experience with AWS?', type: 'text' },
      { id: 'q2', question: 'Describe a cloud migration project you led.', type: 'textarea' },
      { id: 'q3', question: 'Rate your proficiency in Terraform (1-10):', type: 'number' },
      { id: 'q4', question: 'Rate your proficiency in Kubernetes (1-10):', type: 'number' }
    ],
    'Security Engineer': [
      { id: 'q1', question: 'What is your experience with penetration testing?', type: 'text' },
      { id: 'q2', question: 'Describe a security vulnerability you found and fixed.', type: 'textarea' },
      { id: 'q3', question: 'Rate your proficiency in Network Security (1-10):', type: 'number' },
      { id: 'q4', question: 'Rate your proficiency in Python (1-10):', type: 'number' }
    ],
    'Product Manager': [
      { id: 'q1', question: 'What is your experience with product strategy?', type: 'text' },
      { id: 'q2', question: 'Describe a product you launched.', type: 'textarea' },
      { id: 'q3', question: 'Rate your proficiency in Data Analysis (1-10):', type: 'number' },
      { id: 'q4', question: 'Rate your proficiency in Agile (1-10):', type: 'number' }
    ],
    'ML Engineer': [
      { id: 'q1', question: 'What is your experience with MLOps?', type: 'text' },
      { id: 'q2', question: 'Describe a ML model you deployed to production.', type: 'textarea' },
      { id: 'q3', question: 'Rate your proficiency in PyTorch (1-10):', type: 'number' },
      { id: 'q4', question: 'Rate your proficiency in Deep Learning (1-10):', type: 'number' }
    ],
    'QA Engineer': [
      { id: 'q1', question: 'What is your experience with test automation?', type: 'text' },
      { id: 'q2', question: 'Describe a testing framework you implemented.', type: 'textarea' },
      { id: 'q3', question: 'Rate your proficiency in Selenium (1-10):', type: 'number' },
      { id: 'q4', question: 'Rate your proficiency in API Testing (1-10):', type: 'number' }
    ]
  };

  const questions = jobSpecificQuestions[job.title] || [
    { id: 'q1', question: 'Describe your relevant experience for this role.', type: 'textarea' },
    { id: 'q2', question: 'What makes you a good fit for this position?', type: 'textarea' },
    { id: 'q3', question: 'Rate your overall technical proficiency (1-10):', type: 'number' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSkillAnswer = (questionId, value) => {
    setFormData({
      ...formData,
      skillAnswers: { ...formData.skillAnswers, [questionId]: value }
    });
  };

  const handleResumeUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('File size must be less than 5MB');
        return;
      }
      if (!['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'].includes(file.type)) {
        toast.error('Only PDF, DOC, and DOCX files are allowed');
        return;
      }
      setResumeFile(file);
      setFormData({ ...formData, resume: file.name });
      toast.success('Resume uploaded successfully');
    }
  };

  const handleNext = () => {
    if (step === 1) {
      if (!formData.fullName || !formData.email || !formData.phone) {
        toast.error('Please fill in all required fields');
        return;
      }
    }
    if (step === 2 && !resumeFile) {
      toast.error('Please upload your resume');
      return;
    }
    if (step < 3) {
      setStep(step + 1);
    }
  };

  const handlePrevious = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = () => {
    // Validate skill answers
    const unansweredQuestions = questions.filter(q => !formData.skillAnswers[q.id]);
    if (unansweredQuestions.length > 0) {
      toast.error('Please answer all job-specific questions');
      return;
    }

    onSubmit(formData);
    onClose();
    toast.success('Application submitted successfully!');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black bg-opacity-50"
          onClick={onClose}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white">Apply for {job.title}</h2>
                <p className="text-blue-100">{job.company?.name}</p>
              </div>
              <button
                onClick={onClose}
                className="text-white hover:text-blue-200 transition-colors"
              >
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>
            {/* Progress Steps */}
            <div className="flex items-center mt-4 space-x-2">
              {[1, 2, 3].map((s) => (
                <div
                  key={s}
                  className={`flex-1 h-2 rounded-full ${
                    step >= s ? 'bg-white' : 'bg-blue-400'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-4"
              >
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Personal Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-500"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-500"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-500"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Current Company
                    </label>
                    <input
                      type="text"
                      name="currentCompany"
                      value={formData.currentCompany}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-500"
                      placeholder="Current Company"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Current Role
                    </label>
                    <input
                      type="text"
                      name="currentRole"
                      value={formData.currentRole}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-500"
                      placeholder="Current Role"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Total Experience (years)
                    </label>
                    <input
                      type="text"
                      name="experience"
                      value={formData.experience}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-500"
                      placeholder="3"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Expected Salary (LPA)
                    </label>
                    <input
                      type="text"
                      name="expectedSalary"
                      value={formData.expectedSalary}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-500"
                      placeholder="25"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Notice Period (days)
                    </label>
                    <input
                      type="text"
                      name="noticePeriod"
                      value={formData.noticePeriod}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-500"
                      placeholder="30"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-4"
              >
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Resume & Cover Letter
                </h3>
                
                {/* Resume Upload */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Upload Resume * (PDF, DOC, DOCX - Max 5MB)
                  </label>
                  <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center hover:border-blue-500 transition-colors">
                    <input
                      type="file"
                      id="resume-upload"
                      accept=".pdf,.doc,.docx"
                      onChange={handleResumeUpload}
                      className="hidden"
                    />
                    <label
                      htmlFor="resume-upload"
                      className="cursor-pointer flex flex-col items-center"
                    >
                      {resumeFile ? (
                        <>
                          <CheckCircleIcon className="h-12 w-12 text-green-500 mb-2" />
                          <p className="text-sm font-medium text-gray-900 dark:text-white">
                            {resumeFile.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {(resumeFile.size / 1024 / 1024).toFixed(2)} MB
                          </p>
                        </>
                      ) : (
                        <>
                          <CloudArrowUpIcon className="h-12 w-12 text-gray-400 mb-2" />
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Click to upload or drag and drop
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            PDF, DOC, DOCX up to 5MB
                          </p>
                        </>
                      )}
                    </label>
                  </div>
                </div>

                {/* Cover Letter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Cover Letter
                  </label>
                  <textarea
                    name="coverLetter"
                    value={formData.coverLetter}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-500 resize-none"
                    placeholder="Tell us why you're interested in this position..."
                  />
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-4"
              >
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Job-Specific Questions
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  Please answer the following questions related to {job.title}
                </p>
                
                {questions.map((question) => (
                  <div key={question.id} className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      {question.question}
                    </label>
                    {question.type === 'textarea' ? (
                      <textarea
                        value={formData.skillAnswers[question.id] || ''}
                        onChange={(e) => handleSkillAnswer(question.id, e.target.value)}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-500 resize-none"
                        placeholder="Your answer..."
                      />
                    ) : question.type === 'number' ? (
                      <input
                        type="number"
                        min="1"
                        max="10"
                        value={formData.skillAnswers[question.id] || ''}
                        onChange={(e) => handleSkillAnswer(question.id, e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-500"
                        placeholder="1-10"
                      />
                    ) : (
                      <input
                        type="text"
                        value={formData.skillAnswers[question.id] || ''}
                        onChange={(e) => handleSkillAnswer(question.id, e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-500"
                        placeholder="Your answer..."
                      />
                    )}
                  </div>
                ))}

                {/* Additional Info */}
                <div className="mt-6">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Additional Information (Optional)
                  </label>
                  <textarea
                    name="additionalInfo"
                    value={formData.additionalInfo}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-500 resize-none"
                    placeholder="Any additional information you'd like to share..."
                  />
                </div>
              </motion.div>
            )}
          </div>

          {/* Footer */}
          <div className="bg-gray-50 dark:bg-gray-700 px-6 py-4 flex items-center justify-between">
            <button
              onClick={handlePrevious}
              disabled={step === 1}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Previous
            </button>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600 dark:text-gray-400">
                Step {step} of 3
              </span>
              {step < 3 ? (
                <button
                  onClick={handleNext}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Next
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center"
                >
                  <CheckCircleIcon className="h-4 w-4 mr-2" />
                  Submit Application
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default JobApplicationForm;
