// frontend/src/components/student/InternshipSearch.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { BriefcaseIcon, MagnifyingGlassIcon, MapPinIcon, CurrencyDollarIcon, ClockIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const InternshipSearch = () => {
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  useEffect(() => {
    fetchInternships();
  }, [page]);

  const fetchInternships = async () => {
    try {
      setLoading(true);
      // Simulate real internship data
      setTimeout(() => {
        setInternships([
          {
            id: 1,
            title: 'Software Engineering Intern',
            company: { name: 'Google' },
            location: 'Bangalore, India',
            stipendMin: 50000,
            stipendMax: 80000,
            skills: ['Java', 'Python', 'React', 'System Design', 'Algorithms'],
            description: 'Join our team to work on cutting-edge products and technologies. Great learning opportunity with mentorship from senior engineers.',
            postedDate: '2024-01-15',
            type: 'Full-time',
            durationMonths: 6,
            isPaid: true,
            linkedinUrl: 'https://www.linkedin.com/jobs/search/?keywords=Software%20Engineering%20Intern&location=Bangalore',
            naukriUrl: 'https://www.naukri.com/job-listings-software-engineering-intern-google-bangalore',
            externalApplicationRequired: true
          },
          {
            id: 2,
            title: 'Data Science Intern',
            company: { name: 'Amazon' },
            location: 'Hyderabad, India',
            stipendMin: 60000,
            stipendMax: 90000,
            skills: ['Python', 'Machine Learning', 'TensorFlow', 'SQL', 'Statistics'],
            description: 'Work on large-scale machine learning projects and build predictive models. Hands-on experience with real-world datasets.',
            postedDate: '2024-01-14',
            type: 'Full-time',
            durationMonths: 6,
            isPaid: true,
            linkedinUrl: 'https://www.linkedin.com/jobs/search/?keywords=Data%20Science%20Intern&location=Hyderabad',
            naukriUrl: 'https://www.naukri.com/job-listings-data-science-intern-amazon-hyderabad',
            externalApplicationRequired: true
          },
          {
            id: 3,
            title: 'Frontend Development Intern',
            company: { name: 'Meta' },
            location: 'Bangalore, India',
            stipendMin: 45000,
            stipendMax: 70000,
            skills: ['React', 'JavaScript', 'CSS', 'TypeScript', 'GraphQL'],
            description: 'Create beautiful and performant user interfaces for billions of users. Work with the latest frontend technologies.',
            postedDate: '2024-01-13',
            type: 'Full-time',
            durationMonths: 4,
            isPaid: true,
            linkedinUrl: 'https://www.linkedin.com/jobs/search/?keywords=Frontend%20Development%20Intern&location=Bangalore',
            naukriUrl: 'https://www.naukri.com/job-listings-frontend-development-intern-meta-bangalore',
            externalApplicationRequired: true
          },
          {
            id: 4,
            title: 'Cloud Computing Intern',
            company: { name: 'Microsoft' },
            location: 'Hyderabad, India',
            stipendMin: 55000,
            stipendMax: 85000,
            skills: ['AWS', 'Azure', 'GCP', 'Terraform', 'Kubernetes'],
            description: 'Work on cloud infrastructure and deployment pipelines. Learn from industry experts in cloud technologies.',
            postedDate: '2024-01-12',
            type: 'Full-time',
            durationMonths: 6,
            isPaid: true,
            linkedinUrl: 'https://www.linkedin.com/jobs/search/?keywords=Cloud%20Computing%20Intern&location=Hyderabad',
            naukriUrl: 'https://www.naukri.com/job-listings-cloud-computing-intern-microsoft-hyderabad',
            externalApplicationRequired: true
          },
          {
            id: 5,
            title: 'Mobile App Development Intern',
            company: { name: 'Flipkart' },
            location: 'Bangalore, India',
            stipendMin: 40000,
            stipendMax: 65000,
            skills: ['React Native', 'iOS', 'Android', 'JavaScript', 'TypeScript'],
            description: 'Develop mobile applications for millions of users across India. Work on high-impact projects.',
            postedDate: '2024-01-11',
            type: 'Full-time',
            durationMonths: 5,
            isPaid: true,
            linkedinUrl: 'https://www.linkedin.com/jobs/search/?keywords=Mobile%20App%20Development%20Intern&location=Bangalore',
            naukriUrl: 'https://www.naukri.com/job-listings-mobile-app-development-intern-flipkart-bangalore',
            externalApplicationRequired: true
          },
          {
            id: 6,
            title: 'Cybersecurity Intern',
            company: { name: 'Cisco' },
            location: 'Bangalore, India',
            stipendMin: 50000,
            stipendMax: 75000,
            skills: ['Cybersecurity', 'Penetration Testing', 'Network Security', 'Python'],
            description: 'Protect systems and data from security threats. Work on real security challenges and learn best practices.',
            postedDate: '2024-01-10',
            type: 'Full-time',
            durationMonths: 6,
            isPaid: true,
            linkedinUrl: 'https://www.linkedin.com/jobs/search/?keywords=Cybersecurity%20Intern&location=Bangalore',
            naukriUrl: 'https://www.naukri.com/job-listings-cybersecurity-intern-cisco-bangalore',
            externalApplicationRequired: true
          }
        ]);
        setTotalPages(2);
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Error fetching internships:', error);
      toast.error('Failed to load internships');
      setLoading(false);
    }
  };

  const handleApply = async (internshipId) => {
    try {
      const internship = internships.find(i => i.id === internshipId);
      if (internship) {
        if (internship.externalApplicationRequired) {
          if (internship.linkedinUrl) {
            window.open(internship.linkedinUrl, '_blank');
          }
          if (internship.naukriUrl) {
            window.open(internship.naukriUrl, '_blank');
          }
          toast.success(`Please apply on LinkedIn and Naukri to verify this is a real internship. After applying, come back to confirm.`);
          setInternships(internships.filter(i => i.id !== internshipId));
        } else {
          toast.success(`Application submitted successfully for ${internship.title} at ${internship.company.name}`);
          setInternships(internships.filter(i => i.id !== internshipId));
        }
      } else {
        toast.error('Internship not found');
      }
    } catch (error) {
      console.error('Error applying for internship:', error);
      toast.error('Failed to apply for internship');
    }
  };

  const filteredInternships = internships.filter(internship =>
    internship.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    internship.company?.name?.toLowerCase().includes(searchTerm.toLowerCase())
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
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Internship Search</h2>
        </div>

        <div className="mb-6 relative">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search internships by title or company..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {loading ? (
          <div className="text-center py-12">Loading internships...</div>
        ) : filteredInternships.length === 0 ? (
          <div className="text-center py-12 text-gray-600 dark:text-gray-400">
            No internships found
          </div>
        ) : (
          <div className="space-y-4">
            {filteredInternships.map((internship) => (
              <motion.div
                key={internship.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:border-blue-300 dark:hover:border-blue-700 transition-all"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {internship.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      {internship.company?.name}
                    </p>
                    <div className="mt-3 flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                      <div className="flex items-center">
                        <MapPinIcon className="h-4 w-4 mr-1" />
                        {internship.location}
                      </div>
                      <div className="flex items-center">
                        <CurrencyDollarIcon className="h-4 w-4 mr-1" />
                        ₹{internship.stipendMin} - ₹{internship.stipendMax}/month
                      </div>
                      <div className="flex items-center">
                        <ClockIcon className="h-4 w-4 mr-1" />
                        {internship.durationMonths} months
                      </div>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {internship.skills?.slice(0, 5).map((skill, index) => (
                        <span key={index} className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded text-xs">
                          {skill}
                        </span>
                      ))}
                    </div>
                    <p className="mt-3 text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                      {internship.description}
                    </p>
                  </div>
                  <button
                    onClick={() => handleApply(internship.id)}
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
    </motion.div>
  );
};

export default InternshipSearch;
