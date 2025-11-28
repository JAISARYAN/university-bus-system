import React from 'react';
import { MapPinIcon, ClockIcon, CurrencyDollarIcon } from '@heroicons/react/24/outline';

const BusRoutes = () => {
  const routes = [
    {
      id: 1,
      name: 'Campus to Downtown',
      stops: ['Main Campus', 'Student Union', 'Downtown Station'],
      duration: '25 min',
      fare: 'Free for Students',
      schedule: 'Every 30 minutes, 7AM - 10PM'
    },
    {
      id: 2,
      name: 'East Campus Loop',
      stops: ['Main Campus', 'Engineering Building', 'Science Park', 'Dormitories'],
      duration: '15 min',
      fare: 'Free',
      schedule: 'Every 15 minutes, 6AM - 11PM'
    },
    {
      id: 3,
      name: 'West Express',
      stops: ['Main Campus', 'Medical Center', 'West Campus', 'Athletics Complex'],
      duration: '20 min',
      fare: 'Free for Students',
      schedule: 'Every 20 minutes, 6:30AM - 9:30PM'
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Bus Routes</h1>
        <p className="mt-2 text-gray-600">Explore available bus routes and schedules</p>
      </div>

      <div className="space-y-6">
        {routes.map((route) => (
          <div key={route.id} className="bg-white shadow overflow-hidden sm:rounded-lg">
            <div className="px-4 py-5 sm:px-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900">{route.name}</h3>
              <div className="mt-1 max-w-2xl text-sm text-gray-500">
                <div className="flex items-center">
                  <MapPinIcon className="h-4 w-4 mr-1" />
                  <span>{route.stops.join(' → ')}</span>
                </div>
              </div>
            </div>
            <div className="border-t border-gray-200">
              <dl>
                <div className="bg-gray-50 px-4 py-3 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                  <dt className="text-sm font-medium text-gray-500 flex items-center">
                    <ClockIcon className="h-4 w-4 mr-1" /> Duration
                  </dt>
                  <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                    {route.duration}
                  </dd>
                </div>
                <div className="bg-white px-4 py-3 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                  <dt className="text-sm font-medium text-gray-500 flex items-center">
                    <CurrencyDollarIcon className="h-4 w-4 mr-1" /> Fare
                  </dt>
                  <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                    {route.fare}
                  </dd>
                </div>
                <div className="bg-gray-50 px-4 py-3 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                  <dt className="text-sm font-medium text-gray-500">Schedule</dt>
                  <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                    {route.schedule}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BusRoutes;
