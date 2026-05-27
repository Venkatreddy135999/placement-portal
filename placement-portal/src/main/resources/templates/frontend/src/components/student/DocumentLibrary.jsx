// frontend/src/components/student/DocumentLibrary.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { DocumentTextIcon, MagnifyingGlassIcon, ArrowDownTrayIcon, FolderIcon, TagIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const DocumentLibrary = () => {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      setLoading(true);
      // Simulate API call with mock data
      setTimeout(() => {
        setDocuments([
          {
            id: 1,
            title: 'Resume Template - Professional',
            description: 'Professional resume template suitable for tech jobs. Clean and modern design.',
            fileName: 'resume_template_professional.docx',
            fileUrl: 'https://example.com/resume-template.docx',
            fileSize: 256000,
            fileType: 'DOCX',
            documentType: 'DOC',
            documentCategory: 'TEMPLATE',
            uploadedBy: { username: 'Placement Cell' },
            isPublic: true,
            downloadCount: 1250,
            expiryDate: null,
            tags: ['resume', 'template', 'professional'],
            status: 'ACTIVE'
          },
          {
            id: 2,
            title: 'Interview Preparation Guide',
            description: 'Comprehensive guide for interview preparation covering technical and HR questions.',
            fileName: 'interview_preparation_guide.pdf',
            fileUrl: 'https://example.com/interview-guide.pdf',
            fileSize: 5120000,
            fileType: 'PDF',
            documentType: 'PDF',
            documentCategory: 'GUIDELINE',
            uploadedBy: { username: 'Placement Cell' },
            isPublic: true,
            downloadCount: 890,
            expiryDate: null,
            tags: ['interview', 'preparation', 'guide'],
            status: 'ACTIVE'
          },
          {
            id: 3,
            title: 'Offer Letter Sample',
            description: 'Sample offer letter format for reference. Understand what to expect in job offers.',
            fileName: 'offer_letter_sample.pdf',
            fileUrl: 'https://example.com/offer-letter.pdf',
            fileSize: 128000,
            fileType: 'PDF',
            documentType: 'PDF',
            documentCategory: 'OFFER_LETTER',
            uploadedBy: { username: 'Placement Cell' },
            isPublic: true,
            downloadCount: 450,
            expiryDate: null,
            tags: ['offer', 'letter', 'sample'],
            status: 'ACTIVE'
          },
          {
            id: 4,
            title: 'Placement Statistics 2023',
            description: 'Annual placement statistics report showing company-wise placement data and salary trends.',
            fileName: 'placement_statistics_2023.pdf',
            fileUrl: 'https://example.com/placement-stats.pdf',
            fileSize: 10240000,
            fileType: 'PDF',
            documentType: 'PDF',
            documentCategory: 'PLACEMENT_REPORT',
            uploadedBy: { username: 'Placement Cell' },
            isPublic: true,
            downloadCount: 2100,
            expiryDate: null,
            tags: ['statistics', 'placement', 'report'],
            status: 'ACTIVE'
          },
          {
            id: 5,
            title: 'Aptitude Test Practice Papers',
            description: 'Collection of aptitude test papers from previous years for practice.',
            fileName: 'aptitude_practice_papers.zip',
            fileUrl: 'https://example.com/aptitude-papers.zip',
            fileSize: 5120000,
            fileType: 'ZIP',
            documentType: 'OTHER',
            documentCategory: 'TRAINING_MATERIAL',
            uploadedBy: { username: 'Training Department' },
            isPublic: true,
            downloadCount: 1560,
            expiryDate: null,
            tags: ['aptitude', 'practice', 'test'],
            status: 'ACTIVE'
          },
          {
            id: 6,
            title: 'Company Information - Google',
            description: 'Detailed information about Google including culture, work environment, and interview process.',
            fileName: 'google_company_info.pdf',
            fileUrl: 'https://example.com/google-info.pdf',
            fileSize: 2560000,
            fileType: 'PDF',
            documentType: 'PDF',
            documentCategory: 'COMPANY_INFO',
            uploadedBy: { username: 'Placement Cell' },
            isPublic: true,
            downloadCount: 780,
            expiryDate: null,
            tags: ['google', 'company', 'information'],
            status: 'ACTIVE'
          },
          {
            id: 7,
            title: 'Cover Letter Template',
            description: 'Professional cover letter template to accompany your resume.',
            fileName: 'cover_letter_template.docx',
            fileUrl: 'https://example.com/cover-letter.docx',
            fileSize: 128000,
            fileType: 'DOCX',
            documentType: 'DOC',
            documentCategory: 'TEMPLATE',
            uploadedBy: { username: 'Placement Cell' },
            isPublic: true,
            downloadCount: 920,
            expiryDate: null,
            tags: ['cover', 'letter', 'template'],
            status: 'ACTIVE'
          },
          {
            id: 8,
            title: 'Technical Interview Questions',
            description: 'Collection of technical interview questions for various programming languages and frameworks.',
            fileName: 'technical_interview_questions.pdf',
            fileUrl: 'https://example.com/technical-questions.pdf',
            fileSize: 3072000,
            fileType: 'PDF',
            documentType: 'PDF',
            documentCategory: 'TRAINING_MATERIAL',
            uploadedBy: { username: 'Placement Cell' },
            isPublic: true,
            downloadCount: 1340,
            expiryDate: null,
            tags: ['technical', 'interview', 'questions'],
            status: 'ACTIVE'
          }
        ]);
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Error fetching documents:', error);
      toast.error('Failed to load documents');
      setLoading(false);
    }
  };

  const handleDownload = async (documentId) => {
    try {
      const document = documents.find(d => d.id === documentId);
      if (document) {
        window.open(document.fileUrl, '_blank');
        setDocuments(documents.map(d => 
          d.id === documentId ? { ...d, downloadCount: d.downloadCount + 1 } : d
        ));
        toast.success('Download started');
      }
    } catch (error) {
      console.error('Error downloading document:', error);
      toast.error('Failed to download document');
    }
  };

  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = doc.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.tags?.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = filterCategory === 'all' || doc.documentCategory === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const getCategoryColor = (category) => {
    const colors = {
      'RESUME': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
      'OFFER_LETTER': 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300',
      'CERTIFICATE': 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300',
      'TRAINING_MATERIAL': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300',
      'COMPANY_INFO': 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300',
      'PLACEMENT_REPORT': 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300',
      'GUIDELINE': 'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300',
      'TEMPLATE': 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-300',
      'OTHER': 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-300'
    };
    return colors[category] || colors['OTHER'];
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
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
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Document Library</h2>
        </div>

        <div className="mb-6 flex gap-4">
          <div className="flex-1 relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search documents..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Categories</option>
            <option value="RESUME">Resume</option>
            <option value="OFFER_LETTER">Offer Letter</option>
            <option value="CERTIFICATE">Certificate</option>
            <option value="TRAINING_MATERIAL">Training Material</option>
            <option value="COMPANY_INFO">Company Info</option>
            <option value="PLACEMENT_REPORT">Placement Report</option>
            <option value="GUIDELINE">Guideline</option>
            <option value="TEMPLATE">Template</option>
          </select>
        </div>

        {loading ? (
          <div className="text-center py-12">Loading documents...</div>
        ) : filteredDocuments.length === 0 ? (
          <div className="text-center py-12 text-gray-600 dark:text-gray-400">
            No documents found
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDocuments.map((doc) => (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:border-blue-300 dark:hover:border-blue-700 transition-all"
              >
                <div className="flex items-start mb-3">
                  <div className="h-12 w-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-white mr-3">
                    <DocumentTextIcon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white line-clamp-2">
                      {doc.title}
                    </h3>
                    <span className={`px-2 py-1 rounded text-xs ${getCategoryColor(doc.documentCategory)}`}>
                      {doc.documentCategory.replace('_', ' ')}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
                  {doc.description}
                </p>

                <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                  <span>{doc.fileType}</span>
                  <span>{formatFileSize(doc.fileSize)}</span>
                </div>

                <div className="flex items-center gap-2 mb-3">
                  {doc.tags.slice(0, 2).map((tag, idx) => (
                    <span key={idx} className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded text-xs">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                  <span>{doc.downloadCount} downloads</span>
                  <span>by {doc.uploadedBy?.username}</span>
                </div>

                <button
                  onClick={() => handleDownload(doc.id)}
                  className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm flex items-center justify-center"
                >
                  <ArrowDownTrayIcon className="h-4 w-4 mr-1" />
                  Download
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default DocumentLibrary;
