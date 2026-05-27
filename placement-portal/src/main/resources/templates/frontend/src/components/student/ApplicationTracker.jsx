// frontend/src/components/student/ApplicationTracker.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { DocumentTextIcon, CalendarIcon, CheckCircleIcon, ClockIcon, XCircleIcon, ArrowTopRightOnSquareIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const ApplicationTracker = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      // Simulate API call with mock data
      setTimeout(() => {
        setApplications([
          {
            id: 1,
            job: {
              id: 1,
              title: 'Software Engineer',
              company: { name: 'Google' },
              linkedinUrl: 'https://www.linkedin.com/jobs/search/?keywords=Software%20Engineer&location=Bangalore&f_C=1441%2C1065&f_E=2',
              naukriUrl: 'https://www.naukri.com/job-listings-software-engineer-google-bangalore-0-5-years',
              externalApplicationRequired: true
            },
            appliedDate: '2024-01-20T10:30:00',
            status: 'PENDING',
            linkedinApplied: true,
            naukriApplied: false,
            linkedinApplicationDate: '2024-01-20T10:35:00',
            naukriApplicationDate: null,
            externalApplicationVerified: false,
            offerAccepted: false
          },
          {
            id: 2,
            job: {
              id: 2,
              title: 'Full Stack Developer',
              company: { name: 'Microsoft' },
              linkedinUrl: 'https://www.linkedin.com/jobs/search/?keywords=Full%20Stack%20Developer&location=Hyderabad&f_C=1035&f_E=2',
              naukriUrl: 'https://www.naukri.com/job-listings-full-stack-developer-microsoft-hyderabad-3-6-years',
              externalApplicationRequired: true
            },
            appliedDate: '2024-01-19T14:20:00',
            status: 'SHORTLISTED',
            linkedinApplied: true,
            naukriApplied: true,
            linkedinApplicationDate: '2024-01-19T14:25:00',
            naukriApplicationDate: '2024-01-19T14:30:00',
            externalApplicationVerified: true,
            offerAccepted: false
          },
          {
            id: 3,
            job: {
              id: 3,
              title: 'Data Scientist',
              company: { name: 'Amazon' },
              linkedinUrl: 'https://www.linkedin.com/jobs/search/?keywords=Data%20Scientist&location=Mumbai&f_C=1000&f_E=2',
              naukriUrl: 'https://www.naukri.com/job-listings-data-scientist-amazon-mumbai-2-4-years',
              externalApplicationRequired: true
            },
            appliedDate: '2024-01-18T09:15:00',
            status: 'SELECTED',
            linkedinApplied: true,
            naukriApplied: true,
            linkedinApplicationDate: '2024-01-18T09:20:00',
            naukriApplicationDate: '2024-01-18T09:25:00',
            externalApplicationVerified: true,
            offerAccepted: true,
            offerAcceptedDate: '2024-01-22T16:00:00'
          }
        ]);
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Error fetching applications:', error);
      toast.error('Failed to load applications');
      setLoading(false);
    }
  };

  const handleConfirmExternalApplication = async (applicationId, platform) => {
    try {
      setApplications(applications.map(app => {
        if (app.id === applicationId) {
          const updatedApp = { ...app };
          if (platform === 'linkedin') {
            updatedApp.linkedinApplied = true;
            updatedApp.linkedinApplicationDate = new Date().toISOString();
          } else if (platform === 'naukri') {
            updatedApp.naukriApplied = true;
            updatedApp.naukriApplicationDate = new Date().toISOString();
          }
          // Check if both are applied, then verify
          if (updatedApp.linkedinApplied && updatedApp.naukriApplied) {
            updatedApp.externalApplicationVerified = true;
          }
          return updatedApp;
        }
        return app;
      }));
      toast.success(`Confirmed application on ${platform.charAt(0).toUpperCase() + platform.slice(1)}`);
    } catch (error) {
      console.error('Error confirming external application:', error);
      toast.error('Failed to confirm application');
    }
  };

  const handleAcceptOffer = async (applicationId) => {
    try {
      setApplications(applications.map(app => {
        if (app.id === applicationId) {
          return {
            ...app,
            offerAccepted: true,
            offerAcceptedDate: new Date().toISOString(),
            status: 'OFFER_ACCEPTED'
          };
        }
        return app;
      }));
      toast.success('Offer accepted successfully!');
    } catch (error) {
      console.error('Error accepting offer:', error);
      toast.error('Failed to accept offer');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'ACCEPTED':
      case 'OFFER_ACCEPTED':
      case 'SELECTED':
        return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300';
      case 'REJECTED':
        return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300';
      case 'INTERVIEW_SCHEDULED':
      case 'SHORTLISTED':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300';
      case 'PENDING':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-300';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'ACCEPTED':
        return <CheckCircleIcon className="h-5 w-5" />;
      case 'REJECTED':
        return <XCircleIcon className="h-5 w-5" />;
      case 'INTERVIEW_SCHEDULED':
        return <CalendarIcon className="h-5 w-5" />;
      case 'PENDING':
        return <ClockIcon className="h-5 w-5" />;
      default:
        return <DocumentTextIcon className="h-5 w-5" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6">
        <div className="flex items-center mb-6">
          <DocumentTextIcon className="h-8 w-8 text-blue-600 mr-3" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Application Tracker</h2>
        </div>

        {loading ? (
          <div className="text-center py-12">Loading applications...</div>
        ) : applications.length === 0 ? (
          <div className="text-center py-12 text-gray-600 dark:text-gray-400">
            No applications yet. Start applying for jobs!
          </div>
        ) : (
          <div className="space-y-4">
            {applications.map((application) => (
              <motion.div
                key={application.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:border-blue-300 dark:hover:border-blue-700 transition-all"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {application.job?.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      {application.job?.company?.name}
                    </p>
                    <div className="mt-3 flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                      <div className="flex items-center">
                        <CalendarIcon className="h-4 w-4 mr-1" />
                        Applied: {new Date(application.appliedDate).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  <div className={`flex items-center px-3 py-1 rounded-full text-sm ${getStatusColor(application.status)}`}>
                    {getStatusIcon(application.status)}
                    <span className="ml-2">{application.status.replace('_', ' ')}</span>
                  </div>
                </div>

                {application.job?.externalApplicationRequired && (
                  <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                      External Application Verification
                    </p>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-gray-700 dark:text-gray-300">LinkedIn:</span>
                          {application.linkedinApplied ? (
                            <CheckCircleIcon className="h-4 w-4 text-green-600" />
                          ) : (
                            <ClockIcon className="h-4 w-4 text-yellow-600" />
                          )}
                        </div>
                        <div className="flex items-center space-x-2">
                          {application.job?.linkedinUrl && (
                            <button
                              onClick={() => window.open(application.job.linkedinUrl, '_blank')}
                              className="text-blue-600 hover:text-blue-700 text-sm flex items-center"
                            >
                              <ArrowTopRightOnSquareIcon className="h-4 w-4 mr-1" />
                              Apply on LinkedIn
                            </button>
                          )}
                          {!application.linkedinApplied && (
                            <button
                              onClick={() => handleConfirmExternalApplication(application.id, 'linkedin')}
                              className="text-green-600 hover:text-green-700 text-sm font-medium"
                            >
                              Confirm Applied
                            </button>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-gray-700 dark:text-gray-300">Naukri:</span>
                          {application.naukriApplied ? (
                            <CheckCircleIcon className="h-4 w-4 text-green-600" />
                          ) : (
                            <ClockIcon className="h-4 w-4 text-yellow-600" />
                          )}
                        </div>
                        <div className="flex items-center space-x-2">
                          {application.job?.naukriUrl && (
                            <button
                              onClick={() => window.open(application.job.naukriUrl, '_blank')}
                              className="text-blue-600 hover:text-blue-700 text-sm flex items-center"
                            >
                              <ArrowTopRightOnSquareIcon className="h-4 w-4 mr-1" />
                              Apply on Naukri
                            </button>
                          )}
                          {!application.naukriApplied && (
                            <button
                              onClick={() => handleConfirmExternalApplication(application.id, 'naukri')}
                              className="text-green-600 hover:text-green-700 text-sm font-medium"
                            >
                              Confirm Applied
                            </button>
                          )}
                        </div>
                      </div>
                      {application.externalApplicationVerified && (
                        <div className="mt-2 p-2 bg-green-100 dark:bg-green-900/30 rounded text-sm text-green-700 dark:text-green-300">
                          ✓ External application verified - This is a real job
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {(application.status === 'SELECTED' || application.status === 'OFFER_LETTER_SENT') && !application.offerAccepted && (
                  <div className="mt-4 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                      Congratulations! You've been selected for this position.
                    </p>
                    <button
                      onClick={() => handleAcceptOffer(application.id)}
                      className="w-full py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
                    >
                      Accept Offer
                    </button>
                  </div>
                )}

                {application.offerAccepted && (
                  <div className="mt-4 p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
                    <div className="flex items-center text-green-700 dark:text-green-300">
                      <CheckCircleIcon className="h-5 w-5 mr-2" />
                      <span className="font-semibold">Offer Accepted</span>
                    </div>
                    <p className="text-sm text-green-600 dark:text-green-400 mt-1">
                      Accepted on: {application.offerAcceptedDate ? new Date(application.offerAcceptedDate).toLocaleDateString() : 'N/A'}
                    </p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default ApplicationTracker;
