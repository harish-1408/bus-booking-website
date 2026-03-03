import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { ArrowLeft, Info, Armchair } from 'lucide-react';
import { Button } from '../components/ui/button';
import { useApp } from '../context/AppContext';

export const SeatSelectionPage = () => {
  const navigate = useNavigate();
  const { selectedBus, selectedSeats, setSelectedSeats, searchParams } = useApp();

  if (!selectedBus) {
    navigate('/search-results');
    return null;
  }

  const rows = 10;
  const seatsPerRow = 4;
  const totalSeats = rows * seatsPerRow;

  // Generate seat layout
  const seatLayout = [];
  for (let row = 0; row < rows; row++) {
    const rowSeats = [];
    for (let col = 0; col < seatsPerRow; col++) {
      const seatNumber = `${String.fromCharCode(65 + Math.floor((row * seatsPerRow + col) / 10))}${((row * seatsPerRow + col) % 10) + 1}`;
      rowSeats.push(seatNumber);
    }
    seatLayout.push(rowSeats);
  }

  const handleSeatClick = (seatNumber: string) => {
    if (selectedBus.bookedSeats.includes(seatNumber)) return;

    setSelectedSeats((prev) => {
      if (prev.includes(seatNumber)) {
        return prev.filter((s) => s !== seatNumber);
      } else {
        // allow selecting any number of seats; passenger count is advisory
        return [...prev, seatNumber];
      }
    });
  };

  const getSeatStatus = (seatNumber: string) => {
    if (selectedBus.bookedSeats.includes(seatNumber)) return 'booked';
    if (selectedSeats.includes(seatNumber)) return 'selected';
    return 'available';
  };

  const getSeatColor = (status: string) => {
    switch (status) {
      case 'booked':
        return 'bg-gray-300 cursor-not-allowed';
      case 'selected':
        return 'bg-blue-600 text-white cursor-pointer hover:bg-blue-700';
      default:
        return 'bg-green-100 text-green-800 cursor-pointer hover:bg-green-200';
    }
  };

  const totalFare = selectedSeats.length * selectedBus.price;

  const handleProceed = () => {
    if (selectedSeats.length === 0) {
      alert('Please select at least one seat');
      return;
    }
    navigate('/checkout');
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
          <Button
            onClick={() => navigate('/search-results')}
            variant="ghost"
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Search Results
          </Button>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Select Your Seats</h1>
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <span>{selectedBus.operator}</span>
            <span>•</span>
            <span>{selectedBus.from} → {selectedBus.to}</span>
            <span>•</span>
            <span>{selectedBus.departureTime}</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Seat Layout */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-xl shadow-md p-6"
            >
              {/* Legend */}
              <div className="flex flex-wrap gap-6 mb-8 pb-6 border-b">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-green-100 border border-green-300 rounded flex items-center justify-center">
                    <Armchair className="w-4 h-4 text-green-800" />
                  </div>
                  <span className="text-sm text-gray-600">Available</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-blue-600 border border-blue-700 rounded flex items-center justify-center">
                    <Armchair className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm text-gray-600">Selected</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gray-300 border border-gray-400 rounded flex items-center justify-center">
                    <Armchair className="w-4 h-4 text-gray-600" />
                  </div>
                  <span className="text-sm text-gray-600">Booked</span>
                </div>
              </div>

              {/* Driver Section */}
              <div className="mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-gray-700 to-gray-800 rounded-t-3xl mx-auto flex items-center justify-center">
                  <span className="text-white text-xs">🚗 Driver</span>
                </div>
              </div>

              {/* Seats Grid */}
              <div className="space-y-3">
                {seatLayout.map((row, rowIndex) => (
                  <div key={rowIndex} className="flex justify-center gap-2">
                    {/* Left side seats */}
                    <div className="flex gap-2">
                      {row.slice(0, 2).map((seat) => {
                        const status = getSeatStatus(seat);
                        return (
                          <motion.button
                            key={seat}
                            whileHover={status !== 'booked' ? { scale: 1.1 } : {}}
                            whileTap={status !== 'booked' ? { scale: 0.95 } : {}}
                            onClick={() => handleSeatClick(seat)}
                            disabled={status === 'booked'}
                            className={`w-12 h-12 rounded border-2 flex items-center justify-center text-xs font-semibold transition-all ${getSeatColor(status)} ${
                              status === 'booked' ? 'border-gray-400' : status === 'selected' ? 'border-blue-700' : 'border-green-300'
                            }`}
                          >
                            <Armchair className="w-4 h-4" />
                          </motion.button>
                        );
                      })}
                    </div>

                    {/* Aisle */}
                    <div className="w-8" />

                    {/* Right side seats */}
                    <div className="flex gap-2">
                      {row.slice(2, 4).map((seat) => {
                        const status = getSeatStatus(seat);
                        return (
                          <motion.button
                            key={seat}
                            whileHover={status !== 'booked' ? { scale: 1.1 } : {}}
                            whileTap={status !== 'booked' ? { scale: 0.95 } : {}}
                            onClick={() => handleSeatClick(seat)}
                            disabled={status === 'booked'}
                            className={`w-12 h-12 rounded border-2 flex items-center justify-center text-xs font-semibold transition-all ${getSeatColor(status)} ${
                              status === 'booked' ? 'border-gray-400' : status === 'selected' ? 'border-blue-700' : 'border-green-300'
                            }`}
                          >
                            <Armchair className="w-4 h-4" />
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {/* Info */}
              <div className="mt-6 pt-6 border-t flex items-start gap-2 text-sm text-gray-600">
                <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <p>Click on available seats to select as many as you like; the passenger count you entered is just a guide.</p>
              </div>
            </motion.div>
          </div>

          {/* Booking Summary */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-xl shadow-md p-6 sticky top-20"
            >
              <h3 className="text-lg font-semibold mb-4 text-gray-800">Booking Summary</h3>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Route</span>
                  <span className="font-semibold text-gray-800">
                    {selectedBus.from} → {selectedBus.to}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Date</span>
                  <span className="font-semibold text-gray-800">{searchParams.departureDate}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Departure</span>
                  <span className="font-semibold text-gray-800">{selectedBus.departureTime}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Bus Type</span>
                  <span className="font-semibold text-gray-800">{selectedBus.busType}</span>
                </div>
              </div>

              <div className="border-t pt-4 mb-6">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600">Selected Seats</span>
                  <span className="font-semibold text-blue-600">
                    {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None'}
                  </span>
                </div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600">Price per seat</span>
                  <span className="font-semibold text-gray-800">₹{selectedBus.price}</span>
                </div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600">Number of seats</span>
                  <span className="font-semibold text-gray-800">{selectedSeats.length}</span>
                </div>
              </div>

              <div className="border-t pt-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-gray-800">Total Fare</span>
                  <span className="text-2xl font-bold text-blue-600">₹{totalFare}</span>
                </div>
              </div>

              <Button
                onClick={handleProceed}
                disabled={selectedSeats.length === 0}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
                size="lg"
              >
                Proceed to Checkout
              </Button>

              <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                <p className="text-xs text-blue-800">
                  💡 Tip: Select seats quickly! Seats are temporarily held for 10 minutes.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};
