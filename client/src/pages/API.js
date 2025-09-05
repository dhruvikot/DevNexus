import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useMutation } from 'react-query';
import { 
  Code, 
  Play, 
  Copy, 
  Download, 
  Globe, 
  Key,
  Send,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { systemAPI } from '../services/api';
import toast from 'react-hot-toast';

const API = () => {
  const [selectedEndpoint, setSelectedEndpoint] = useState('health');
  const [response, setResponse] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const endpoints = [
    {
      id: 'health',
      method: 'GET',
      path: '/health',
      description: 'Check system health status',
      color: 'green'
    },
    {
      id: 'users',
      method: 'GET',
      path: '/users',
      description: 'Get all users',
      color: 'blue'
    },
    {
      id: 'files',
      method: 'GET',
      path: '/files',
      description: 'Get all files',
      color: 'purple'
    },
    {
      id: 'factorial',
      method: 'POST',
      path: '/utils/factorial',
      description: 'Calculate factorial',
      color: 'orange'
    }
  ];

  const testEndpoint = async (endpoint) => {
    setIsLoading(true);
    setResponse(null);
    
    try {
      let result;
      switch (endpoint.id) {
        case 'health':
          result = await systemAPI.getHealth();
          break;
        case 'users':
          result = await fetch('/api/users', {
            headers: {
              'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
          });
          result = await result.json();
          break;
        case 'files':
          result = await fetch('/api/files', {
            headers: {
              'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
          });
          result = await result.json();
          break;
        case 'factorial':
          result = await fetch('/api/utils/factorial', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            body: JSON.stringify({ number: 5 })
          });
          result = await result.json();
          break;
        default:
          throw new Error('Unknown endpoint');
      }
      
      setResponse({
        status: 'success',
        data: result,
        timestamp: new Date().toISOString()
      });
      toast.success('API call successful!');
    } catch (error) {
      setResponse({
        status: 'error',
        data: error.message,
        timestamp: new Date().toISOString()
      });
      toast.error('API call failed');
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard!');
  };

  const getMethodColor = (method) => {
    switch (method) {
      case 'GET': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'POST': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      case 'PUT': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'DELETE': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  return (
    <div className="p-6 space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-secondary-900 dark:text-white mb-2">
          API Explorer
        </h1>
        <p className="text-secondary-600 dark:text-secondary-400">
          Test and explore the DevNexus API endpoints
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Endpoints List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card"
        >
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300 rounded-lg">
              <Globe className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
              Available Endpoints
            </h3>
          </div>

          <div className="space-y-3">
            {endpoints.map((endpoint) => (
              <div
                key={endpoint.id}
                className={`p-4 rounded-lg border cursor-pointer transition-colors ${
                  selectedEndpoint === endpoint.id
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-900'
                    : 'border-secondary-200 dark:border-secondary-700 hover:border-primary-300 dark:hover:border-primary-600'
                }`}
                onClick={() => setSelectedEndpoint(endpoint.id)}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`px-2 py-1 text-xs font-semibold rounded ${getMethodColor(endpoint.method)}`}>
                    {endpoint.method}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      testEndpoint(endpoint);
                    }}
                    disabled={isLoading}
                    className="btn-primary text-xs px-3 py-1"
                  >
                    {isLoading ? 'Testing...' : 'Test'}
                  </button>
                </div>
                <div className="font-mono text-sm text-secondary-900 dark:text-white mb-1">
                  {endpoint.path}
                </div>
                <div className="text-xs text-secondary-600 dark:text-secondary-400">
                  {endpoint.description}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Response Viewer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card"
        >
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-purple-100 text-purple-600 dark:bg-purple-900 dark:text-purple-300 rounded-lg">
              <Code className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
              Response
            </h3>
          </div>

          {response ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  {response.status === 'success' ? (
                    <CheckCircle className="h-5 w-5 text-green-500" />
                  ) : (
                    <AlertCircle className="h-5 w-5 text-red-500" />
                  )}
                  <span className={`text-sm font-medium ${
                    response.status === 'success' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                  }`}>
                    {response.status === 'success' ? 'Success' : 'Error'}
                  </span>
                </div>
                <button
                  onClick={() => copyToClipboard(JSON.stringify(response.data, null, 2))}
                  className="btn-secondary text-xs px-3 py-1"
                >
                  <Copy className="h-3 w-3 mr-1" />
                  Copy
                </button>
              </div>

              <div className="bg-secondary-100 dark:bg-secondary-800 rounded-lg p-4 overflow-x-auto">
                <pre className="text-xs text-secondary-900 dark:text-white whitespace-pre-wrap">
                  {JSON.stringify(response.data, null, 2)}
                </pre>
              </div>

              <div className="text-xs text-secondary-500 dark:text-secondary-400">
                Timestamp: {new Date(response.timestamp).toLocaleString()}
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <Code className="h-12 w-12 text-secondary-400 mx-auto mb-4" />
              <p className="text-secondary-600 dark:text-secondary-400">
                Select an endpoint and click "Test" to see the response
              </p>
            </div>
          )}
        </motion.div>
      </div>

      {/* API Documentation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="card"
      >
        <div className="flex items-center space-x-3 mb-6">
          <div className="p-2 bg-orange-100 text-orange-600 dark:bg-orange-900 dark:text-orange-300 rounded-lg">
            <Key className="h-5 w-5" />
          </div>
          <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
            API Documentation
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-secondary-900 dark:text-white mb-3">Authentication</h4>
            <p className="text-sm text-secondary-600 dark:text-secondary-400 mb-3">
              All API endpoints require authentication using JWT tokens.
            </p>
            <div className="bg-secondary-100 dark:bg-secondary-800 rounded p-3 font-mono text-xs">
              Authorization: Bearer {'{token}'}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-secondary-900 dark:text-white mb-3">Base URL</h4>
            <p className="text-sm text-secondary-600 dark:text-secondary-400 mb-3">
              All API requests should be made to:
            </p>
            <div className="bg-secondary-100 dark:bg-secondary-800 rounded p-3 font-mono text-xs">
              {window.location.origin}/api
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default API;


