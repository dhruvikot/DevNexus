import React from 'react';
import { motion } from 'framer-motion';
import { Activity, User, FileText, Calculator } from 'lucide-react';

const RecentActivity = () => {
  const activities = [
    {
      id: 1,
      type: 'user',
      action: 'New user registered',
      user: 'John Doe',
      time: '2 minutes ago',
      icon: User,
      color: 'blue'
    },
    {
      id: 2,
      type: 'file',
      action: 'File uploaded',
      user: 'Jane Smith',
      time: '5 minutes ago',
      icon: FileText,
      color: 'green'
    },
    {
      id: 3,
      type: 'utility',
      action: 'Factorial calculated',
      user: 'Mike Johnson',
      time: '10 minutes ago',
      icon: Calculator,
      color: 'purple'
    },
    {
      id: 4,
      type: 'system',
      action: 'System health check',
      user: 'System',
      time: '15 minutes ago',
      icon: Activity,
      color: 'orange'
    }
  ];

  const colorClasses = {
    blue: 'bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300',
    green: 'bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-300',
    purple: 'bg-purple-100 text-purple-600 dark:bg-purple-900 dark:text-purple-300',
    orange: 'bg-orange-100 text-orange-600 dark:bg-orange-900 dark:text-orange-300',
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
          Recent Activity
        </h3>
        <button className="text-sm text-primary-600 hover:text-primary-500 font-medium">
          View all
        </button>
      </div>

      <div className="space-y-4">
        {activities.map((activity, index) => (
          <motion.div
            key={activity.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center space-x-3 p-3 rounded-lg hover:bg-secondary-50 dark:hover:bg-secondary-700 transition-colors"
          >
            <div className={`p-2 rounded-lg ${colorClasses[activity.color]}`}>
              <activity.icon className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-secondary-900 dark:text-white">
                {activity.action}
              </p>
              <p className="text-sm text-secondary-500 dark:text-secondary-400">
                by {activity.user}
              </p>
            </div>
            <div className="text-xs text-secondary-400 dark:text-secondary-500">
              {activity.time}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivity;


