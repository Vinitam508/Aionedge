import React from 'react';
import { motion } from 'framer-motion';
import { 
  Zap, 
  Sun, 
  Battery, 
  Car,
  Settings,
  MoreVertical,
  Power,
  Wifi,
  WifiOff
} from 'lucide-react';

const Devices: React.FC = () => {
  const devices = [
    {
      id: 1,
      name: 'Main Smart Meter',
      type: 'meter',
      status: 'online',
      consumption: '2.4 kW',
      location: 'Utility Room',
      lastUpdate: '2 minutes ago',
      icon: Zap,
      color: 'blue'
    },
    {
      id: 2,
      name: 'Solar Panel System',
      type: 'solar',
      status: 'online',
      consumption: '-1.8 kW',
      location: 'Rooftop',
      lastUpdate: '1 minute ago',
      icon: Sun,
      color: 'yellow'
    },
    {
      id: 3,
      name: 'Battery Storage',
      type: 'battery',
      status: 'warning',
      consumption: '0.3 kW',
      location: 'Garage',
      lastUpdate: '5 minutes ago',
      icon: Battery,
      color: 'green'
    },
    {
      id: 4,
      name: 'EV Charger',
      type: 'charger',
      status: 'offline',
      consumption: '0 kW',
      location: 'Driveway',
      lastUpdate: '2 hours ago',
      icon: Car,
      color: 'purple'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online':
        return 'text-green-600 bg-green-100';
      case 'warning':
        return 'text-yellow-600 bg-yellow-100';
      case 'offline':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'online':
        return <Wifi className="h-4 w-4" />;
      case 'warning':
        return <Wifi className="h-4 w-4" />;
      case 'offline':
        return <WifiOff className="h-4 w-4" />;
      default:
        return <Wifi className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Devices</h1>
          <p className="text-gray-600 mt-2">Manage and monitor your connected devices</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          Add Device
        </button>
      </div>

      {/* Device Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {devices.map((device, index) => (
          <motion.div
            key={device.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
          >
            {/* Device Header */}
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 rounded-lg bg-${device.color}-100`}>
                <device.icon className={`h-6 w-6 text-${device.color}-600`} />
              </div>
              <div className="flex items-center space-x-2">
                <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(device.status)}`}>
                  {getStatusIcon(device.status)}
                  <span className="capitalize">{device.status}</span>
                </div>
                <button className="p-1 rounded-md text-gray-400 hover:text-gray-600">
                  <MoreVertical className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Device Info */}
            <div className="space-y-3">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{device.name}</h3>
                <p className="text-sm text-gray-500">{device.location}</p>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Current Usage</p>
                  <p className="text-xl font-bold text-gray-900">{device.consumption}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">Last Update</p>
                  <p className="text-sm text-gray-700">{device.lastUpdate}</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-2 pt-4 border-t border-gray-100">
                <button className="flex-1 flex items-center justify-center space-x-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                  <Settings className="h-4 w-4" />
                  <span className="text-sm">Configure</span>
                </button>
                <button className="flex-1 flex items-center justify-center space-x-2 px-3 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors">
                  <Power className="h-4 w-4" />
                  <span className="text-sm">Control</span>
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Device Statistics */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Device Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">3</div>
            <div className="text-sm text-gray-500">Online</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-600">1</div>
            <div className="text-sm text-gray-500">Warning</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-red-600">1</div>
            <div className="text-sm text-gray-500">Offline</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">0.9 kW</div>
            <div className="text-sm text-gray-500">Net Usage</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Devices;