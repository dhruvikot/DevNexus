import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useQuery } from 'react-query';
import { 
  Users, 
  FileText, 
  Activity,
  TrendingUp
} from 'lucide-react';
import { usersAPI, filesAPI, systemAPI } from '../services/api';
import StatCard from '../components/ui/StatCard';
import RecentActivity from '../components/dashboard/RecentActivity';
import QuickActions from '../components/dashboard/QuickActions';

const Dashboard = () => {
  // State for health data
  const [healthData, setHealthData] = useState(null);
  const [healthLoading, setHealthLoading] = useState(true);
  const [healthError, setHealthError] = useState(null);

  // Fetch health data function
  const fetchHealthData = async () => {
    try {
      setHealthLoading(true);
      setHealthError(null);
      console.log('Dashboard: Fetching health data...');
      
      const response = await systemAPI.getHealth();
      console.log('Dashboard: Health response received:', response);
      console.log('Dashboard: Health data:', response.data);
      console.log('Dashboard: Uptime value:', response.data?.data?.uptime);
      
      setHealthData(response.data);
      setHealthLoading(false);
    } catch (error) {
      console.error('Dashboard: Health fetch error:', error);
      setHealthError(error);
      setHealthLoading(false);
    }
  };

  // Fetch health data on mount and set up interval
  useEffect(() => {
    fetchHealthData();
    
    // Set up interval to refetch every 30 seconds
    const interval = setInterval(fetchHealthData, 30000);
    
    return () => clearInterval(interval);
  }, []);

  // Fetch other data with React Query
  const { data: usersData } = useQuery('users', () => usersAPI.getUsers({ limit: 5 }));
  const { data: filesData } = useQuery('files', () => filesAPI.getFiles({ limit: 5 }));

  const stats = [
    {
      title: 'Total Users',
      value: usersData?.data?.pagination?.total || 0,
      icon: Users,
      color: 'blue',
      change: '+12%',
      changeType: 'positive'
    },
    {
      title: 'Files Uploaded',
      value: filesData?.data?.pagination?.total || 0,
      icon: FileText,
      color: 'green',
      change: '+8%',
      changeType: 'positive'
    },
    {
      title: 'API Calls',
      value: '1,234',
      icon: Activity,
      color: 'purple',
      change: '+23%',
      changeType: 'positive'
    },
    {
      title: 'Uptime',
      value: '99.9%',
      icon: TrendingUp,
      color: 'orange',
      change: '+0.1%',
      changeType: 'positive'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-secondary-900 dark:text-white mb-2">
          Welcome to DevNexus
        </h1>
        <p className="text-secondary-600 dark:text-secondary-400">
          Your comprehensive full-stack development platform
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <StatCard {...stat} />
          </motion.div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2"
        >
          <RecentActivity />
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <QuickActions />
        </motion.div>
      </div>

      {/* System Status */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="card"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
            System Status
          </h3>
          <div className="flex items-center space-x-2 text-green-600">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm font-medium">All Systems Operational</span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            {healthLoading ? (
              <div className="text-2xl font-bold text-secondary-900 dark:text-white">
                <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-primary-600"></div>
              </div>
            ) : healthError ? (
              <div className="text-2xl font-bold text-red-600 dark:text-red-400">
                Error
              </div>
            ) : (
              <div className="text-2xl font-bold text-secondary-900 dark:text-white">
                {healthData?.data?.uptime ? 
                  (Math.floor(healthData.data.uptime / 3600) > 0 ? 
                    `${Math.floor(healthData.data.uptime / 3600)}h` : 
                    `${Math.floor(healthData.data.uptime / 60)}m`) : 
                  '0m'}
              </div>
            )}
            <div className="text-sm text-secondary-600 dark:text-secondary-400">
              Uptime
            </div>
          </div>
          <div className="text-center">
            {healthLoading ? (
              <div className="text-2xl font-bold text-secondary-900 dark:text-white">
                <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-primary-600"></div>
              </div>
            ) : healthError ? (
              <div className="text-2xl font-bold text-red-600 dark:text-red-400">
                Error
              </div>
            ) : (
              <div className="text-2xl font-bold text-secondary-900 dark:text-white">
                {healthData?.data?.environment || 'Development'}
              </div>
            )}
            <div className="text-sm text-secondary-600 dark:text-secondary-400">
              Environment
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-secondary-900 dark:text-white">
              {new Date().toLocaleTimeString()}
            </div>
            <div className="text-sm text-secondary-600 dark:text-secondary-400">
              Last Updated
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;


