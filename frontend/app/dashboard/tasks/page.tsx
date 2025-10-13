'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { aiApi } from '@/lib/api';

export default function TasksPage() {
  const [taskType, setTaskType] = useState('content_generation');
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState('');

  const taskTypes = [
    { value: 'content_generation', label: 'Content Generation' },
    { value: 'text_summarization', label: 'Text Summarization' },
    { value: 'data_analysis', label: 'Data Analysis' },
    { value: 'code_generation', label: 'Code Generation' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setResult(null);
    setLoading(true);

    try {
      const response = await aiApi.createTask({
        taskType,
        inputData: { prompt }
      });

      setResult(response.data);
      setPrompt('');
    } catch (error: any) {
      console.error('Error creating task:', error);
      setError(error.response?.data?.message || 'Failed to create task');
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">AI Tasks</h1>
          <p className="text-gray-600 mt-2">
            Create and manage your AI automation tasks
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Create Task Form */}
          <Card>
            <h2 className="text-xl font-semibold mb-4">Create New Task</h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Task Type
                </label>
                <select
                  value={taskType}
                  onChange={(e) => setTaskType(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {taskTypes.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>

              <Input
                label="Prompt"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Enter your prompt or text..."
                required
              />

              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                  {error}
                </div>
              )}

              <Button
                type="submit"
                variant="primary"
                className="w-full"
                loading={loading}
              >
                Create Task
              </Button>
            </form>
          </Card>

          {/* Result Display */}
          <Card>
            <h2 className="text-xl font-semibold mb-4">Task Result</h2>
            
            {result ? (
              <div className="space-y-3">
                <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-sm text-green-800 font-medium">
                    Task created successfully!
                  </p>
                  <p className="text-xs text-green-700 mt-1">
                    Task ID: {result.task.id}
                  </p>
                  <p className="text-xs text-green-700">
                    Status: {result.task.status}
                  </p>
                </div>
                <p className="text-sm text-gray-600">
                  Your task is being processed. Check the dashboard for updates.
                </p>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-500">
                  Task results will appear here once created
                </p>
              </div>
            )}
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
