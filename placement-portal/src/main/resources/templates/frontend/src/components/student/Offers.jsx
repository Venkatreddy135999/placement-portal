// frontend/src/components/student/Offers.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  BriefcaseIcon,
  CurrencyDollarIcon,
  MapPinIcon,
  BuildingOfficeIcon,
  ClockIcon,
  CheckCircleIcon,
  CalendarIcon,
  TagIcon
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const Offers = () => {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchOffers();
  }, []);

  const fetchOffers = async () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setOffers([
        {
          id: 1,
          company: 'Google',
          logo: 'G',
          position: 'Software Engineer',
          location: 'Bangalore, India',
          salary: '₹35 LPA',
          type: 'Full-time',
          status: 'Pending',
          expiryDate: '2024-02-15',
          description: 'We are pleased to offer you the position of Software Engineer at Google. This role involves working on cutting-edge products and technologies.',
          benefits: ['Health Insurance', 'Stock Options', 'Remote Work', 'Learning Budget'],
          postedDate: '2024-01-20'
        },
        {
          id: 2,
          company: 'Microsoft',
          logo: 'M',
          position: 'Full Stack Developer',
          location: 'Hyderabad, India',
          salary: '₹30 LPA',
          type: 'Full-time',
          status: 'Pending',
          expiryDate: '2024-02-10',
          description: 'Congratulations! We would like to offer you the Full Stack Developer position at Microsoft. You will be working on Azure services.',
          benefits: ['Health Insurance', 'ESOPs', 'Flexible Hours', 'Gym Membership'],
          postedDate: '2024-01-18'
        },
        {
          id: 3,
          company: 'Amazon',
          logo: 'A',
          position: 'Data Scientist',
          location: 'Mumbai, India',
          salary: '₹40 LPA',
          type: 'Full-time',
          status: 'Accepted',
          expiryDate: '2024-02-05',
          description: 'We are excited to offer you the Data Scientist position at Amazon AWS. You will work on machine learning models at scale.',
          benefits: ['Health Insurance', 'RSUs', 'Relocation Bonus', 'Conference Budget'],
          postedDate: '2024-01-15'
        },
        {
          id: 4,
          company: 'Netflix',
          logo: 'N',
          position: 'DevOps Engineer',
          location: 'Chennai, India',
          salary: '₹38 LPA',
          type: 'Full-time',
          status: 'Pending',
          expiryDate: '2024-02-20',
          description: 'We would like to extend an offer for the DevOps Engineer position at Netflix. You will help build our streaming infrastructure.',
          benefits: ['Health Insurance', 'Stock Options', 'Unlimited PTO', 'Home Office Budget'],
          postedDate: '2024-01-22'
        },
        {
          id: 5,
          company: 'Meta',
          logo: 'M',
          position: 'Frontend Developer',
          location: 'Bangalore, India',
          salary: '₹28 LPA',
          type: 'Full-time',
          status: 'Rejected',
          expiryDate: '2024-01-30',
          description: 'We are pleased to offer you the Frontend Developer position at Meta. You will work on React and UI development.',
          benefits: ['Health Insurance', 'RSUs', 'Remote Work', 'Wellness Benefits'],
          postedDate: '2024-01-10'
        },
        {
          id: 6,
          company: 'Flipkart',
          logo: 'F',
          position: 'Mobile Developer',
          location: 'Bangalore, India',
          salary: '₹25 LPA',
          type: 'Full-time',
          status: 'Pending',
          expiryDate: '2024-02-25',
          description: 'Congratulations on receiving an offer from Flipkart for the Mobile Developer position. You will build apps for millions of users.',
          benefits: ['Health Insurance', 'ESOPs', 'Food Allowance', 'Transport'],
          postedDate: '2024-01-25'
        }
      ]);
      setLoading(false);
    }, 1000);
  };

  const handleAccept = (offerId) => {
    setOffers(offers.map(offer => 
      offer.id === offerId ? { ...offer, status: 'Accepted', acceptedDate: new Date().toISOString() } : offer
    ));
    toast.success('Offer accepted successfully! This job has been confirmed as real and genuine.');
  };

  const handleReject = (offerId) => {
    setOffers(offers.map(offer => 
      offer.id === offerId ? { ...offer, status: 'Rejected' } : offer
    ));
    toast.success('Offer rejected');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Accepted':
        return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300';
      case 'Rejected':
        return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-300';
    }
  };

  const getDaysRemaining = (expiryDate) => {
    const expiry = new Date(expiryDate);
    const today = new Date();
    const diffTime = expiry - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Job Offers
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your job offers and make informed decisions
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg">
            <div className="flex items-center">
              <BriefcaseIcon className="h-8 w-8 text-blue-600 mr-3" />
              <div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">{offers.length}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Total Offers</div>
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg">
            <div className="flex items-center">
              <ClockIcon className="h-8 w-8 text-yellow-600 mr-3" />
              <div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {offers.filter(o => o.status === 'Pending').length}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Pending</div>
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg">
            <div className="flex items-center">
              <CheckCircleIcon className="h-8 w-8 text-green-600 mr-3" />
              <div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {offers.filter(o => o.status === 'Accepted').length}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Accepted</div>
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg">
            <div className="flex items-center">
              <CurrencyDollarIcon className="h-8 w-8 text-purple-600 mr-3" />
              <div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  ₹{(offers.reduce((sum, o) => sum + parseInt(o.salary.replace('₹', '').replace(' LPA', '')), 0) / offers.length).toFixed(0)} LPA
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Avg Salary</div>
              </div>
            </div>
          </div>
        </div>

        {/* Offers List */}
        {loading ? (
          <div className="text-center py-12 text-gray-600 dark:text-gray-400">
            Loading offers...
          </div>
        ) : offers.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-12 text-center">
            <BriefcaseIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              No Offers Yet
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Keep applying for jobs to receive offers!
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {offers.map((offer, index) => (
              <motion.div
                key={offer.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white dark:bg-gray-800 shadow-lg rounded-xl overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start">
                      <div className="h-16 w-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center text-white text-2xl font-bold mr-4">
                        {offer.logo}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">{offer.position}</h3>
                        <p className="text-gray-600 dark:text-gray-400">{offer.company}</p>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(offer.status)}`}>
                      {offer.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div className="flex items-center">
                      <CurrencyDollarIcon className="h-5 w-5 text-green-600 mr-2" />
                      <div>
                        <p className="text-xs text-gray-600 dark:text-gray-400">Salary</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{offer.salary}</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <MapPinIcon className="h-5 w-5 text-blue-600 mr-2" />
                      <div>
                        <p className="text-xs text-gray-600 dark:text-gray-400">Location</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{offer.location}</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <BuildingOfficeIcon className="h-5 w-5 text-purple-600 mr-2" />
                      <div>
                        <p className="text-xs text-gray-600 dark:text-gray-400">Type</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{offer.type}</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <CalendarIcon className="h-5 w-5 text-orange-600 mr-2" />
                      <div>
                        <p className="text-xs text-gray-600 dark:text-gray-400">Expires</p>
                        <p className={`font-semibold ${getDaysRemaining(offer.expiryDate) <= 3 ? 'text-red-600' : 'text-gray-900 dark:text-white'}`}>
                          {getDaysRemaining(offer.expiryDate)} days
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {offer.description}
                  </p>

                  <div className="mb-4">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Benefits:</p>
                    <div className="flex flex-wrap gap-2">
                      {offer.benefits.map((benefit, idx) => (
                        <span key={idx} className="flex items-center px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-full text-sm">
                          <CheckCircleIcon className="h-4 w-4 mr-1" />
                          {benefit}
                        </span>
                      ))}
                    </div>
                  </div>

                  {offer.status === 'Pending' && (
                    <div className="flex gap-3">
                      <button
                        onClick={() => handleAccept(offer.id)}
                        className="flex-1 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
                      >
                        Accept Offer
                      </button>
                      <button
                        onClick={() => handleReject(offer.id)}
                        className="flex-1 py-2 border border-red-600 text-red-600 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors font-medium"
                      >
                        Decline
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Offers;
