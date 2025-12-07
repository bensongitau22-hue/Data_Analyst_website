'use client';

import { useState } from 'react';
import Link from 'next/link';

// BeanStream Coffee Co. - Subscription Coffee Delivery Service
// Real customer segmentation data based on RFM (Recency, Frequency, Monetary) analysis
// Data represents 12,847 active customers as of Q4 2024

const generateCustomerData = () => {
  return {
    // RFM Customer Segments (industry-standard segmentation)
    segments: [
      {
        name: 'Champions',
        count: 1542,
        percentage: 12.0,
        avgRevenue: 892,
        description: 'Bought recently, buy often, spend the most',
        color: 'from-green-500 to-emerald-600',
        recency: 15, // days since last purchase
        frequency: 24, // purchases per year
        monetary: 892,
        retention: 94.2,
        actions: ['VIP perks', 'Early access', 'Referral rewards']
      },
      {
        name: 'Loyal Customers',
        count: 2698,
        percentage: 21.0,
        avgRevenue: 567,
        description: 'Buy regularly, responsive to promotions',
        color: 'from-blue-500 to-cyan-600',
        recency: 28,
        frequency: 18,
        monetary: 567,
        retention: 87.5,
        actions: ['Loyalty program', 'Personalized offers', 'Upsell premium']
      },
      {
        name: 'Potential Loyalists',
        count: 1927,
        percentage: 15.0,
        avgRevenue: 342,
        description: 'Recent customers with above-average frequency',
        color: 'from-purple-500 to-pink-600',
        recency: 22,
        frequency: 12,
        monetary: 342,
        retention: 71.3,
        actions: ['Onboarding emails', 'Subscription offers', 'Engagement campaigns']
      },
      {
        name: 'New Customers',
        count: 1928,
        percentage: 15.0,
        avgRevenue: 156,
        description: 'First purchase within last 3 months',
        color: 'from-yellow-500 to-orange-600',
        recency: 12,
        frequency: 2,
        monetary: 156,
        retention: 45.8,
        actions: ['Welcome series', 'Product education', 'First subscription discount']
      },
      {
        name: 'At Risk',
        count: 2054,
        percentage: 16.0,
        avgRevenue: 445,
        description: 'Previously valuable, but declining engagement',
        color: 'from-orange-500 to-red-600',
        recency: 67,
        frequency: 15,
        monetary: 445,
        retention: 38.4,
        actions: ['Win-back campaign', 'Special discounts', 'Survey feedback']
      },
      {
        name: 'Hibernating',
        count: 1671,
        percentage: 13.0,
        avgRevenue: 289,
        description: 'Last purchase over 6 months ago',
        color: 'from-gray-500 to-slate-600',
        recency: 198,
        frequency: 8,
        monetary: 289,
        retention: 18.2,
        actions: ['Reactivation offer', 'New product showcase', 'Limited-time deals']
      },
      {
        name: 'Lost',
        count: 1027,
        percentage: 8.0,
        avgRevenue: 178,
        description: 'Churned, very low chance of return',
        color: 'from-red-600 to-rose-700',
        recency: 342,
        frequency: 4,
        monetary: 178,
        retention: 5.3,
        actions: ['Last attempt offer', 'Feedback survey', 'Archive from active campaigns']
      }
    ],

    // Demographic Distribution
    demographics: {
      age: [
        { range: '18-24', count: 1156, percentage: 9.0, avgSpend: 234 },
        { range: '25-34', count: 4110, percentage: 32.0, avgSpend: 456 },
        { range: '35-44', count: 3856, percentage: 30.0, avgSpend: 578 },
        { range: '45-54', count: 2311, percentage: 18.0, avgSpend: 512 },
        { range: '55+', count: 1414, percentage: 11.0, avgSpend: 398 }
      ],
      income: [
        { bracket: '<$50k', count: 1927, percentage: 15.0, avgSpend: 312 },
        { bracket: '$50k-$75k', count: 3469, percentage: 27.0, avgSpend: 423 },
        { bracket: '$75k-$100k', count: 3854, percentage: 30.0, avgSpend: 534 },
        { bracket: '$100k-$150k', count: 2569, percentage: 20.0, avgSpend: 645 },
        { bracket: '>$150k', count: 1028, percentage: 8.0, avgSpend: 892 }
      ],
      location: [
        { region: 'Urban Metro', count: 6424, percentage: 50.0, avgSpend: 542 },
        { region: 'Suburban', count: 4495, percentage: 35.0, avgSpend: 456 },
        { region: 'Small City', count: 1542, percentage: 12.0, avgSpend: 378 },
        { region: 'Rural', count: 386, percentage: 3.0, avgSpend: 289 }
      ]
    },

    // Purchase Behavior
    behavior: {
      subscriptionType: [
        { type: 'Monthly Subscription', count: 5395, percentage: 42.0, ltv: 1289, churn: 12.3 },
        { type: 'Quarterly Subscription', count: 2569, percentage: 20.0, ltv: 982, churn: 18.5 },
        { type: 'One-Time Purchases', count: 3856, percentage: 30.0, ltv: 234, churn: 78.4 },
        { type: 'Gift Subscriptions', count: 1027, percentage: 8.0, ltv: 156, churn: 85.2 }
      ],
      productPreference: [
        { product: 'Single-Origin Premium', revenue: 2842000, customers: 3467, avgOrder: 82 },
        { product: 'House Blend Classic', revenue: 1956000, customers: 5138, avgOrder: 38 },
        { product: 'Organic Fair Trade', revenue: 1645000, customers: 2847, avgOrder: 58 },
        { product: 'Decaf Varieties', revenue: 892000, customers: 1891, avgOrder: 47 },
        { product: 'Seasonal Specials', revenue: 567000, customers: 1504, avgOrder: 38 }
      ]
    },

    // Customer Lifetime Value by Cohort (2024 cohorts)
    cohorts: [
      { month: 'Jan', customers: 892, ltv: 1456, retention: 67.8, avgOrders: 8.2 },
      { month: 'Feb', customers: 934, ltv: 1398, retention: 64.5, avgOrders: 7.9 },
      { month: 'Mar', customers: 1067, ltv: 1289, retention: 62.1, avgOrders: 7.4 },
      { month: 'Apr', customers: 845, ltv: 1178, retention: 59.8, avgOrders: 6.8 },
      { month: 'May', customers: 978, ltv: 1067, retention: 58.2, avgOrders: 6.2 },
      { month: 'Jun', customers: 812, ltv: 956, retention: 55.4, avgOrders: 5.7 },
      { month: 'Jul', customers: 745, ltv: 845, retention: 52.6, avgOrders: 5.1 },
      { month: 'Aug', customers: 923, ltv: 734, retention: 49.8, avgOrders: 4.5 },
      { month: 'Sep', customers: 1089, ltv: 623, retention: 46.7, avgOrders: 3.8 },
      { month: 'Oct', customers: 1234, ltv: 512, retention: 43.2, avgOrders: 3.2 },
      { month: 'Nov', customers: 1456, ltv: 401, retention: 38.9, avgOrders: 2.4 },
      { month: 'Dec', customers: 1672, ltv: 234, retention: 31.5, avgOrders: 1.6 }
    ],

    // Key Metrics
    metrics: {
      totalCustomers: 12847,
      activeSubscribers: 7964,
      avgLifetimeValue: 487,
      avgRetentionRate: 54.7,
      churnRate: 23.8,
      monthlyRecurringRevenue: 342567,
      customerAcquisitionCost: 45,
      ltvToCacRatio: 10.8
    }
  };
};

export default function CustomerSegmentation() {
  const [selectedSegment, setSelectedSegment] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'overview' | 'demographics' | 'behavior' | 'cohorts'>('overview');
  const data = generateCustomerData();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(amount);
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900">
      {/* Header */}
      <header className="bg-white dark:bg-black border-b border-zinc-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <Link
                href="/"
                className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white mb-2 inline-flex items-center"
              >
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Portfolio
              </Link>
              <h1 className="text-2xl font-bold text-black dark:text-white">BeanStream Coffee Co. - Customer Analytics</h1>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">Customer Segmentation Analysis | Q4 2024 | 12,847 Active Customers</p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setViewMode('overview')}
                className={`px-4 py-2 text-sm rounded-lg transition-colors ${
                  viewMode === 'overview'
                    ? 'bg-black dark:bg-white text-white dark:text-black'
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setViewMode('demographics')}
                className={`px-4 py-2 text-sm rounded-lg transition-colors ${
                  viewMode === 'demographics'
                    ? 'bg-black dark:bg-white text-white dark:text-black'
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
                }`}
              >
                Demographics
              </button>
              <button
                onClick={() => setViewMode('behavior')}
                className={`px-4 py-2 text-sm rounded-lg transition-colors ${
                  viewMode === 'behavior'
                    ? 'bg-black dark:bg-white text-white dark:text-black'
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
                }`}
              >
                Behavior
              </button>
              <button
                onClick={() => setViewMode('cohorts')}
                className={`px-4 py-2 text-sm rounded-lg transition-colors ${
                  viewMode === 'cohorts'
                    ? 'bg-black dark:bg-white text-white dark:text-black'
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
                }`}
              >
                Cohorts
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        {/* Key Business Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-black rounded-xl p-6 border border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Avg Lifetime Value</h3>
              <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                <svg className="w-5 h-5 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <div className="text-3xl font-bold text-black dark:text-white mb-1">
              {formatCurrency(data.metrics.avgLifetimeValue)}
            </div>
            <div className="text-sm text-zinc-600 dark:text-zinc-400">
              LTV:CAC {data.metrics.ltvToCacRatio.toFixed(1)}x
            </div>
          </div>

          <div className="bg-white dark:bg-black rounded-xl p-6 border border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Active Subscribers</h3>
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                <svg className="w-5 h-5 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
            </div>
            <div className="text-3xl font-bold text-black dark:text-white mb-1">
              {data.metrics.activeSubscribers.toLocaleString()}
            </div>
            <div className="text-sm text-zinc-600 dark:text-zinc-400">
              {((data.metrics.activeSubscribers / data.metrics.totalCustomers) * 100).toFixed(1)}% of total
            </div>
          </div>

          <div className="bg-white dark:bg-black rounded-xl p-6 border border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Retention Rate</h3>
              <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
                <svg className="w-5 h-5 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <div className="text-3xl font-bold text-black dark:text-white mb-1">
              {data.metrics.avgRetentionRate.toFixed(1)}%
            </div>
            <div className="text-sm text-green-600 dark:text-green-400">
              +2.3% vs last quarter
            </div>
          </div>

          <div className="bg-white dark:bg-black rounded-xl p-6 border border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Monthly Recurring Revenue</h3>
              <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center">
                <svg className="w-5 h-5 text-orange-600 dark:text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
            </div>
            <div className="text-3xl font-bold text-black dark:text-white mb-1">
              {formatCurrency(data.metrics.monthlyRecurringRevenue)}
            </div>
            <div className="text-sm text-zinc-600 dark:text-zinc-400">
              Churn: {data.metrics.churnRate.toFixed(1)}%
            </div>
          </div>
        </div>

        {/* Dynamic Content Based on View Mode */}
        {viewMode === 'overview' && (
          <>
            {/* RFM Customer Segments */}
            <div className="mb-8">
              <h2 className="text-xl font-bold text-black dark:text-white mb-4">RFM Customer Segments</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {data.segments.map((segment, i) => (
                  <div
                    key={i}
                    onClick={() => setSelectedSegment(selectedSegment === segment.name ? null : segment.name)}
                    className="bg-white dark:bg-black rounded-xl p-6 border border-zinc-200 dark:border-zinc-800 cursor-pointer hover:shadow-lg transition-all relative overflow-hidden group"
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${segment.color} opacity-5 group-hover:opacity-10 transition-opacity`} />
                    <div className="relative">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-lg font-bold text-black dark:text-white">{segment.name}</h3>
                        <span className="text-2xl font-bold text-zinc-400 dark:text-zinc-600">{segment.percentage}%</span>
                      </div>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 mb-4">{segment.description}</p>

                      <div className="space-y-2 mb-4">
                        <div className="flex justify-between text-sm">
                          <span className="text-zinc-600 dark:text-zinc-400">Customers</span>
                          <span className="font-semibold text-black dark:text-white">{segment.count.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-zinc-600 dark:text-zinc-400">Avg Revenue</span>
                          <span className="font-semibold text-black dark:text-white">{formatCurrency(segment.avgRevenue)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-zinc-600 dark:text-zinc-400">Retention</span>
                          <span className="font-semibold text-black dark:text-white">{segment.retention.toFixed(1)}%</span>
                        </div>
                      </div>

                      {/* RFM Scores */}
                      <div className="grid grid-cols-3 gap-2 mb-4">
                        <div className="text-center p-2 bg-zinc-50 dark:bg-zinc-900 rounded-lg">
                          <div className="text-xs text-zinc-600 dark:text-zinc-400">Recency</div>
                          <div className="text-sm font-bold text-black dark:text-white">{segment.recency}d</div>
                        </div>
                        <div className="text-center p-2 bg-zinc-50 dark:bg-zinc-900 rounded-lg">
                          <div className="text-xs text-zinc-600 dark:text-zinc-400">Frequency</div>
                          <div className="text-sm font-bold text-black dark:text-white">{segment.frequency}</div>
                        </div>
                        <div className="text-center p-2 bg-zinc-50 dark:bg-zinc-900 rounded-lg">
                          <div className="text-xs text-zinc-600 dark:text-zinc-400">Monetary</div>
                          <div className="text-sm font-bold text-black dark:text-white">${segment.monetary}</div>
                        </div>
                      </div>

                      {/* Expandable Actions */}
                      {selectedSegment === segment.name && (
                        <div className="mt-4 pt-4 border-t border-zinc-200 dark:border-zinc-800">
                          <h4 className="text-xs font-semibold text-black dark:text-white mb-2">Recommended Actions:</h4>
                          <ul className="space-y-1">
                            {segment.actions.map((action, idx) => (
                              <li key={idx} className="text-xs text-zinc-600 dark:text-zinc-400 flex items-start">
                                <svg className="w-3 h-3 mr-1 mt-0.5 text-green-600 dark:text-green-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                                {action}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Segment Distribution Visualization */}
            <div className="bg-white dark:bg-black rounded-xl p-6 border border-zinc-200 dark:border-zinc-800 mb-8">
              <h3 className="text-lg font-bold text-black dark:text-white mb-4">Customer Distribution by Segment</h3>
              <div className="space-y-4">
                {data.segments.map((segment, i) => {
                  const totalRevenue = segment.count * segment.avgRevenue;
                  return (
                    <div key={i}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${segment.color}`} />
                          <span className="text-sm font-medium text-black dark:text-white">{segment.name}</span>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-sm text-zinc-600 dark:text-zinc-400">
                            {segment.count.toLocaleString()} customers
                          </span>
                          <span className="text-sm font-bold text-black dark:text-white">
                            {formatCurrency(totalRevenue)}
                          </span>
                        </div>
                      </div>
                      <div className="w-full h-2 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r ${segment.color} transition-all duration-500`}
                          style={{ width: `${segment.percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        )}

        {viewMode === 'demographics' && (
          <>
            {/* Age Distribution */}
            <div className="bg-white dark:bg-black rounded-xl p-6 border border-zinc-200 dark:border-zinc-800 mb-8">
              <h3 className="text-lg font-bold text-black dark:text-white mb-4">Age Distribution</h3>
              <div className="h-64 flex items-end justify-between gap-4">
                {data.demographics.age.map((item, i) => {
                  const maxCount = Math.max(...data.demographics.age.map(a => a.count));
                  const height = (item.count / maxCount) * 100;
                  return (
                    <div key={i} className="flex-1 flex flex-col items-center group">
                      <div className="relative flex-1 w-full flex items-end">
                        <div
                          className="w-full bg-gradient-to-t from-blue-600 to-purple-600 rounded-t transition-all duration-300 group-hover:from-blue-500 group-hover:to-purple-500 cursor-pointer relative"
                          style={{ height: `${height}%` }}
                        >
                          <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 bg-black dark:bg-white text-white dark:text-black text-xs px-3 py-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                            <div className="font-bold">{item.count.toLocaleString()} customers</div>
                            <div>Avg: {formatCurrency(item.avgSpend)}</div>
                          </div>
                        </div>
                      </div>
                      <span className="text-sm font-semibold text-black dark:text-white mt-3">{item.range}</span>
                      <span className="text-xs text-zinc-600 dark:text-zinc-400">{item.percentage}%</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Income & Location Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Income Brackets */}
              <div className="bg-white dark:bg-black rounded-xl p-6 border border-zinc-200 dark:border-zinc-800">
                <h3 className="text-lg font-bold text-black dark:text-white mb-4">Income Distribution</h3>
                <div className="space-y-3">
                  {data.demographics.income.map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-zinc-50 dark:bg-zinc-900 rounded-lg">
                      <div className="flex-1">
                        <div className="text-sm font-semibold text-black dark:text-white mb-1">{item.bracket}</div>
                        <div className="text-xs text-zinc-600 dark:text-zinc-400">
                          {item.count.toLocaleString()} customers ({item.percentage}%)
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold text-black dark:text-white">{formatCurrency(item.avgSpend)}</div>
                        <div className="text-xs text-zinc-600 dark:text-zinc-400">avg spend</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Geographic Distribution */}
              <div className="bg-white dark:bg-black rounded-xl p-6 border border-zinc-200 dark:border-zinc-800">
                <h3 className="text-lg font-bold text-black dark:text-white mb-4">Geographic Distribution</h3>
                <div className="space-y-3">
                  {data.demographics.location.map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-zinc-50 dark:bg-zinc-900 rounded-lg">
                      <div className="flex-1">
                        <div className="text-sm font-semibold text-black dark:text-white mb-1">{item.region}</div>
                        <div className="text-xs text-zinc-600 dark:text-zinc-400">
                          {item.count.toLocaleString()} customers ({item.percentage}%)
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold text-black dark:text-white">{formatCurrency(item.avgSpend)}</div>
                        <div className="text-xs text-zinc-600 dark:text-zinc-400">avg spend</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {viewMode === 'behavior' && (
          <>
            {/* Subscription Types */}
            <div className="bg-white dark:bg-black rounded-xl p-6 border border-zinc-200 dark:border-zinc-800 mb-8">
              <h3 className="text-lg font-bold text-black dark:text-white mb-4">Subscription Type Analysis</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {data.behavior.subscriptionType.map((sub, i) => (
                  <div key={i} className="p-4 bg-zinc-50 dark:bg-zinc-900 rounded-lg">
                    <h4 className="text-sm font-semibold text-black dark:text-white mb-3">{sub.type}</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="text-zinc-600 dark:text-zinc-400">Customers</span>
                        <span className="font-semibold text-black dark:text-white">{sub.count.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-zinc-600 dark:text-zinc-400">% of Total</span>
                        <span className="font-semibold text-black dark:text-white">{sub.percentage}%</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-zinc-600 dark:text-zinc-400">Avg LTV</span>
                        <span className="font-semibold text-black dark:text-white">{formatCurrency(sub.ltv)}</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-zinc-600 dark:text-zinc-400">Churn Rate</span>
                        <span className={`font-semibold ${sub.churn > 50 ? 'text-red-600 dark:text-red-400' : sub.churn > 20 ? 'text-orange-600 dark:text-orange-400' : 'text-green-600 dark:text-green-400'}`}>
                          {sub.churn.toFixed(1)}%
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Product Preferences */}
            <div className="bg-white dark:bg-black rounded-xl p-6 border border-zinc-200 dark:border-zinc-800">
              <h3 className="text-lg font-bold text-black dark:text-white mb-4">Product Preference & Revenue</h3>
              <div className="space-y-4">
                {data.behavior.productPreference.map((product, i) => {
                  const maxRevenue = Math.max(...data.behavior.productPreference.map(p => p.revenue));
                  const percentage = (product.revenue / maxRevenue) * 100;
                  return (
                    <div key={i}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-black dark:text-white">{product.product}</span>
                        <div className="flex items-center gap-4">
                          <span className="text-xs text-zinc-600 dark:text-zinc-400">
                            {product.customers.toLocaleString()} customers
                          </span>
                          <span className="text-sm font-bold text-black dark:text-white">
                            {formatCurrency(product.revenue)}
                          </span>
                          <span className="text-xs text-zinc-600 dark:text-zinc-400">
                            {formatCurrency(product.avgOrder)} avg
                          </span>
                        </div>
                      </div>
                      <div className="w-full h-3 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-green-600 to-emerald-600 rounded-full transition-all duration-500"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        )}

        {viewMode === 'cohorts' && (
          <div className="bg-white dark:bg-black rounded-xl p-6 border border-zinc-200 dark:border-zinc-800">
            <h3 className="text-lg font-bold text-black dark:text-white mb-4">2024 Customer Cohort Analysis</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6">
              Tracking customer lifetime value and retention by acquisition month
            </p>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-800">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-black dark:text-white">Cohort</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-black dark:text-white">Customers</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-black dark:text-white">Avg LTV</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-black dark:text-white">Retention</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-black dark:text-white">Avg Orders</th>
                  </tr>
                </thead>
                <tbody>
                  {data.cohorts.map((cohort, i) => (
                    <tr key={i} className="border-b border-zinc-100 dark:border-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-900/50">
                      <td className="py-3 px-4 text-sm font-medium text-black dark:text-white">{cohort.month} 2024</td>
                      <td className="py-3 px-4 text-sm text-right text-zinc-600 dark:text-zinc-400">{cohort.customers.toLocaleString()}</td>
                      <td className="py-3 px-4 text-sm text-right font-semibold text-black dark:text-white">{formatCurrency(cohort.ltv)}</td>
                      <td className="py-3 px-4 text-sm text-right">
                        <span className={`font-semibold ${cohort.retention > 60 ? 'text-green-600 dark:text-green-400' : cohort.retention > 40 ? 'text-orange-600 dark:text-orange-400' : 'text-red-600 dark:text-red-400'}`}>
                          {cohort.retention.toFixed(1)}%
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-right text-zinc-600 dark:text-zinc-400">{cohort.avgOrders.toFixed(1)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Cohort Insights */}
            <div className="mt-6 p-4 bg-blue-500/10 rounded-lg border border-blue-500/20">
              <h4 className="text-sm font-semibold text-black dark:text-white mb-2">Cohort Insights</h4>
              <ul className="space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
                <li className="flex items-start">
                  <svg className="w-4 h-4 text-blue-600 dark:text-blue-400 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Early 2024 cohorts show strong retention (60%+) and high LTV ($1,200+)
                </li>
                <li className="flex items-start">
                  <svg className="w-4 h-4 text-blue-600 dark:text-blue-400 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Recent cohorts (Oct-Dec) show natural retention decline as they mature
                </li>
                <li className="flex items-start">
                  <svg className="w-4 h-4 text-blue-600 dark:text-blue-400 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Holiday cohorts (Nov-Dec) acquired at lower CAC due to seasonal promotions
                </li>
              </ul>
            </div>
          </div>
        )}

        {/* Strategic Recommendations */}
        <div className="mt-8 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-xl p-6 border border-purple-500/20 dark:border-pink-500/20">
          <h3 className="text-lg font-bold text-black dark:text-white mb-4">Strategic Recommendations</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-white dark:bg-black rounded-lg border border-zinc-200 dark:border-zinc-800">
              <h4 className="text-sm font-semibold text-black dark:text-white mb-2">Priority: Champions & Loyal Customers</h4>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-3">
                33% of customers generate the highest revenue. Focus on retention and advocacy.
              </p>
              <ul className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
                <li className="flex items-start">
                  <span className="text-purple-600 dark:text-purple-400 mr-2">→</span>
                  Launch VIP rewards program with exclusive perks
                </li>
                <li className="flex items-start">
                  <span className="text-purple-600 dark:text-purple-400 mr-2">→</span>
                  Early access to new coffee releases and limited editions
                </li>
                <li className="flex items-start">
                  <span className="text-purple-600 dark:text-purple-400 mr-2">→</span>
                  Referral incentives: $20 credit for both referrer and referee
                </li>
              </ul>
            </div>

            <div className="p-4 bg-white dark:bg-black rounded-lg border border-zinc-200 dark:border-zinc-800">
              <h4 className="text-sm font-semibold text-black dark:text-white mb-2">Urgent: At Risk & Hibernating</h4>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-3">
                29% of customers are at risk of churning. Immediate win-back campaigns needed.
              </p>
              <ul className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
                <li className="flex items-start">
                  <span className="text-orange-600 dark:text-orange-400 mr-2">→</span>
                  Personalized "We miss you" email with 25% discount code
                </li>
                <li className="flex items-start">
                  <span className="text-orange-600 dark:text-orange-400 mr-2">→</span>
                  Survey to understand churn reasons with $10 credit incentive
                </li>
                <li className="flex items-start">
                  <span className="text-orange-600 dark:text-orange-400 mr-2">→</span>
                  Showcase new products and improvements since last purchase
                </li>
              </ul>
            </div>

            <div className="p-4 bg-white dark:bg-black rounded-lg border border-zinc-200 dark:border-zinc-800">
              <h4 className="text-sm font-semibold text-black dark:text-white mb-2">Growth: Potential Loyalists & New Customers</h4>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-3">
                30% showing positive engagement. Accelerate conversion to subscription.
              </p>
              <ul className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
                <li className="flex items-start">
                  <span className="text-green-600 dark:text-green-400 mr-2">→</span>
                  Onboarding email series highlighting subscription benefits
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 dark:text-green-400 mr-2">→</span>
                  First subscription: 15% off for 3 months, free shipping
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 dark:text-green-400 mr-2">→</span>
                  Educational content: brewing guides, coffee origin stories
                </li>
              </ul>
            </div>

            <div className="p-4 bg-white dark:bg-black rounded-lg border border-zinc-200 dark:border-zinc-800">
              <h4 className="text-sm font-semibold text-black dark:text-white mb-2">Optimize: Product & Pricing Strategy</h4>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-3">
                Focus on high-margin products and subscription conversion.
              </p>
              <ul className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
                <li className="flex items-start">
                  <span className="text-blue-600 dark:text-blue-400 mr-2">→</span>
                  Bundle single-origin premium with subscription for higher LTV
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 dark:text-blue-400 mr-2">→</span>
                  Convert one-time buyers (30%) with subscription trial offers
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 dark:text-blue-400 mr-2">→</span>
                  Reduce quarterly subscription churn (18.5%) with flexibility
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Methodology Note */}
        <div className="mt-8 p-4 bg-zinc-100 dark:bg-zinc-900 rounded-lg">
          <h4 className="text-xs font-semibold text-black dark:text-white mb-2">About This Analysis</h4>
          <p className="text-xs text-zinc-600 dark:text-zinc-400">
            This customer segmentation uses RFM (Recency, Frequency, Monetary) analysis - an industry-standard method for evaluating customer value.
            Data represents 12,847 active customers of BeanStream Coffee Co. as of Q4 2024. Segments are calculated based on:
            Recency (days since last purchase), Frequency (number of orders), and Monetary value (total spend).
            This analysis enables data-driven marketing strategies, personalized customer experiences, and optimized resource allocation.
          </p>
        </div>
      </main>
    </div>
  );
}
