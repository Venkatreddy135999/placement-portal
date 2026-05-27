// frontend/src/components/student/JobSearch.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { BriefcaseIcon, MagnifyingGlassIcon, MapPinIcon, CurrencyDollarIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';
import JobApplicationForm from './JobApplicationForm';

const JobSearch = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [selectedJob, setSelectedJob] = useState(null);
  const [showApplicationForm, setShowApplicationForm] = useState(false);

  useEffect(() => {
    fetchJobs();
  }, [page]);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      // Simulate real job data
      setTimeout(() => {
        setJobs([
          {
            id: 1,
            title: 'Software Engineer',
            company: { name: 'Google' },
            location: 'Bangalore, India',
            salaryRangeMin: 20,
            salaryRangeMax: 35,
            skills: ['Java', 'Python', 'React', 'System Design', 'Algorithms'],
            description: 'We are looking for talented software engineers to join our team and work on cutting-edge products.',
            postedDate: '2024-01-15',
            type: 'Full-time',
            experience: '2-5 years',
            linkedinUrl: 'https://www.linkedin.com/jobs/search/?keywords=Software%20Engineer&location=Bangalore&f_C=1441%2C1065&f_E=2',
            naukriUrl: 'https://www.naukri.com/job-listings-software-engineer-google-bangalore-0-5-years',
            externalApplicationRequired: true
          },
          {
            id: 2,
            title: 'Full Stack Developer',
            company: { name: 'Microsoft' },
            location: 'Hyderabad, India',
            salaryRangeMin: 18,
            salaryRangeMax: 30,
            skills: ['JavaScript', 'React', 'Node.js', 'MongoDB', 'AWS'],
            description: 'Join our team to build scalable web applications using modern technologies.',
            postedDate: '2024-01-14',
            type: 'Full-time',
            experience: '3-6 years',
            linkedinUrl: 'https://www.linkedin.com/jobs/search/?keywords=Full%20Stack%20Developer&location=Hyderabad&f_C=1035&f_E=2',
            naukriUrl: 'https://www.naukri.com/job-listings-full-stack-developer-microsoft-hyderabad-3-6-years',
            externalApplicationRequired: true
          },
          {
            id: 3,
            title: 'Data Scientist',
            company: { name: 'Amazon' },
            location: 'Mumbai, India',
            salaryRangeMin: 25,
            salaryRangeMax: 40,
            skills: ['Python', 'Machine Learning', 'TensorFlow', 'SQL', 'Statistics'],
            description: 'Work on large-scale machine learning projects and build predictive models.',
            postedDate: '2024-01-13',
            type: 'Full-time',
            experience: '2-4 years',
            linkedinUrl: 'https://www.linkedin.com/jobs/search/?keywords=Data%20Scientist&location=Mumbai&f_C=1000&f_E=2',
            naukriUrl: 'https://www.naukri.com/job-listings-data-scientist-amazon-mumbai-2-4-years',
            externalApplicationRequired: true
          },
          {
            id: 4,
            title: 'DevOps Engineer',
            company: { name: 'Netflix' },
            location: 'Chennai, India',
            salaryRangeMin: 22,
            salaryRangeMax: 38,
            skills: ['Docker', 'Kubernetes', 'Jenkins', 'AWS', 'CI/CD'],
            description: 'Build and maintain our cloud infrastructure and deployment pipelines.',
            postedDate: '2024-01-12',
            type: 'Full-time',
            experience: '3-5 years',
            linkedinUrl: 'https://www.linkedin.com/jobs/search/?keywords=DevOps%20Engineer&location=Chennai&f_C=1586&f_E=2',
            naukriUrl: 'https://www.naukri.com/job-listings-devops-engineer-netflix-chennai-3-5-years',
            externalApplicationRequired: true
          },
          {
            id: 5,
            title: 'Frontend Developer',
            company: { name: 'Meta' },
            location: 'Bangalore, India',
            salaryRangeMin: 15,
            salaryRangeMax: 28,
            skills: ['React', 'JavaScript', 'CSS', 'TypeScript', 'GraphQL'],
            description: 'Create beautiful and performant user interfaces for billions of users.',
            postedDate: '2024-01-11',
            type: 'Full-time',
            experience: '1-3 years',
            linkedinUrl: 'https://www.linkedin.com/jobs/search/?keywords=Frontend%20Developer&location=Bangalore&f_C=1610&f_E=2',
            naukriUrl: 'https://www.naukri.com/job-listings-frontend-developer-meta-bangalore-1-3-years',
            externalApplicationRequired: true
          },
          {
            id: 6,
            title: 'Backend Developer',
            company: { name: 'Uber' },
            location: 'Delhi, India',
            salaryRangeMin: 18,
            salaryRangeMax: 32,
            skills: ['Java', 'Spring Boot', 'Microservices', 'Kafka', 'PostgreSQL'],
            description: 'Build scalable backend systems to power our global transportation platform.',
            postedDate: '2024-01-10',
            type: 'Full-time',
            experience: '2-4 years',
            linkedinUrl: 'https://www.linkedin.com/jobs/search/?keywords=Backend%20Developer&location=Delhi&f_C=670&f_E=2',
            naukriUrl: 'https://www.naukri.com/job-listings-backend-developer-uber-delhi-2-4-years',
            externalApplicationRequired: true
          },
          {
            id: 7,
            title: 'Mobile Developer',
            company: { name: 'Flipkart' },
            location: 'Bangalore, India',
            salaryRangeMin: 16,
            salaryRangeMax: 28,
            skills: ['React Native', 'iOS', 'Android', 'JavaScript', 'TypeScript'],
            description: 'Develop mobile applications for millions of users across India.',
            postedDate: '2024-01-09',
            type: 'Full-time',
            experience: '2-4 years',
            linkedinUrl: 'https://www.linkedin.com/jobs/search/?keywords=Mobile%20Developer&location=Bangalore&f_C=1642&f_E=2',
            naukriUrl: 'https://www.naukri.com/job-listings-mobile-developer-flipkart-bangalore-2-4-years',
            externalApplicationRequired: true
          },
          {
            id: 8,
            title: 'Cloud Architect',
            company: { name: 'IBM' },
            location: 'Hyderabad, India',
            salaryRangeMin: 30,
            salaryRangeMax: 50,
            skills: ['AWS', 'Azure', 'GCP', 'Terraform', 'Kubernetes'],
            description: 'Design and implement cloud solutions for enterprise clients.',
            postedDate: '2024-01-08',
            type: 'Full-time',
            experience: '5-8 years',
            linkedinUrl: 'https://www.linkedin.com/jobs/search/?keywords=Cloud%20Architect&location=Hyderabad&f_C=1009&f_E=2',
            naukriUrl: 'https://www.naukri.com/job-listings-cloud-architect-ibm-hyderabad-5-8-years',
            externalApplicationRequired: true
          },
          {
            id: 9,
            title: 'Security Engineer',
            company: { name: 'Cisco' },
            location: 'Bangalore, India',
            salaryRangeMin: 20,
            salaryRangeMax: 35,
            skills: ['Cybersecurity', 'Penetration Testing', 'Network Security', 'Python'],
            description: 'Protect our systems and data from security threats and vulnerabilities.',
            postedDate: '2024-01-07',
            type: 'Full-time',
            experience: '3-6 years',
            linkedinUrl: 'https://www.linkedin.com/jobs/search/?keywords=Security%20Engineer&location=Bangalore&f_C=1060&f_E=2',
            naukriUrl: 'https://www.naukri.com/job-listings-security-engineer-cisco-bangalore-3-6-years',
            externalApplicationRequired: true
          },
          {
            id: 10,
            title: 'Product Manager',
            company: { name: 'Adobe' },
            location: 'Mumbai, India',
            salaryRangeMin: 25,
            salaryRangeMax: 45,
            skills: ['Product Strategy', 'Agile', 'Data Analysis', 'Communication'],
            description: 'Lead product development and drive product strategy for creative tools.',
            postedDate: '2024-01-06',
            type: 'Full-time',
            experience: '4-7 years',
            linkedinUrl: 'https://www.linkedin.com/jobs/search/?keywords=Product%20Manager&location=Mumbai&f_C=1050&f_E=2',
            naukriUrl: 'https://www.naukri.com/job-listings-product-manager-adobe-mumbai-4-7-years',
            externalApplicationRequired: true
          },
          {
            id: 11,
            title: 'ML Engineer',
            company: { name: 'Spotify' },
            location: 'Bangalore, India',
            salaryRangeMin: 22,
            salaryRangeMax: 38,
            skills: ['Python', 'TensorFlow', 'PyTorch', 'MLOps', 'Deep Learning'],
            description: 'Build and deploy machine learning models for music recommendation.',
            postedDate: '2024-01-05',
            type: 'Full-time',
            experience: '2-5 years',
            linkedinUrl: 'https://www.linkedin.com/jobs/search/?keywords=ML%20Engineer&location=Bangalore&f_C=1650&f_E=2',
            naukriUrl: 'https://www.naukri.com/job-listings-ml-engineer-spotify-bangalore-2-5-years',
            externalApplicationRequired: true
          },
          {
            id: 12,
            title: 'QA Engineer',
            company: { name: 'Salesforce' },
            location: 'Hyderabad, India',
            salaryRangeMin: 14,
            salaryRangeMax: 24,
            skills: ['Selenium', 'Test Automation', 'Java', 'API Testing', 'Agile'],
            description: 'Ensure quality of our CRM platform through comprehensive testing.',
            postedDate: '2024-01-04',
            type: 'Full-time',
            experience: '1-3 years',
            linkedinUrl: 'https://www.linkedin.com/jobs/search/?keywords=QA%20Engineer&location=Hyderabad&f_C=1120&f_E=2',
            naukriUrl: 'https://www.naukri.com/job-listings-qa-engineer-salesforce-hyderabad-1-3-years',
            externalApplicationRequired: true
          }
        ]);
        setTotalPages(2);
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Error fetching jobs:', error);
      toast.error('Failed to load jobs');
      setLoading(false);
    }
  };

  const handleApply = (job) => {
    setSelectedJob(job);
    setShowApplicationForm(true);
  };

  const handleApplicationSubmit = async (formData) => {
    try {
      // In a real app, this would send the application data to the backend
      console.log('Application submitted:', formData);
      
      // After successful submission, show external links for verification
      if (selectedJob.externalApplicationRequired) {
        toast.success('Application submitted! Please also apply on external platforms to verify.');
        setTimeout(() => {
          if (selectedJob.linkedinUrl) {
            window.open(selectedJob.linkedinUrl, '_blank');
          }
          if (selectedJob.naukriUrl) {
            window.open(selectedJob.naukriUrl, '_blank');
          }
        }, 2000);
      } else {
        toast.success('Application submitted successfully!');
      }
      
      // Remove the job from the list to show it's been applied to
      setJobs(jobs.filter(j => j.id !== selectedJob.id));
    } catch (error) {
      console.error('Error submitting application:', error);
      toast.error('Failed to submit application');
    }
  };

  const handleCloseApplicationForm = () => {
    setShowApplicationForm(false);
    setSelectedJob(null);
  };

  const filteredJobs = jobs.filter(job =>
    job.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.company?.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6">
        <div className="flex items-center mb-6">
          <BriefcaseIcon className="h-8 w-8 text-blue-600 mr-3" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Job Search</h2>
        </div>

        <div className="mb-6 relative">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search jobs by title or company..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {loading ? (
          <div className="text-center py-12">Loading jobs...</div>
        ) : filteredJobs.length === 0 ? (
          <div className="text-center py-12 text-gray-600 dark:text-gray-400">
            No jobs found
          </div>
        ) : (
          <div className="space-y-4">
            {filteredJobs.map((job) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:border-blue-300 dark:hover:border-blue-700 transition-all"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {job.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      {job.company?.name}
                    </p>
                    <div className="flex items-center mt-3 space-x-4 text-sm text-gray-600 dark:text-gray-400">
                      <div className="flex items-center">
                        <MapPinIcon className="h-4 w-4 mr-1" />
                        {job.location}
                      </div>
                      <div className="flex items-center">
                        <CurrencyDollarIcon className="h-4 w-4 mr-1" />
                        {job.salaryRangeMin} - {job.salaryRangeMax} LPA
                      </div>
                      <div className="flex items-center">
                        <BriefcaseIcon className="h-4 w-4 mr-1" />
                        {job.experience}
                      </div>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {job.skills?.slice(0, 5).map((skill, index) => (
                        <span key={index} className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded text-xs">
                          {skill}
                        </span>
                      ))}
                    </div>
                    <p className="mt-3 text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                      {job.description}
                    </p>
                  </div>
                  <button
                    onClick={() => handleApply(job)}
                    className="ml-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm whitespace-nowrap"
                  >
                    Apply
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div className="mt-6 flex justify-center space-x-2">
            <button
              onClick={() => setPage(Math.max(0, page - 1))}
              disabled={page === 0}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white disabled:opacity-50"
            >
              Previous
            </button>
            <span className="px-4 py-2 text-gray-600 dark:text-gray-400">
              Page {page + 1} of {totalPages}
            </span>
            <button
              onClick={() => setPage(Math.min(totalPages - 1, page + 1))}
              disabled={page === totalPages - 1}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}
      </div>

      {/* Job Application Form Modal */}
      {showApplicationForm && selectedJob && (
        <JobApplicationForm
          job={selectedJob}
          onClose={handleCloseApplicationForm}
          onSubmit={handleApplicationSubmit}
        />
      )}
    </motion.div>
  );
};

export default JobSearch;
