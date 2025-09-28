import React from 'react';
import { motion } from 'framer-motion';
import { 
  Zap, 
  TrendingUp, 
  DollarSign, 
  Activity,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';
import MetricCard from '../components/MetricCard';
import EnergyChart from '../components/EnergyChart';
import DeviceStatus from '../components/DeviceStatus';
import RecentAlerts from '../components/RecentAlerts';

const Dashboard: React.FC = () => {
  const metrics = [
    {
      title: 'Current Usage',
      value: '2.4 kW',
      change: '+12%',
      trend: 'up' as const,
      icon: Zap,
      color: 'blue'
    },
    {
      title: 'Monthly Cost',
      value: '$127.50',
      change: '-8%',
      trend: 'down' as const,
      icon: DollarSign,
      color: 'green'
    },
    {
      title: 'Efficiency',
      value: '94.2%',
      change: '+2.1%',
      trend: 'up' as const,
      icon: TrendingUp,
      color: 'purple'
    },
    {
      title: 'Peak Today',
      value: '4.8 kW',
      change: '+5%',
      trend: 'up' as const,
      icon: Activity,
      color: 'orange'
    }
  ];

  const devices = [
    { id: 1, name: 'Main Meter', status: 'online', lastReading: '2 min ago' },
    { id: 2, name: 'Solar Panel', status: 'online', lastReading: '1 min ago' },
    { id: 3, name: 'Battery Storage', status: 'warning', lastReading: '5 min ago' },
    { id: 4, name: 'EV Charger', status: 'offline', lastReading: '2 hours ago' }
  ];

  const alerts = [
    {
      id: 1,
      type: 'warning',
      message: 'Battery storage at 15% capacity',
      time: '5 minutes ago',
      icon: AlertTriangle
    },
    {
      id: 2,
      type: 'success',
      message: 'Solar panel efficiency increased to 98%',
      time: '1 hour ago',
      icon: CheckCircle
    },
    {
      id: 3,
      type: 'error',
      message: 'EV Charger connection lost',
      time: '2 hours ago',
      icon: AlertTriangle
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Monitor your energy consumption and device status</p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <motion.div
            key={metric.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <MetricCard {...metric} />
          </motion.div>
        ))}
      </div>

      {/* Charts and Status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Energy Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2"
        >
          <EnergyChart />
        </motion.div>

        {/* Device Status */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <DeviceStatus devices={devices} />
        </motion.div>
      </div>

      {/* Recent Alerts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <RecentAlerts alerts={alerts} />
      </motion.div>
    </div>
  );
};

export default Dashboard;