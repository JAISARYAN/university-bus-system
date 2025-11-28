import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { ClockIcon, CalendarIcon, MapPinIcon } from '@heroicons/react/24/outline';

const Schedule = () => {
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());
  const [selectedRoute, setSelectedRoute] = useState<string>('all');

  const routes = [
    { id: 'all', name: 'All Routes' },
    { id: '1', name: 'Campus to Downtown' },
    { id: '2', name: 'East Campus Loop' },
    { id: '3', name: 'West Express' },
  ];

  const timeSlots = [
    { id: 1, route: 'Campus to Downtown', time: '07:00', available: 12 },
    { id: 2, route: 'East Campus Loop', time: '07:15', available: 8 },
    { id: 3, route: 'West Express', time: '07:30', available: 15 },
    { id: 4, route: 'Campus to Downtown', time: '08:00', available: 10 },
    { id: 5, route: 'East Campus Loop', time: '08:15', available: 5 },
    { id: 6, route: 'West Express', time: '08:30', available: 12 },
  ];

  const filteredSlots = selectedRoute === 'all' 
    ? timeSlots 
    : timeSlots.filter(slot => routes.find(r => r.id === selectedRoute)?.name === slot.route);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Bus Schedule</h1>
        <p className="mt-2 text-gray-600">Check available time slots and book your seat</p>
      </div>

      <div className="bg-white shadow overflow-hidden sm:rounded-lg p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
              Select Date
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <CalendarIcon className="h-5 w-5 text-gray-400" />
              </div>
              <DatePicker
                selected={selectedDate}
                onChange={(date) => setSelectedDate(date)}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                minDate={new Date()}
                dateFormat="MMMM d, yyyy"
                id="date"
              />
            </div>
          </div>
          
          <div>
            <label htmlFor="route" className="block text-sm font-medium text-gray-700 mb-1">
              Select Route
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <MapPinIcon className="h-5 w-5 text-gray-400" />
              </div>
              <select
                id="route"
                value={selectedRoute}
                onChange={(e) => setSelectedRoute(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              >
                {routes.map((route) => (
                  <option key={route.id} value={route.id}>
                    {route.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Available Time Slots for {selectedDate?.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </h3>
          
          {filteredSlots.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredSlots.map((slot) => (
                <div key={slot.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center">
                      <ClockIcon className="h-6 w-6 text-indigo-600" />
                    </div>
                    <div className="ml-4">
                      <h4 className="text-lg font-medium text-gray-900">{slot.time}</h4>
                      <p className="text-sm text-gray-500">{slot.route}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex justify-between items-center">
                    <span className="text-sm text-gray-500">
                      {slot.available} seats available
                    </span>
                    <button
                      type="button"
                      className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500">No available time slots for the selected criteria.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Schedule;
