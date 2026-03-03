import React, { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router';
import { motion } from 'motion/react';
import { MapPin, Clock, Bus } from 'lucide-react';
import { Button } from '../components/ui/button';
import { useApp } from '../context/AppContext';

export const TrackPage = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { bookings } = useApp();

  const booking = useMemo(() => bookings.find((b) => b.id === id), [bookings, id]);

  if (!booking) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Booking not found</h2>
          <Button onClick={() => navigate('/my-bookings')}>Go back</Button>
        </div>
      </div>
    );
  }

  // simple progress based on time difference (mocked as static value)
  const progress = 0.5; // 50% for demo

  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    `${booking.from} to ${booking.to}`
  )}&output=embed`;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <Button
            onClick={() => navigate('/my-bookings')}
            variant="ghost"
            className="mb-4"
          >
            ← Back to Bookings
          </Button>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Track Your Bus</h1>
          <p className="text-gray-600">
            {booking.from} → {booking.to} · {booking.departureTime}
          </p>
        </motion.div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center gap-2 mb-4 text-gray-600">
            <MapPin className="w-5 h-5" />
            <span className="font-semibold">Current Location</span>
          </div>

          <div className="mb-6">
            <iframe
              title="bus-route-map"
              src={mapSrc}
              className="w-full h-64 rounded-lg border-0"
              loading="lazy"
            />
          </div>
          <div className="relative h-2 bg-gray-200 rounded-full mb-6">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress * 100}%` }}
              className="absolute h-2 bg-blue-600 rounded-full"
            />
          </div>
          <div className="flex justify-between text-sm text-gray-600 mb-8">
            <div className="flex items-center gap-1">
              <Bus className="w-4 h-4" />
              <span>Departed</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>Estimated Arrival</span>
            </div>
          </div>

          <div className="text-center">
            <p className="text-xl font-semibold text-gray-800">
              {Math.round(progress * 100)}% of the journey completed
            </p>
          </div>

          <div className="mt-8 text-center">
            <Button onClick={() => navigate('/my-bookings')} variant="outline">
              Back to Bookings
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};