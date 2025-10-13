'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Zap, CheckCircle, XCircle, Clock } from 'lucide-react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { TaskList } from '@/components/dashboard/TaskList';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { aiApi, authApi } from '@/lib/api';
import { isAuthenticated } from '@/lib/auth';
import { AITask, TaskStats, User } from '@/types';

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [stats, setStats] = useState<TaskStats | null>(null);
  const [tasks, setTasks] = useState<AITask[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }

    const fetchData = async () => {
      try {
        const [profileRes, statsRes, tasksRes] = await Promise.all([
          authApi.getProfile(),
          aiApi.getStats(),
          aiApi.getTasks({ limit: 5 })
        ]);

        setUser(profileRes.data.user);
        setStats(statsRes.data.stats);
        setTasks(tasksRes.data.tasks);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [router]);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.fullName}!
          </h1>
          <p className="text-gray-600 mt-2">
            Here&apos;s what&apos;s happening with your AI tasks today.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Total Tasks"
            value={stats?.totalTasks || 0}
            icon={Zap}
            description="All time"
          />
          <StatsCard
            title="Completed"
            value={stats?.completedTasks || 0}
            icon={CheckCircle}
            description="Successfully processed"
          />
          <StatsCard
            title="Failed"
            value={stats?.failedTasks || 0}
            icon={XCircle}
            description="Requires attention"
          />
          <StatsCard
            title="Pending"
            value={stats?.pendingTasks || 0}
            icon={Clock}
            description="In queue"
          />
        </div>

        {/* Quick Action */}
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                Create New AI Task
              </h3>
              <p className="text-gray-600 mt-1">
                Generate content, analyze data, or summarize text with AI
              </p>
            </div>
            <Button onClick={() => router.push('/dashboard/tasks')}>
              Create Task
            </Button>
          </div>
        </Card>

        {/* Recent Tasks */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Recent Tasks
          </h2>
          <TaskList tasks={tasks} />
        </div>
      </div>
    </DashboardLayout>
  );
}
