import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Plus, 
  Upload, 
  Calculator, 
  Code 
} from 'lucide-react';

const QuickActions = () => {
  const actions = [
    {
      title: 'Add User',
      description: 'Create a new user account',
      icon: Plus,
      href: '/users',
      color: 'blue'
    },
    {
      title: 'Upload File',
      description: 'Upload a new file',
      icon: Upload,
      href: '/files',
      color: 'green'
    },
    {
      title: 'Calculate',
      description: 'Use utility functions',
      icon: Calculator,
      href: '/utilities',
      color: 'purple'
    },
    {
      title: 'API Explorer',
      description: 'Test API endpoints',
      icon: Code,
      href: '/api',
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
      <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-6">
        Quick Actions
      </h3>

      <div className="space-y-3">
        {actions.map((action, index) => (
          <motion.div
            key={action.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Link
              to={action.href}
              className="flex items-center space-x-3 p-3 rounded-lg hover:bg-secondary-50 dark:hover:bg-secondary-700 transition-colors group"
            >
              <div className={`p-2 rounded-lg ${colorClasses[action.color]}`}>
                <action.icon className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-secondary-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400">
                  {action.title}
                </p>
                <p className="text-xs text-secondary-500 dark:text-secondary-400">
                  {action.description}
                </p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-secondary-200 dark:border-secondary-700">
        <div className="text-center">
          <p className="text-sm text-secondary-600 dark:text-secondary-400 mb-2">
            Need help getting started?
          </p>
          <Link
            to="/api"
            className="text-sm font-medium text-primary-600 hover:text-primary-500"
          >
            View API Documentation
          </Link>
        </div>
      </div>
    </div>
  );
};

export default QuickActions;


