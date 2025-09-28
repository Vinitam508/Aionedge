import React from 'react';
import { motion } from 'framer-motion';
import { 
  Calendar,
  Download,
  Filter,
  TrendingUp,
  TrendingDown
} from 'lucide-react';
import EnergyChart from '../components/EnergyChart';
import CostAnalysis from '../components/CostAnalysis';
import EfficiencyMetrics from '../components/EfficiencyMetrics';

const Analytics: React.FC = () => {
  const [timeRange, setTimeRange] = React.useState('7d');
  
  const timeRanges = [
    { value: '24h', label: '24 Hours' },
    { value: '7d', label: '7 Days' },
    { value: '30d', label: '30 Days' },
    { value: '1y', label: '1 Year' }
  ];

  const insights = [
    {
      title: 'Peak Usage Time',
      value: '7:00 PM - 9:00 PM',
      change: 'Consistent pattern',
      trend: 'neutral'
    },
    {
      title: 'Average Daily Cost',
      value: '$4.25',
      change: '-12% vs last month',
      trend: 'down'
    },
    {
      title: 'Solar Generation',
      value: '28.4 kWh/day',
      change: '+8% vs last month',
      trend: 'up'
    },
    {
      title: 'Grid Independence',
      value: '73%',
      change: '+5% vs last month',
      trend: 'up'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
          <p className="text-gray-600 mt-2">Detailed insights into your energy usage patterns</p>
        </div>
        
        <div className="flex items-center space-x-3">
          {/* Time Range Selector */}
          <div className="flex items-center space-x-2">
            <Calendar className="h-5 w-5 text-gray-400" />
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              {timeRanges.map((range) => (
                <option key={range.value} value={range.value}>
                  {range.label}
                </option>
              ))}
            </select>
          </div>
          
          <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
            <Filter className="h-4 w-4" />
            <span>Filter</span>
          </button>
          
          <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <Download className="h-4 w-4" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Key Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {insights.map((insight, index) => (
          <motion.div
            key={insight.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-500">{insight.title}</h3>
              {insight.trend === 'up' && <TrendingUp className="h-4 w-4 text-green-500" />}
              {insight.trend === 'down' && <TrendingDown className="h-4 w-4 text-red-500" />}
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{insight.value}</div>
            <div className={`text-sm ${
              insight.trend === 'up' ? 'text-green-600' : 
              insight.trend === 'down' ? 'text-red-600' : 'text-gray-500'
            }`}>
              {insight.change}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Energy Usage Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <EnergyChart />
        </motion.div>

        {/* Cost Analysis */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <CostAnalysis />
        </motion.div>
      </div>

      {/* Efficiency Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <EfficiencyMetrics />
      </motion.div>

      {/* Usage Patterns */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
      >
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Usage Patterns</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h3 className="text-sm font-medium text-gray-500 mb-2">Weekday vs Weekend</h3>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Weekdays</span>
                <span className="text-sm font-medium">24.8 kWh/day</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '75%' }}></div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Weekends</span>
                <span className="text-sm font-medium">31.2 kWh/day</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: '95%' }}></div>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-medium text-gray-500 mb-2">Peak Hours</h3>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Morning (6-9 AM)</span>
                <span className="text-sm font-medium">3.2 kW</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Evening (6-9 PM)</span>
                <span className="text-sm font-medium">4.8 kW</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Night (9 PM-6 AM)</span>
                <span className="text-sm font-medium">1.1 kW</span>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-medium text-gray-500 mb-2">Monthly Trend</h3>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">This Month</span>
                <span className="text-sm font-medium text-green-600">-8% ↓</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Last Month</span>
                <span className="text-sm font-medium">892 kWh</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Projected</span>
                <span className="text-sm font-medium">820 kWh</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Analytics;