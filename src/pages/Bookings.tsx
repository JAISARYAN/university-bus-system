import React from 'react';
import { ClockIcon, MapPinIcon, TicketIcon, CheckCircleIcon, XCircleIcon, ClockIcon as ClockOutlineIcon } from '@heroicons/react/24/outline';

const Bookings = () => {
  const upcomingBookings = [
    {
      id: 'B001',
      route: 'Campus to Downtown',
      date: '2023-12-15',
      time: '08:00',
      status: 'confirmed',
      seats: 2,
      bookingDate: '2023-12-10',
      bookingId: 'BK202312101234'
    },
    {
      id: 'B002',
      route: 'East Campus Loop',
      date: '2023-12-16',
      time: '09:30',
      status: 'confirmed',
      seats: 1,
      bookingDate: '2023-12-11',
      bookingId: 'BK202312110945'
    }
  ];

  const pastBookings = [
    {
      id: 'B003',
      route: 'West Express',
      date: '2023-12-01',
      time: '14:00',
      status: 'completed',
      seats: 1,
      bookingDate: '2023-11-28',
      bookingId: 'BK202311281530'
    },
    {
      id: 'B004',
      route: 'Campus to Downtown',
      date: '2023-11-25',
      time: '10:00',
      status: 'cancelled',
      seats: 1,
      bookingDate: '2023-11-20',
      bookingId: 'BK202311201045'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'confirmed':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            <CheckCircleIcon className="h-4 w-4 mr-1" />
            Confirmed
          </span>
        );
      case 'cancelled':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
            <XCircleIcon className="h-4 w-4 mr-1" />
            Cancelled
          </span>
        );
      case 'completed':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            <CheckCircleIcon className="h-4 w-4 mr-1" />
            Completed
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
            <ClockOutlineIcon className="h-4 w-4 mr-1" />
            Pending
          </span>
        );
    }
  };

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">My Bookings</h1>
        <p className="mt-2 text-gray-600">View and manage your bus reservations</p>
      </div>

      <div className="space-y-8">
        {/* Upcoming Bookings */}
        <div>
          <h2 className="text-lg font-medium text-gray-900 mb-4">Upcoming Journeys</h2>
          {upcomingBookings.length > 0 ? (
            <div className="bg-white shadow overflow-hidden sm:rounded-lg divide-y divide-gray-200">
              {upcomingBookings.map((booking) => (
                <div key={booking.id} className="px-4 py-5 sm:px-6 hover:bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center">
                        <TicketIcon className="h-6 w-6 text-indigo-600" />
                      </div>
                      <div className="ml-4">
                        <h3 className="text-lg font-medium text-gray-900">{booking.route}</h3>
                        <div className="flex flex-wrap gap-2 mt-1">
                          <span className="inline-flex items-center text-sm text-gray-500">
                            <CalendarIcon className="h-4 w-4 mr-1" />
                            {formatDate(booking.date)}
                          </span>
                          <span className="inline-flex items-center text-sm text-gray-500">
                            <ClockIcon className="h-4 w-4 mr-1" />
                            {booking.time}
                          </span>
                          <span className="inline-flex items-center text-sm text-gray-500">
                            <UserIcon className="h-4 w-4 mr-1" />
                            {booking.seats} {booking.seats === 1 ? 'seat' : 'seats'}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm text-gray-500">Booking ID: {booking.bookingId}</p>
                        <div className="mt-1">{getStatusBadge(booking.status)}</div>
                      </div>
                      <button
                        type="button"
                        className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-lg shadow">
              <TicketIcon className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No upcoming journeys</h3>
              <p className="mt-1 text-sm text-gray-500">Book your next trip to see it here.</p>
            </div>
          )}
        </div>

        {/* Past Bookings */}
        <div>
          <h2 className="text-lg font-medium text-gray-900 mb-4">Past Journeys</h2>
          {pastBookings.length > 0 ? (
            <div className="bg-white shadow overflow-hidden sm:rounded-lg divide-y divide-gray-200">
              {pastBookings.map((booking) => (
                <div key={booking.id} className="px-4 py-5 sm:px-6 hover:bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center">
                        <TicketIcon className="h-6 w-6 text-gray-400" />
                      </div>
                      <div className="ml-4">
                        <h3 className="text-lg font-medium text-gray-900">{booking.route}</h3>
                        <div className="flex flex-wrap gap-2 mt-1">
                          <span className="inline-flex items-center text-sm text-gray-500">
                            <CalendarIcon className="h-4 w-4 mr-1" />
                            {formatDate(booking.date)}
                          </span>
                          <span className="inline-flex items-center text-sm text-gray-500">
                            <ClockIcon className="h-4 w-4 mr-1" />
                            {booking.time}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">Booking ID: {booking.bookingId}</p>
                      <div className="mt-1">{getStatusBadge(booking.status)}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-lg shadow">
              <ClockOutlineIcon className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No past journeys</h3>
              <p className="mt-1 text-sm text-gray-500">Your completed and cancelled trips will appear here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Bookings;
