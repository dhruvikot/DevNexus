import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { Upload, Search, Filter, Download, Trash2, Eye, X } from 'lucide-react';
import { filesAPI } from '../services/api';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import toast from 'react-hot-toast';

const Files = () => {
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const fileInputRef = useRef(null);
  const queryClient = useQueryClient();

  const { data: filesData, isLoading, error } = useQuery('files', () => filesAPI.getFiles());

  const uploadMutation = useMutation(filesAPI.uploadFile, {
    onSuccess: () => {
      toast.success('File uploaded successfully!');
      queryClient.invalidateQueries('files');
      setIsUploadModalOpen(false);
      setSelectedFile(null);
      setUploadProgress(0);
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Upload failed');
      setUploadProgress(0);
    },
  });

  const deleteMutation = useMutation(filesAPI.deleteFile, {
    onSuccess: () => {
      toast.success('File deleted successfully!');
      queryClient.invalidateQueries('files');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Delete failed');
    },
  });

  if (isLoading) return <LoadingSpinner text="Loading files..." />;
  if (error) return <div className="p-6">Error loading files</div>;

  const allFiles = filesData?.data?.data || [];

  // Filter and sort files
  const filteredFiles = allFiles
    .filter(file => {
      // Search filter
      const matchesSearch = file.originalName.toLowerCase().includes(searchTerm.toLowerCase());
      
      // Type filter
      let matchesType = true;
      if (filterType !== 'all') {
        if (filterType === 'images') {
          matchesType = file.mimetype.startsWith('image/');
        } else if (filterType === 'documents') {
          matchesType = file.mimetype.includes('pdf') || 
                       file.mimetype.includes('word') || 
                       file.mimetype.includes('text') ||
                       file.mimetype.includes('document');
        } else if (filterType === 'media') {
          matchesType = file.mimetype.startsWith('video/') || 
                       file.mimetype.startsWith('audio/');
        } else if (filterType === 'archives') {
          matchesType = file.mimetype.includes('zip') || 
                       file.mimetype.includes('rar') ||
                       file.mimetype.includes('compressed');
        }
      }
      
      return matchesSearch && matchesType;
    })
    .sort((a, b) => {
      // Sort filter
      if (sortBy === 'newest') {
        return new Date(b.uploadedAt || b.createdAt) - new Date(a.uploadedAt || a.createdAt);
      } else if (sortBy === 'oldest') {
        return new Date(a.uploadedAt || a.createdAt) - new Date(b.uploadedAt || b.createdAt);
      } else if (sortBy === 'name') {
        return a.originalName.localeCompare(b.originalName);
      } else if (sortBy === 'size') {
        return b.size - a.size;
      }
      return 0;
    });

  const files = filteredFiles;

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getFileIcon = (mimetype) => {
    if (mimetype.startsWith('image/')) return '🖼️';
    if (mimetype.startsWith('video/')) return '🎥';
    if (mimetype.startsWith('audio/')) return '🎵';
    if (mimetype.includes('pdf')) return '📄';
    if (mimetype.includes('word')) return '📝';
    if (mimetype.includes('excel')) return '📊';
    return '📁';
  };

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleUpload = () => {
    if (selectedFile) {
      const formData = new FormData();
      formData.append('file', selectedFile);
      
      uploadMutation.mutate(formData, {
        onUploadProgress: (progressEvent) => {
          const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          setUploadProgress(progress);
        },
      });
    }
  };

  const handleDelete = (fileId) => {
    if (window.confirm('Are you sure you want to delete this file?')) {
      deleteMutation.mutate(fileId);
    }
  };

  const handleDownload = (fileId, fileName) => {
    filesAPI.downloadFile(fileId)
      .then(response => {
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', fileName);
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.URL.revokeObjectURL(url);
      })
      .catch(error => {
        toast.error('Download failed');
      });
  };

  return (
    <div className="p-6 space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-secondary-900 dark:text-white mb-2">
            Files
          </h1>
          <p className="text-secondary-600 dark:text-secondary-400">
            Manage your uploaded files
          </p>
        </div>
        <button 
          onClick={() => setIsUploadModalOpen(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Upload className="h-4 w-4" />
          <span>Upload File</span>
        </button>
      </motion.div>

      {/* Search and Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card"
      >
        <div className="flex items-center space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-secondary-400" />
            <input
              type="text"
              placeholder="Search files..."
              className="input pl-10 pr-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-secondary-400 hover:text-secondary-600 dark:hover:text-secondary-300"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <button 
            onClick={() => setIsFilterModalOpen(true)}
            className={`btn-secondary flex items-center space-x-2 ${
              filterType !== 'all' || sortBy !== 'newest' || searchTerm 
                ? 'bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300' 
                : ''
            }`}
          >
            <Filter className="h-4 w-4" />
            <span>Filter</span>
            {(filterType !== 'all' || sortBy !== 'newest' || searchTerm) && (
              <span className="bg-primary-600 text-white text-xs rounded-full px-2 py-0.5 ml-1">
                {[filterType !== 'all' && 'Type', sortBy !== 'newest' && 'Sort', searchTerm && 'Search'].filter(Boolean).length}
              </span>
            )}
          </button>
        </div>
      </motion.div>

      {/* Files Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        {files.map((file, index) => (
          <motion.div
            key={file._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="card hover:shadow-lg transition-shadow duration-200"
          >
            <div className="text-center">
              <div className="text-4xl mb-3">
                {getFileIcon(file.mimetype)}
              </div>
              <h3 className="text-sm font-medium text-secondary-900 dark:text-white mb-1 truncate">
                {file.originalName}
              </h3>
              <p className="text-xs text-secondary-500 dark:text-secondary-400 mb-3">
                {formatFileSize(file.size)}
              </p>
              <div className="flex items-center justify-center space-x-2">
                <button className="p-2 text-secondary-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  <Eye className="h-4 w-4" />
                </button>
                <button 
                  onClick={() => handleDownload(file._id, file.originalName)}
                  className="p-2 text-secondary-400 hover:text-green-600 dark:hover:text-green-400 transition-colors"
                >
                  <Download className="h-4 w-4" />
                </button>
                <button 
                  onClick={() => handleDelete(file._id)}
                  className="p-2 text-secondary-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {files.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <div className="text-6xl mb-4">📁</div>
          <h3 className="text-lg font-medium text-secondary-900 dark:text-white mb-2">
            No files uploaded yet
          </h3>
          <p className="text-secondary-600 dark:text-secondary-400 mb-6">
            Upload your first file to get started
          </p>
          <button 
            onClick={() => setIsUploadModalOpen(true)}
            className="btn-primary"
          >
            Upload File
          </button>
        </motion.div>
      )}

      {/* Filter Modal */}
      {isFilterModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-secondary-800 rounded-lg p-6 w-full max-w-md mx-4"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
                Filter & Sort Files
              </h3>
              <button
                onClick={() => setIsFilterModalOpen(false)}
                className="text-secondary-400 hover:text-secondary-600 dark:hover:text-secondary-300"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              {/* File Type Filter */}
              <div>
                <label className="label">File Type</label>
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="input"
                >
                  <option value="all">All Files</option>
                  <option value="images">Images</option>
                  <option value="documents">Documents</option>
                  <option value="media">Media (Audio/Video)</option>
                  <option value="archives">Archives</option>
                </select>
              </div>

              {/* Sort By */}
              <div>
                <label className="label">Sort By</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="input"
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                  <option value="name">Name A-Z</option>
                  <option value="size">Size (Largest First)</option>
                </select>
              </div>

              {/* Results Count */}
              <div className="p-3 bg-secondary-50 dark:bg-secondary-700 rounded-lg">
                <p className="text-sm text-secondary-600 dark:text-secondary-400">
                  <strong>Results:</strong> {files.length} of {allFiles.length} files
                </p>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setFilterType('all');
                    setSortBy('newest');
                    setIsFilterModalOpen(false);
                  }}
                  className="btn-secondary flex-1"
                >
                  Clear All
                </button>
                <button
                  onClick={() => setIsFilterModalOpen(false)}
                  className="btn-primary flex-1"
                >
                  Apply
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Upload Modal */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-secondary-800 rounded-lg p-6 w-full max-w-md mx-4"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
                Upload File
              </h3>
              <button
                onClick={() => {
                  setIsUploadModalOpen(false);
                  setSelectedFile(null);
                  setUploadProgress(0);
                }}
                className="text-secondary-400 hover:text-secondary-600 dark:hover:text-secondary-300"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="label">Select File</label>
                <input
                  ref={fileInputRef}
                  type="file"
                  onChange={handleFileSelect}
                  className="input"
                  accept="image/*,video/*,audio/*,.pdf,.doc,.docx,.txt,.mp3,.mp4"
                />
              </div>

              {selectedFile && (
                <div className="p-3 bg-secondary-50 dark:bg-secondary-700 rounded-lg">
                  <p className="text-sm text-secondary-600 dark:text-secondary-400">
                    <strong>Selected:</strong> {selectedFile.name}
                  </p>
                  <p className="text-xs text-secondary-500 dark:text-secondary-500">
                    Size: {formatFileSize(selectedFile.size)}
                  </p>
                </div>
              )}

              {uploadProgress > 0 && uploadProgress < 100 && (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-secondary-600 dark:text-secondary-400">
                    <span>Uploading...</span>
                    <span>{uploadProgress}%</span>
                  </div>
                  <div className="w-full bg-secondary-200 dark:bg-secondary-700 rounded-full h-2">
                    <div
                      className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                </div>
              )}

              <div className="flex space-x-3">
                <button
                  onClick={handleUpload}
                  disabled={!selectedFile || uploadMutation.isLoading}
                  className="btn-primary flex-1"
                >
                  {uploadMutation.isLoading ? 'Uploading...' : 'Upload'}
                </button>
                <button
                  onClick={() => {
                    setIsUploadModalOpen(false);
                    setSelectedFile(null);
                    setUploadProgress(0);
                  }}
                  className="btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Files;


