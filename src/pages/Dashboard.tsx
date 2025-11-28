import React from 'react';
import { Link } from 'react-router-dom';
import { ClockIcon, MapIcon, TicketIcon } from '@heroicons/react/24/outline';

const Dashboard = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Welcome to University Bus System</h1>
        <p className="mt-2 text-gray-600">Manage your bus journeys and schedules in one place</p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {/* Quick Actions */}
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg font-medium text-gray-900">Quick Actions</h3>
            <div className="mt-4 space-y-4">
              <Link
                to="/schedule"
                className="group flex items-center p-3 border border-gray-200 rounded-md hover:bg-indigo-50 transition-colors"
              >
                <ClockIcon className="h-6 w-6 text-indigo-600 mr-3" />
                <span>View Schedule</span>
              </Link>
              <Link
                to="/routes"
                className="group flex items-center p-3 border border-gray-200 rounded-md hover:bg-indigo-50 transition-colors"
              >
                <MapIcon className="h-6 w-6 text-indigo-600 mr-3" />
                <span>Browse Routes</span>
              </Link>
              <Link
                to="/bookings"
                className="group flex items-center p-3 border border-gray-200 rounded-md hover:bg-indigo-50 transition-colors"
              >
                <TicketIcon className="h-6 w-6 text-indigo-600 mr-3" />
                <span>My Bookings</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Upcoming Trips */}
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg font-medium text-gray-900">Upcoming Trips</h3>
            <div className="mt-4 space-y-4">
              <div className="p-3 bg-blue-50 rounded-md">
                <p className="font-medium">Campus to Downtown</p>
                <p className="text-sm text-gray-600">Today, 5:30 PM</p>
              </div>
              <div className="p-3 bg-blue-50 rounded-md">
                <p className="font-medium">Downtown to Campus</p>
                <p className="text-sm text-gray-600">Tomorrow, 8:00 AM</p>
              </div>
            </div>
          </div>
        </div>

        {/* Announcements */}
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg font-medium text-gray-900">Announcements</h3>
            <div className="mt-4 space-y-4">
              <div className="border-l-4 border-yellow-400 pl-4 py-2">
                <p className="text-sm font-medium">Holiday Schedule</p>
                <p className="text-sm text-gray-600">Reduced service on public holidays</p>
              </div>
              <div className="border-l-4 border-green-400 pl-4 py-2">
                <p className="text-sm font-medium">New Route Added</p>
                <p className="text-sm text-gray-600">Check out our new route to the Science Park</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
