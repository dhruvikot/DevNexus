import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useMutation } from 'react-query';
import { 
  Calculator, 
  Mail, 
  Shuffle, 
  CheckCircle, 
  Hash, 
  Code, 
  Palette,
  Copy
} from 'lucide-react';
import { utilitiesAPI, systemAPI } from '../services/api';
import toast from 'react-hot-toast';

const Utilities = () => {
  const [factorialInput, setFactorialInput] = useState('');
  const [factorialResult, setFactorialResult] = useState(null);
  const [emailData, setEmailData] = useState({
    to: '',
    subject: '',
    text: ''
  });
  const [jsonInput, setJsonInput] = useState('');
  const [jsonOutput, setJsonOutput] = useState('');
  const [colorInput, setColorInput] = useState('#3b82f6');
  const [generatedPassword, setGeneratedPassword] = useState('');
  const [passwordLength, setPasswordLength] = useState(12);
  const [passwordOptions, setPasswordOptions] = useState({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true
  });
  const [currentTime, setCurrentTime] = useState(new Date());
  const [randomData, setRandomData] = useState({
    number: null,
    string: '',
    uuid: ''
  });

  // Factorial calculation mutation
  const factorialMutation = useMutation(utilitiesAPI.calculateFactorial, {
    onSuccess: (response) => {
      console.log('Factorial response:', response.data);
      setFactorialResult(response.data.data);
      toast.success('Factorial calculated successfully!');
    },
    onError: (error) => {
      console.error('Factorial error:', error);
      toast.error(error.response?.data?.message || 'Failed to calculate factorial');
    }
  });

  // Email sending mutation
  const emailMutation = useMutation(utilitiesAPI.sendEmail, {
    onSuccess: () => {
      toast.success('Email sent successfully!');
      setEmailData({ to: '', subject: '', text: '' });
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to send email');
    }
  });

  // Random data generation mutation
  const randomMutation = useMutation(utilitiesAPI.generateRandom, {
    onSuccess: (response) => {
      console.log('Random data response:', response.data);
      if (response.data.data.values && response.data.data.values.length > 0) {
        const value = response.data.data.values[0];
        if (response.data.data.type === 'number') {
          setRandomData(prev => ({ ...prev, number: value }));
        } else if (response.data.data.type === 'string') {
          setRandomData(prev => ({ ...prev, string: value }));
        } else if (response.data.data.type === 'uuid') {
          setRandomData(prev => ({ ...prev, uuid: value }));
        }
      }
      toast.success('Random data generated!');
    },
    onError: (error) => {
      console.error('Random data error:', error);
      toast.error(error.response?.data?.message || 'Failed to generate random data');
    }
  });

  // System health state
  const [healthData, setHealthData] = useState(null);
  const [healthLoading, setHealthLoading] = useState(true);
  const [healthError, setHealthError] = useState(null);

  // Fetch health data function
  const fetchHealthData = async () => {
    try {
      setHealthLoading(true);
      setHealthError(null);
      console.log('Fetching health data...');
      
      const response = await systemAPI.getHealth();
      console.log('Health response received:', response);
      console.log('Health response data:', response.data);
      
      setHealthData(response.data);
      setHealthLoading(false);
    } catch (error) {
      console.error('Health fetch error:', error);
      setHealthError(error);
      setHealthLoading(false);
    }
  };

  // Debug health data
  useEffect(() => {
    console.log('Health data state:', { healthData, healthError, healthLoading });
    
    if (healthData) {
      console.log('Health data received:', healthData);
      console.log('Health data structure:', {
        hasData: !!healthData,
        hasDataData: !!healthData?.data,
        hasDataDataData: !!healthData?.data?.data,
        status: healthData?.data?.data?.status,
        environment: healthData?.data?.data?.environment,
        uptime: healthData?.data?.data?.uptime,
        fullStructure: JSON.stringify(healthData, null, 2)
      });
    }
    if (healthError) {
      console.error('Health data error:', healthError);
    }
  }, [healthData, healthError, healthLoading]);

  // Fetch health data on mount and set up interval
  useEffect(() => {
    fetchHealthData();
    
    // Set up interval to refetch every 30 seconds
    const interval = setInterval(fetchHealthData, 30000);
    
    return () => clearInterval(interval);
  }, []);


  // Real-time clock
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Generate random data
  const generateRandomData = () => {
    const randomNumber = Math.floor(Math.random() * 1000) + 1;
    const randomString = Math.random().toString(36).substring(2, 15);
    const uuid = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
      const r = Math.random() * 16 | 0;
      const v = c === 'x' ? r : ((r & 0x3) | 0x8);
      return v.toString(16);
    });
    
    setRandomData({
      number: randomNumber,
      string: randomString,
      uuid: uuid
    });
  };

  const handleFactorialSubmit = (e) => {
    e.preventDefault();
    const number = parseInt(factorialInput);
    if (number >= 0 && number <= 100) {
      factorialMutation.mutate({ number });
    } else {
      toast.error('Please enter a number between 0 and 100');
    }
  };

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    emailMutation.mutate(emailData);
  };

  const handleRandomGenerate = (type) => {
    randomMutation.mutate({ type });
  };

  // JSON formatter
  const formatJSON = () => {
    try {
      const parsed = JSON.parse(jsonInput);
      setJsonOutput(JSON.stringify(parsed, null, 2));
      toast.success('JSON formatted successfully!');
    } catch (error) {
      toast.error('Invalid JSON format');
    }
  };

  // Password generator
  const generatePassword = () => {
    const chars = {
      uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
      lowercase: 'abcdefghijklmnopqrstuvwxyz',
      numbers: '0123456789',
      symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?'
    };

    let availableChars = '';
    Object.entries(passwordOptions).forEach(([key, enabled]) => {
      if (enabled) availableChars += chars[key];
    });

    if (!availableChars) {
      toast.error('Please select at least one character type');
      return;
    }

    let password = '';
    for (let i = 0; i < passwordLength; i++) {
      password += availableChars.charAt(Math.floor(Math.random() * availableChars.length));
    }
    setGeneratedPassword(password);
    toast.success('Password generated!');
  };

  // Copy to clipboard
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard!');
  };

  // Color converter
  const hexToRgb = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : null;
  };

  const rgb = hexToRgb(colorInput);

  return (
    <div className="p-6 space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-secondary-900 dark:text-white mb-2">
          Utilities
        </h1>
        <p className="text-secondary-600 dark:text-secondary-400">
          Useful tools and calculators for your development workflow
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {/* Factorial Calculator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card"
        >
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300 rounded-lg">
              <Calculator className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
              Factorial Calculator
            </h3>
          </div>

          <form onSubmit={handleFactorialSubmit} className="space-y-4">
            <div>
              <label className="label">
                Enter a number (0-100)
              </label>
              <input
                type="number"
                value={factorialInput}
                onChange={(e) => setFactorialInput(e.target.value)}
                className="input"
                placeholder="Enter a number"
                min="0"
                max="100"
                required
              />
            </div>
            <button
              type="submit"
              disabled={factorialMutation.isLoading}
              className="btn-primary w-full"
            >
              {factorialMutation.isLoading ? 'Calculating...' : 'Calculate Factorial'}
            </button>
          </form>

          {factorialResult && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-6 p-4 bg-green-50 dark:bg-green-900 rounded-lg"
            >
              <div className="flex items-center space-x-2 text-green-800 dark:text-green-200">
                <CheckCircle className="h-5 w-5" />
                <span className="font-medium">Result:</span>
              </div>
              <p className="mt-2 text-lg font-mono text-green-700 dark:text-green-300">
                {factorialResult.input}! = {factorialResult.result.toLocaleString()}
              </p>
            </motion.div>
          )}
        </motion.div>

        {/* Email Sender */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card"
        >
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-300 rounded-lg">
              <Mail className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
              Email Sender
            </h3>
          </div>

          <form onSubmit={handleEmailSubmit} className="space-y-4">
            <div>
              <label className="label">To</label>
              <input
                type="email"
                value={emailData.to}
                onChange={(e) => setEmailData({ ...emailData, to: e.target.value })}
                className="input"
                placeholder="recipient@example.com"
                required
              />
            </div>
            <div>
              <label className="label">Subject</label>
              <input
                type="text"
                value={emailData.subject}
                onChange={(e) => setEmailData({ ...emailData, subject: e.target.value })}
                className="input"
                placeholder="Email subject"
                required
              />
            </div>
            <div>
              <label className="label">Message</label>
              <textarea
                value={emailData.text}
                onChange={(e) => setEmailData({ ...emailData, text: e.target.value })}
                className="input h-24 resize-none"
                placeholder="Your message here..."
                required
              />
            </div>
            <button
              type="submit"
              disabled={emailMutation.isLoading}
              className="btn-primary w-full"
            >
              {emailMutation.isLoading ? 'Sending...' : 'Send Email'}
            </button>
          </form>
        </motion.div>

        {/* JSON Formatter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card"
        >
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-purple-100 text-purple-600 dark:bg-purple-900 dark:text-purple-300 rounded-lg">
              <Code className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
              JSON Formatter
            </h3>
          </div>

          <div className="space-y-4">
            <div>
              <label className="label">JSON Input</label>
              <textarea
                value={jsonInput}
                onChange={(e) => setJsonInput(e.target.value)}
                className="input h-24 resize-none font-mono text-sm"
                placeholder='{"name": "John", "age": 30}'
              />
            </div>
            <button
              onClick={formatJSON}
              className="btn-primary w-full"
            >
              Format JSON
            </button>
            {jsonOutput && (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="label">Formatted Output</label>
                  <button
                    onClick={() => copyToClipboard(jsonOutput)}
                    className="btn-secondary text-xs px-2 py-1"
                  >
                    <Copy className="h-3 w-3 mr-1" />
                    Copy
                  </button>
                </div>
                <pre className="bg-secondary-100 dark:bg-secondary-800 p-3 rounded-lg text-xs font-mono overflow-x-auto">
                  {jsonOutput}
                </pre>
              </div>
            )}
          </div>
        </motion.div>

        {/* Password Generator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="card"
        >
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-indigo-100 text-indigo-600 dark:bg-indigo-900 dark:text-indigo-300 rounded-lg">
              <Hash className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
              Password Generator
            </h3>
          </div>

          <div className="space-y-4">
            <div>
              <label className="label">Length: {passwordLength}</label>
              <input
                type="range"
                min="4"
                max="50"
                value={passwordLength}
                onChange={(e) => setPasswordLength(parseInt(e.target.value))}
                className="w-full"
              />
            </div>
            
            <div className="space-y-2">
              <label className="label">Character Types</label>
              {Object.entries(passwordOptions).map(([key, value]) => (
                <label key={key} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={value}
                    onChange={(e) => setPasswordOptions({
                      ...passwordOptions,
                      [key]: e.target.checked
                    })}
                    className="rounded"
                  />
                  <span className="text-sm capitalize">{key}</span>
                </label>
              ))}
            </div>

            <button
              onClick={generatePassword}
              className="btn-primary w-full"
            >
              Generate Password
            </button>

            {generatedPassword && (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="label">Generated Password</label>
                  <button
                    onClick={() => copyToClipboard(generatedPassword)}
                    className="btn-secondary text-xs px-2 py-1"
                  >
                    <Copy className="h-3 w-3 mr-1" />
                    Copy
                  </button>
                </div>
                <div className="bg-secondary-100 dark:bg-secondary-800 p-3 rounded-lg font-mono text-sm break-all">
                  {generatedPassword}
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Color Converter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="card"
        >
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-pink-100 text-pink-600 dark:bg-pink-900 dark:text-pink-300 rounded-lg">
              <Palette className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
              Color Converter
            </h3>
          </div>

          <div className="space-y-4">
            <div>
              <label className="label">Hex Color</label>
              <div className="flex space-x-2">
                <input
                  type="color"
                  value={colorInput}
                  onChange={(e) => setColorInput(e.target.value)}
                  className="w-12 h-10 rounded border"
                />
                <input
                  type="text"
                  value={colorInput}
                  onChange={(e) => setColorInput(e.target.value)}
                  className="input flex-1 font-mono"
                  placeholder="#3b82f6"
                />
              </div>
            </div>

            {rgb && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-secondary-600 dark:text-secondary-400">RGB</span>
                  <button
                    onClick={() => copyToClipboard(`rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`)}
                    className="btn-secondary text-xs px-2 py-1"
                  >
                    <Copy className="h-3 w-3 mr-1" />
                    Copy
                  </button>
                </div>
                <div className="bg-secondary-100 dark:bg-secondary-800 p-2 rounded font-mono text-sm">
                  rgb({rgb.r}, {rgb.g}, {rgb.b})
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Random Data Generator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card"
        >
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-purple-100 text-purple-600 dark:bg-purple-900 dark:text-purple-300 rounded-lg">
              <Shuffle className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
              Random Data Generator
            </h3>
          </div>

          <div className="space-y-4">
            <p className="text-sm text-secondary-600 dark:text-secondary-400">
              Generate random data for testing and development
            </p>
            
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => handleRandomGenerate('number')}
                disabled={randomMutation.isLoading}
                className="btn-secondary text-sm"
              >
                Random Number
              </button>
              <button
                onClick={() => handleRandomGenerate('string')}
                disabled={randomMutation.isLoading}
                className="btn-secondary text-sm"
              >
                Random String
              </button>
              <button
                onClick={() => handleRandomGenerate('uuid')}
                disabled={randomMutation.isLoading}
                className="btn-secondary text-sm"
              >
                UUID
              </button>
            </div>
          </div>
        </motion.div>

        {/* Real-time Clock */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="card"
        >
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300 rounded-lg">
              <Code className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
              Real-time Clock
            </h3>
          </div>

          <div className="text-center">
            <div className="text-3xl font-mono font-bold text-primary-600 dark:text-primary-400 mb-2">
              {currentTime.toLocaleTimeString()}
            </div>
            <div className="text-sm text-secondary-600 dark:text-secondary-400">
              {currentTime.toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </div>
          </div>
        </motion.div>

        {/* Random Data Generator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="card"
        >
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-purple-100 text-purple-600 dark:bg-purple-900 dark:text-purple-300 rounded-lg">
              <Shuffle className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
              Random Data Generator
            </h3>
          </div>

          <div className="space-y-4">
            <button
              onClick={generateRandomData}
              className="btn-primary w-full"
            >
              Generate Random Data
            </button>

            {randomData.number && (
              <div className="space-y-3">
                <div>
                  <label className="label">Random Number</label>
                  <div className="p-3 bg-secondary-50 dark:bg-secondary-700 rounded-lg font-mono text-sm">
                    {randomData.number}
                  </div>
                </div>
                <div>
                  <label className="label">Random String</label>
                  <div className="p-3 bg-secondary-50 dark:bg-secondary-700 rounded-lg font-mono text-sm">
                    {randomData.string}
                  </div>
                </div>
                <div>
                  <label className="label">UUID</label>
                  <div className="p-3 bg-secondary-50 dark:bg-secondary-700 rounded-lg font-mono text-sm">
                    {randomData.uuid}
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* System Health */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="card"
        >
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-orange-100 text-orange-600 dark:bg-orange-900 dark:text-orange-300 rounded-lg">
              <CheckCircle className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
              System Health
            </h3>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm text-secondary-600 dark:text-secondary-400">System Status</span>
              <button
                onClick={fetchHealthData}
                className="btn-secondary text-xs px-2 py-1"
              >
                Refresh
              </button>
            </div>
            
            {healthLoading && (
              <div className="text-center py-4">
                <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-primary-600"></div>
                <p className="text-sm text-secondary-600 dark:text-secondary-400 mt-2">Loading health data...</p>
              </div>
            )}
            
            {healthError && (
              <div className="text-center py-4">
                <p className="text-sm text-red-600 dark:text-red-400">Error loading health data: {healthError.message}</p>
              </div>
            )}
            
            
            <div className="flex items-center justify-between">
              <span className="text-sm text-secondary-600 dark:text-secondary-400">Status</span>
              <span className="text-sm font-medium text-green-600 dark:text-green-400">
                {healthData?.data?.status || 'Loading...'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-secondary-600 dark:text-secondary-400">Environment</span>
              <span className="text-sm font-medium text-secondary-900 dark:text-white">
                {healthData?.data?.environment || 'Loading...'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-secondary-600 dark:text-secondary-400">Uptime</span>
              <span className="text-sm font-medium text-secondary-900 dark:text-white">
                {healthData?.data?.uptime ? `${Math.round(healthData.data.uptime)}s` : 'Loading...'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-secondary-600 dark:text-secondary-400">Last Check</span>
              <span className="text-sm font-medium text-secondary-900 dark:text-white">
                {healthData?.data?.timestamp ? new Date(healthData.data.timestamp).toLocaleTimeString() : 'Loading...'}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Utilities;


