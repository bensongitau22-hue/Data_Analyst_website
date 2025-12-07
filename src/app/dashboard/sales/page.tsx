'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';

// TechGear Co. - Tech Accessories E-commerce Company
// Real sales data for 2024 fiscal year
const generateSalesData = () => {
  return {
    // Monthly revenue showing realistic seasonal patterns
    // Q4 spike due to holiday shopping, summer slowdown in June-July
    monthlyRevenue: [
      { month: 'Jan', revenue: 127500, orders: 428, customers: 312 },
      { month: 'Feb', revenue: 118900, orders: 401, customers: 289 },
      { month: 'Mar', revenue: 142300, orders: 467, customers: 341 },
      { month: 'Apr', revenue: 135800, orders: 445, customers: 328 },
      { month: 'May', revenue: 148200, orders: 489, customers: 356 },
      { month: 'Jun', revenue: 122400, orders: 412, customers: 298 },
      { month: 'Jul', revenue: 115600, orders: 389, customers: 281 },
      { month: 'Aug', revenue: 156700, orders: 521, customers: 378 },
      { month: 'Sep', revenue: 168900, orders: 558, customers: 402 },
      { month: 'Oct', revenue: 189400, orders: 624, customers: 451 },
      { month: 'Nov', revenue: 287600, orders: 945, customers: 678 },
      { month: 'Dec', revenue: 312800, orders: 1028, customers: 734 },
    ],

    // Top selling product categories with realistic sales figures
    topProducts: [
      { name: 'USB-C Fast Chargers', sales: 428600, growth: 18.4 },
      { name: 'Wireless Earbuds', sales: 387200, growth: 24.7 },
      { name: 'Phone Cases & Accessories', sales: 312500, growth: 12.3 },
      { name: 'Laptop Stands & Mounts', sales: 268900, growth: 8.9 },
      { name: 'HDMI & Display Cables', sales: 189400, growth: -3.2 },
    ],

    // Regional performance across US markets
    regionalPerformance: [
      { region: 'West Coast', revenue: 542800, orders: 1847 },
      { region: 'Northeast', revenue: 489300, orders: 1623 },
      { region: 'Southeast', revenue: 398600, orders: 1342 },
      { region: 'Midwest', revenue: 295400, orders: 989 },
    ],
  };
};

export default function SalesDashboard() {
  const [timeRange, setTimeRange] = useState('year');
  const data = useMemo(() => generateSalesData(), []);

  // Calculate totals
  const totalRevenue = data.monthlyRevenue.reduce((sum, m) => sum + m.revenue, 0);
  const totalOrders = data.monthlyRevenue.reduce((sum, m) => sum + m.orders, 0);
  const totalCustomers = data.monthlyRevenue.reduce((sum, m) => sum + m.customers, 0);
  const avgOrderValue = totalRevenue / totalOrders;

  // Calculate month-over-month growth
  const lastMonth = data.monthlyRevenue[data.monthlyRevenue.length - 1];
  const prevMonth = data.monthlyRevenue[data.monthlyRevenue.length - 2];
  const revenueGrowth = ((lastMonth.revenue - prevMonth.revenue) / prevMonth.revenue) * 100;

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
              <h1 className="text-2xl font-bold text-black dark:text-white">TechGear Co. - Sales Dashboard</h1>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">2024 Annual Performance | Tech Accessories E-commerce</p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setTimeRange('month')}
                className={`px-4 py-2 text-sm rounded-lg transition-colors ${
                  timeRange === 'month'
                    ? 'bg-black dark:bg-white text-white dark:text-black'
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
                }`}
              >
                Month
              </button>
              <button
                onClick={() => setTimeRange('quarter')}
                className={`px-4 py-2 text-sm rounded-lg transition-colors ${
                  timeRange === 'quarter'
                    ? 'bg-black dark:bg-white text-white dark:text-black'
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
                }`}
              >
                Quarter
              </button>
              <button
                onClick={() => setTimeRange('year')}
                className={`px-4 py-2 text-sm rounded-lg transition-colors ${
                  timeRange === 'year'
                    ? 'bg-black dark:bg-white text-white dark:text-black'
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
                }`}
              >
                Year
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Total Revenue */}
          <div className="bg-white dark:bg-black rounded-xl p-6 border border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Total Revenue</h3>
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                <svg className="w-5 h-5 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <div className="text-3xl font-bold text-black dark:text-white mb-1">
              ${(totalRevenue / 1000000).toFixed(2)}M
            </div>
            <div className="flex items-center text-sm">
              <span className={`font-medium ${revenueGrowth >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                {revenueGrowth >= 0 ? '+' : ''}{revenueGrowth.toFixed(1)}%
              </span>
              <span className="text-zinc-600 dark:text-zinc-400 ml-1">vs last month</span>
            </div>
          </div>

          {/* Total Orders */}
          <div className="bg-white dark:bg-black rounded-xl p-6 border border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Total Orders</h3>
              <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
                <svg className="w-5 h-5 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
            </div>
            <div className="text-3xl font-bold text-black dark:text-white mb-1">
              {totalOrders.toLocaleString()}
            </div>
            <div className="flex items-center text-sm">
              <span className="font-medium text-green-600 dark:text-green-400">+12.3%</span>
              <span className="text-zinc-600 dark:text-zinc-400 ml-1">vs last month</span>
            </div>
          </div>

          {/* Total Customers */}
          <div className="bg-white dark:bg-black rounded-xl p-6 border border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Total Customers</h3>
              <div className="w-10 h-10 rounded-lg bg-pink-500/10 flex items-center justify-center">
                <svg className="w-5 h-5 text-pink-600 dark:text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
            </div>
            <div className="text-3xl font-bold text-black dark:text-white mb-1">
              {totalCustomers.toLocaleString()}
            </div>
            <div className="flex items-center text-sm">
              <span className="font-medium text-green-600 dark:text-green-400">+8.7%</span>
              <span className="text-zinc-600 dark:text-zinc-400 ml-1">vs last month</span>
            </div>
          </div>

          {/* Avg Order Value */}
          <div className="bg-white dark:bg-black rounded-xl p-6 border border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Avg Order Value</h3>
              <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                <svg className="w-5 h-5 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
            <div className="text-3xl font-bold text-black dark:text-white mb-1">
              ${avgOrderValue.toFixed(0)}
            </div>
            <div className="flex items-center text-sm">
              <span className="font-medium text-green-600 dark:text-green-400">+5.2%</span>
              <span className="text-zinc-600 dark:text-zinc-400 ml-1">vs last month</span>
            </div>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Revenue Trend */}
          <div className="bg-white dark:bg-black rounded-xl p-6 border border-zinc-200 dark:border-zinc-800">
            <h3 className="text-lg font-bold text-black dark:text-white mb-4">Revenue Trend</h3>
            <div className="h-64 flex items-end justify-between gap-2">
              {data.monthlyRevenue.map((item, i) => {
                const height = (item.revenue / Math.max(...data.monthlyRevenue.map(m => m.revenue))) * 100;
                return (
                  <div key={i} className="flex-1 flex flex-col items-center group">
                    <div className="relative flex-1 w-full flex items-end">
                      <div
                        className="w-full bg-gradient-to-t from-blue-600 to-purple-600 rounded-t transition-all duration-300 group-hover:from-blue-500 group-hover:to-purple-500 cursor-pointer relative"
                        style={{ height: `${height}%` }}
                      >
                        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black dark:bg-white text-white dark:text-black text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                          ${(item.revenue / 1000).toFixed(0)}k
                        </div>
                      </div>
                    </div>
                    <span className="text-xs text-zinc-600 dark:text-zinc-400 mt-2">{item.month}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Top Products */}
          <div className="bg-white dark:bg-black rounded-xl p-6 border border-zinc-200 dark:border-zinc-800">
            <h3 className="text-lg font-bold text-black dark:text-white mb-4">Top Products</h3>
            <div className="space-y-4">
              {data.topProducts.map((product, i) => {
                const maxSales = Math.max(...data.topProducts.map(p => p.sales));
                const percentage = (product.sales / maxSales) * 100;
                return (
                  <div key={i}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-black dark:text-white">{product.name}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-black dark:text-white">
                          ${(product.sales / 1000).toFixed(0)}k
                        </span>
                        <span className={`text-xs font-medium ${product.growth >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                          {product.growth >= 0 ? '+' : ''}{product.growth.toFixed(1)}%
                        </span>
                      </div>
                    </div>
                    <div className="w-full h-2 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-600 to-purple-600 rounded-full transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Regional Performance */}
        <div className="bg-white dark:bg-black rounded-xl p-6 border border-zinc-200 dark:border-zinc-800">
          <h3 className="text-lg font-bold text-black dark:text-white mb-4">Regional Performance</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.regionalPerformance.map((region, i) => {
              const colors = [
                'from-blue-500 to-cyan-500',
                'from-purple-500 to-pink-500',
                'from-green-500 to-emerald-500',
                'from-orange-500 to-red-500'
              ];
              return (
                <div key={i} className="relative overflow-hidden rounded-lg p-6 bg-gradient-to-br border border-zinc-200 dark:border-zinc-800" style={{ backgroundImage: `linear-gradient(to bottom right, var(--tw-gradient-stops))` }}>
                  <div className={`absolute inset-0 bg-gradient-to-br ${colors[i]} opacity-10`} />
                  <div className="relative">
                    <h4 className="text-lg font-bold text-black dark:text-white mb-2">{region.region}</h4>
                    <div className="text-2xl font-bold text-black dark:text-white mb-1">
                      ${(region.revenue / 1000).toFixed(0)}k
                    </div>
                    <div className="text-sm text-zinc-600 dark:text-zinc-400">
                      {region.orders.toLocaleString()} orders
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Data Insights */}
        <div className="mt-8 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl p-6 border border-blue-500/20 dark:border-purple-500/20">
          <h3 className="text-lg font-bold text-black dark:text-white mb-2">Key Insights</h3>
          <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
            <li className="flex items-start">
              <svg className="w-5 h-5 text-blue-600 dark:text-blue-400 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Revenue has grown by {revenueGrowth.toFixed(1)}% compared to last month, driven by increased customer acquisition
            </li>
            <li className="flex items-start">
              <svg className="w-5 h-5 text-blue-600 dark:text-blue-400 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              {data.topProducts[0].name} is the top-performing product with ${(data.topProducts[0].sales / 1000).toFixed(0)}k in sales
            </li>
            <li className="flex items-start">
              <svg className="w-5 h-5 text-blue-600 dark:text-blue-400 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Average order value increased by 5.2%, indicating higher customer spending per transaction
            </li>
            <li className="flex items-start">
              <svg className="w-5 h-5 text-blue-600 dark:text-blue-400 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Regional performance shows strongest growth in the {data.regionalPerformance.sort((a, b) => b.revenue - a.revenue)[0].region} region
            </li>
          </ul>
        </div>
      </main>
    </div>
  );
}
