'use client';

import React from 'react';
import { CheckCircle, XCircle, Clock, Loader } from 'lucide-react';
import { Card } from '../ui/Card';
import { AITask } from '@/types';

interface TaskListProps {
  tasks: AITask[];
}

export const TaskList: React.FC<TaskListProps> = ({ tasks }) => {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'failed':
        return <XCircle className="w-5 h-5 text-red-600" />;
      case 'processing':
        return <Loader className="w-5 h-5 text-blue-600 animate-spin" />;
      default:
        return <Clock className="w-5 h-5 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
      case 'processing':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (tasks.length === 0) {
    return (
      <Card>
        <div className="text-center py-8">
          <p className="text-gray-500">No tasks yet. Create your first AI task to get started!</p>
        </div>
      </Card>
    );
  }

  return (
    <Card>
      <div className="space-y-4">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center space-x-4 flex-1">
              {getStatusIcon(task.status)}
              <div className="flex-1">
                <div className="flex items-center space-x-3">
                  <p className="font-medium text-gray-900">
                    {task.taskType.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase())}
                  </p>
                  <span
                    className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                      task.status
                    )}`}
                  >
                    {task.status}
                  </span>
                </div>
                <p className="text-sm text-gray-500 mt-1">
                  Created: {new Date(task.createdAt).toLocaleString()}
                </p>
                {task.tokensUsed && (
                  <p className="text-sm text-gray-500">
                    Tokens used: {task.tokensUsed}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};
