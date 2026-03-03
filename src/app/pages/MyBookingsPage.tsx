import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router';
import { Calendar, MapPin, Clock, Users, Download, X, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { useApp } from '../context/AppContext';
import { toast } from 'sonner';
import { generateETicketPDF } from '../utils/eticketGenerator';

export const MyBookingsPage = () => {
  const { user, bookings, cancelBooking } = useApp();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<'all' | 'confirmed' | 'cancelled'>('all');

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Please Login</h2>
          <p className="text-gray-600">You need to be logged in to view your bookings</p>
        </div>
      </div>
    );
  }

  const filteredBookings = bookings.filter((booking) => {
    if (filter === 'all') return true;
    return booking.status === filter;
  });

  const handleCancelBooking = (bookingId: string) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      cancelBooking(bookingId);
      toast.success('Booking cancelled successfully');
    }
  };

  const handleDownloadTicket = async (bookingId: string) => {
    const booking = bookings.find((b) => b.id === bookingId);
    if (!booking) {
      toast.error('Booking not found');
      return;
    }

    try {
      const success = await generateETicketPDF(booking);
      if (success) {
        toast.success('E-ticket PDF downloaded successfully!');
      } else {
        toast.error('Failed to generate PDF. Please try again.');
      }
    } catch (error) {
      console.error('Error downloading ticket:', error);
      toast.error('Failed to download e-ticket');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-800 mb-2">My Bookings</h1>
          <p className="text-gray-600">Manage and track your bus bookings</p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-md p-2 mb-6 flex gap-2"
        >
          {[
            { label: 'All Bookings', value: 'all' },
            { label: 'Confirmed', value: 'confirmed' },
            { label: 'Cancelled', value: 'cancelled' },
          ].map((tab) => (
            <button
              key={tab.value}
              onClick={() => setFilter(tab.value as any)}
              className={`flex-1 px-4 py-2 rounded-lg font-semibold transition-all ${
                filter === tab.value
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </motion.div>

        {/* Bookings List */}
        {filteredBookings.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl shadow-md p-12 text-center"
          >
            <AlertCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">No Bookings Found</h3>
            <p className="text-gray-600">
              {filter === 'all'
                ? "You haven't made any bookings yet"
                : `No ${filter} bookings found`}
            </p>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {filteredBookings.map((booking, index) => (
              <motion.div
                key={booking.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden"
              >
                <div className="p-6">
                  {/* Status Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      {booking.status === 'confirmed' ? (
                        <div className="flex items-center gap-2 px-3 py-1 bg-green-100 text-green-800 rounded-full">
                          <CheckCircle className="w-4 h-4" />
                          <span className="text-sm font-semibold">Confirmed</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 px-3 py-1 bg-red-100 text-red-800 rounded-full">
                          <X className="w-4 h-4" />
                          <span className="text-sm font-semibold">Cancelled</span>
                        </div>
                      )}
                    </div>
                    <span className="text-sm text-gray-600">Booking ID: {booking.id}</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                    {/* Route */}
                    <div>
                      <div className="flex items-center gap-2 text-gray-600 mb-2">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">Route</span>
                      </div>
                      <p className="font-semibold text-gray-800">
                        {booking.from} → {booking.to}
                      </p>
                      <p className="text-sm text-gray-600">{booking.busOperator}</p>
                    </div>

                    {/* Date & Time */}
                    <div>
                      <div className="flex items-center gap-2 text-gray-600 mb-2">
                        <Calendar className="w-4 h-4" />
                        <span className="text-sm">Journey Date</span>
                      </div>
                      <p className="font-semibold text-gray-800">{booking.departureDate}</p>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Clock className="w-3 h-3" />
                        <span>{booking.departureTime}</span>
                      </div>
                    </div>

                    {/* Seats */}
                    <div>
                      <div className="flex items-center gap-2 text-gray-600 mb-2">
                        <Users className="w-4 h-4" />
                        <span className="text-sm">Seats</span>
                      </div>
                      <p className="font-semibold text-blue-600">{booking.seats.join(', ')}</p>
                      <p className="text-sm text-gray-600">{booking.seats.length} seat(s)</p>
                    </div>

                    {/* Fare */}
                    <div>
                      <div className="text-sm text-gray-600 mb-2">Total Fare</div>
                      <p className="text-2xl font-bold text-green-600">₹{booking.totalFare}</p>
                    </div>
                  </div>

                  {/* Passenger Details */}
                  <div className="bg-gray-50 rounded-lg p-4 mb-4">
                    <h4 className="font-semibold text-gray-800 mb-2">Passenger Details</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">Name: </span>
                        <span className="text-gray-800">{booking.passengerName}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Email: </span>
                        <span className="text-gray-800">{booking.passengerEmail}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Phone: </span>
                        <span className="text-gray-800">{booking.passengerPhone}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap gap-3">
                    {booking.status === 'confirmed' && (
                      <>
                        <Button
                          onClick={() => handleDownloadTicket(booking.id)}
                          className="bg-blue-600 hover:bg-blue-700"
                        >
                          <Download className="w-4 h-4 mr-2" />
                          Download E-Ticket
                        </Button>
                        <Button
                          onClick={() => handleCancelBooking(booking.id)}
                          variant="destructive"
                        >
                          <X className="w-4 h-4 mr-2" />
                          Cancel Booking
                        </Button>
                        <Button
                          onClick={() => navigate(`/track/${booking.id}`)}
                          variant="outline"
                        >
                          📍 Track Bus
                        </Button>
                      </>
                    )}
                  </div>
                </div>

                {/* Booking Date Footer */}
                <div className="bg-gray-50 px-6 py-3 border-t text-sm text-gray-600">
                  Booked on {new Date(booking.bookingDate).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
