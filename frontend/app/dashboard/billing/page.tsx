'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { CreditCard, CheckCircle } from 'lucide-react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { subscriptionApi } from '@/lib/api';
import { isAuthenticated } from '@/lib/auth';
import { Subscription } from '@/types';

export default function BillingPage() {
  const router = useRouter();
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [plans, setPlans] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }

    const fetchData = async () => {
      try {
        const [subRes, plansRes] = await Promise.all([
          subscriptionApi.getSubscription(),
          subscriptionApi.getPlans()
        ]);

        setSubscription(subRes.data.subscription);
        setPlans(plansRes.data.plans);
      } catch (error) {
        console.error('Error fetching billing data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [router]);

  const handleUpgrade = async (planType: string) => {
    setActionLoading(true);
    try {
      const response = await subscriptionApi.createCheckout(planType);
      // Redirect to Stripe checkout
      if (response.data.url) {
        window.location.href = response.data.url;
      }
    } catch (error) {
      console.error('Error creating checkout:', error);
      alert('Failed to create checkout session');
      setActionLoading(false);
    }
  };

  const handleCancel = async () => {
    if (!confirm('Are you sure you want to cancel your subscription?')) {
      return;
    }

    setActionLoading(true);
    try {
      await subscriptionApi.cancelSubscription();
      alert('Subscription will be canceled at the end of the billing period');
      // Refresh subscription data
      const response = await subscriptionApi.getSubscription();
      setSubscription(response.data.subscription);
    } catch (error) {
      console.error('Error canceling subscription:', error);
      alert('Failed to cancel subscription');
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </DashboardLayout>
    );
  }

  const currentPlan = subscription?.planType || 'free';

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Billing & Subscription</h1>
          <p className="text-gray-600 mt-2">
            Manage your subscription and billing information
          </p>
        </div>

        {/* Current Subscription */}
        <Card>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Current Plan: {currentPlan.charAt(0).toUpperCase() + currentPlan.slice(1)}
                </h3>
                <p className="text-sm text-gray-600">
                  Status: {subscription?.status || 'Active'}
                </p>
                {subscription?.currentPeriodEnd && (
                  <p className="text-sm text-gray-600">
                    Renews: {new Date(subscription.currentPeriodEnd).toLocaleDateString()}
                  </p>
                )}
              </div>
            </div>
            {currentPlan !== 'free' && subscription?.status === 'active' && (
              <Button
                variant="outline"
                onClick={handleCancel}
                loading={actionLoading}
              >
                Cancel Subscription
              </Button>
            )}
          </div>
        </Card>

        {/* Available Plans */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Available Plans
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {plans && Object.entries(plans).map(([key, plan]: [string, any]) => (
              <Card
                key={key}
                className={`${
                  currentPlan === key
                    ? 'ring-2 ring-blue-600'
                    : ''
                }`}
              >
                {currentPlan === key && (
                  <div className="flex items-center space-x-2 mb-4 text-blue-600">
                    <CheckCircle className="w-5 h-5" />
                    <span className="text-sm font-semibold">Current Plan</span>
                  </div>
                )}
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {plan.name}
                </h3>
                <div className="mb-4">
                  <span className="text-3xl font-bold text-gray-900">
                    ${(plan.amount / 100).toFixed(0)}
                  </span>
                  <span className="text-gray-600 ml-2">/month</span>
                </div>
                <ul className="space-y-2 mb-6">
                  {plan.features.map((feature: string, index: number) => (
                    <li key={index} className="flex items-start text-sm">
                      <CheckCircle className="w-4 h-4 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                {currentPlan !== key && (
                  <Button
                    variant="primary"
                    className="w-full"
                    onClick={() => handleUpgrade(key)}
                    loading={actionLoading}
                  >
                    Upgrade to {plan.name}
                  </Button>
                )}
              </Card>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
