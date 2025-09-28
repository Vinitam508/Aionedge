import React from 'react';
import { Wifi, WifiOff, AlertTriangle } from 'lucide-react';

interface Device {
  id: number;
  name: string;
  status: 'online' | 'offline' | 'warning';
  lastReading: string;
}

interface DeviceStatusProps {
  devices: Device[];
}

const DeviceStatus: React.FC<DeviceStatusProps> = ({ devices }) => {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'online':
        return <Wifi className="h-4 w-4 text-green-500" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      case 'offline':
        return <WifiOff className="h-4 w-4 text-red-500" />;
      default:
        return <Wifi className="h-4 w-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online':
        return 'text-green-600 bg-green-50';
      case 'warning':
        return 'text-yellow-600 bg-yellow-50';
      case 'offline':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Device Status</h2>
      
      <div className="space-y-4">
        {devices.map((device) => (
          <div key={device.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              {getStatusIcon(device.status)}
              <div>
                <p className="font-medium text-gray-900">{device.name}</p>
                <p className="text-sm text-gray-500">{device.lastReading}</p>
              </div>
            </div>
            
            <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(device.status)}`}>
              {device.status}
            </span>
          </div>
        ))}
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Total Devices</span>
          <span className="font-medium text-gray-900">{devices.length}</span>
        </div>
      </div>
    </div>
  );
};

export default DeviceStatus;