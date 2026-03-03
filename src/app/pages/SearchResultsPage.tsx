import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Star, Clock, MapPin, Users, Wifi, Zap, ArrowRight, SlidersHorizontal } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Slider } from '../components/ui/slider';
import { Checkbox } from '../components/ui/checkbox';
import { Label } from '../components/ui/label';
import { useApp } from '../context/AppContext';
import { mockBuses } from '../data/mockData';

export const SearchResultsPage = () => {
  const navigate = useNavigate();
  const { searchParams, setSelectedBus } = useApp();
  // determine realistic price bounds from the mock data
  const maxPriceVal = useMemo(() => {
    return mockBuses.reduce((max, b) => Math.max(max, b.price), 0);
  }, []);
  const [priceRange, setPriceRange] = useState<number[]>([0, maxPriceVal]);
  const [selectedBusTypes, setSelectedBusTypes] = useState<string[]>([]);
  const [selectedTimeSlots, setSelectedTimeSlots] = useState<string[]>([]);
  const [minRating, setMinRating] = useState(0);
  const [showFilters, setShowFilters] = useState(false);

  const busTypes = ['AC Luxury', 'AC Sleeper', 'AC Seater', 'Luxury'];
  const timeSlots = [
    { label: 'Morning (6AM - 12PM)', value: 'morning', range: [6, 12] },
    { label: 'Afternoon (12PM - 6PM)', value: 'afternoon', range: [12, 18] },
    { label: 'Evening (6PM - 12AM)', value: 'evening', range: [18, 24] },
  ];

  const filteredBuses = useMemo(() => {
    return mockBuses.filter((bus) => {
      // Route filter - only apply if search params are set
      if (searchParams.from && searchParams.from !== '' && bus.from !== searchParams.from) return false;
      if (searchParams.to && searchParams.to !== '' && bus.to !== searchParams.to) return false;

      // Price filter
      if (bus.price < priceRange[0] || bus.price > priceRange[1]) return false;

      // Bus type filter
      if (selectedBusTypes.length > 0 && !selectedBusTypes.includes(bus.busType)) return false;

      // Time slot filter
      if (selectedTimeSlots.length > 0) {
        const departureHour = parseInt(bus.departureTime.split(':')[0]);
        const isPM = bus.departureTime.includes('PM');
        const hour24 = isPM && departureHour !== 12 ? departureHour + 12 : departureHour;

        const matchesTimeSlot = selectedTimeSlots.some((slot) => {
          const timeSlot = timeSlots.find((ts) => ts.value === slot);
          if (!timeSlot) return false;
          return hour24 >= timeSlot.range[0] && hour24 < timeSlot.range[1];
        });

        if (!matchesTimeSlot) return false;
      }

      // Rating filter
      if (bus.rating < minRating) return false;

      return true;
    });
  }, [searchParams, priceRange, selectedBusTypes, selectedTimeSlots, minRating]);

  const handleBusTypeToggle = (type: string) => {
    setSelectedBusTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const handleTimeSlotToggle = (slot: string) => {
    setSelectedTimeSlots((prev) =>
      prev.includes(slot) ? prev.filter((s) => s !== slot) : [...prev, slot]
    );
  };

  const handleViewSeats = (bus: typeof mockBuses[0]) => {
    setSelectedBus(bus);
    navigate('/seat-selection');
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
          <div className="flex items-center gap-2 text-gray-600 mb-4">
            <MapPin className="w-5 h-5" />
            <span className="font-semibold text-xl text-gray-800">
              {searchParams.from} → {searchParams.to}
            </span>
          </div>
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <span>📅 {searchParams.departureDate || 'Select date'}</span>
            <span>👥 {searchParams.passengers} passenger(s)</span>
            <span className="text-blue-600 font-semibold">{filteredBuses.length} buses found</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Filters - Mobile Toggle */}
          <div className="lg:hidden">
            <Button
              onClick={() => setShowFilters(!showFilters)}
              variant="outline"
              className="w-full"
            >
              <SlidersHorizontal className="w-4 h-4 mr-2" />
              {showFilters ? 'Hide Filters' : 'Show Filters'}
            </Button>
          </div>

          {/* Filters Sidebar */}
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className={`lg:col-span-1 ${showFilters ? 'block' : 'hidden lg:block'}`}
          >
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-20">
              <h3 className="text-lg font-semibold mb-4 text-gray-800 flex items-center gap-2">
                <SlidersHorizontal className="w-5 h-5" />
                Filters
              </h3>

              {/* Price Range */}
              <div className="mb-6">
                <Label className="text-gray-700 mb-3 block">
                  Price Range: ₹{priceRange[0]} - ₹{priceRange[1]}
                </Label>
                <Slider
                  min={0}
                  max={maxPriceVal}
                  step={50}
                  value={priceRange}
                  onValueChange={setPriceRange}
                  className="mb-2"
                />
              </div>

              {/* Bus Type */}
              <div className="mb-6">
                <Label className="text-gray-700 mb-3 block">Bus Type</Label>
                <div className="space-y-2">
                  {busTypes.map((type) => (
                    <div key={type} className="flex items-center gap-2">
                      <Checkbox
                        id={type}
                        checked={selectedBusTypes.includes(type)}
                        onCheckedChange={() => handleBusTypeToggle(type)}
                      />
                      <label htmlFor={type} className="text-sm text-gray-600 cursor-pointer">
                        {type}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Departure Time */}
              <div className="mb-6">
                <Label className="text-gray-700 mb-3 block">Departure Time</Label>
                <div className="space-y-2">
                  {timeSlots.map((slot) => (
                    <div key={slot.value} className="flex items-center gap-2">
                      <Checkbox
                        id={slot.value}
                        checked={selectedTimeSlots.includes(slot.value)}
                        onCheckedChange={() => handleTimeSlotToggle(slot.value)}
                      />
                      <label htmlFor={slot.value} className="text-sm text-gray-600 cursor-pointer">
                        {slot.label}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Rating */}
              <div className="mb-6">
                <Label className="text-gray-700 mb-3 block">Minimum Rating</Label>
                <div className="space-y-2">
                  {[4.5, 4.0, 3.5, 0].map((rating) => (
                    <div key={rating} className="flex items-center gap-2">
                      <Checkbox
                        id={`rating-${rating}`}
                        checked={minRating === rating}
                        onCheckedChange={() => setMinRating(rating)}
                      />
                      <label htmlFor={`rating-${rating}`} className="text-sm text-gray-600 cursor-pointer flex items-center gap-1">
                        {rating > 0 ? (
                          <>
                            <Star className="w-4 h-4 fill-orange-400 text-orange-400" />
                            {rating}+
                          </>
                        ) : (
                          'All'
                        )}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <Button
                onClick={() => {
                  setPriceRange([0, 100]);
                  setSelectedBusTypes([]);
                  setSelectedTimeSlots([]);
                  setMinRating(0);
                }}
                variant="outline"
                className="w-full"
              >
                Clear Filters
              </Button>
            </div>
          </motion.aside>

          {/* Bus List */}
          <div className="lg:col-span-3 space-y-4">
            {filteredBuses.length === 0 ? (
              <div className="bg-white rounded-xl shadow-md p-12 text-center">
                <p className="text-gray-600 text-lg mb-4">No buses found matching your criteria</p>
                <p className="text-gray-500">Try adjusting your filters or search parameters</p>
              </div>
            ) : (
              filteredBuses.map((bus, index) => (
                <motion.div
                  key={bus.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-6"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    {/* Bus Info */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-semibold text-gray-800 mb-1">{bus.operator}</h3>
                          <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full">
                            {bus.busType}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="w-5 h-5 fill-orange-400 text-orange-400" />
                          <span className="font-semibold text-gray-800">{bus.rating}</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <div>
                          <p className="text-sm text-gray-600 mb-1">Departure</p>
                          <p className="text-lg font-semibold text-gray-800">{bus.departureTime}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 mb-1">Duration</p>
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-gray-400" />
                            <p className="font-semibold text-gray-800">{bus.duration}</p>
                          </div>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 mb-1">Arrival</p>
                          <p className="text-lg font-semibold text-gray-800">{bus.arrivalTime}</p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {bus.amenities.slice(0, 4).map((amenity, i) => (
                          <span
                            key={i}
                            className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded flex items-center gap-1"
                          >
                            {amenity === 'WiFi' && <Wifi className="w-3 h-3" />}
                            {amenity === 'Charging Port' && <Zap className="w-3 h-3" />}
                            {amenity}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Pricing & CTA */}
                    <div className="lg:text-right flex lg:flex-col items-center lg:items-end justify-between lg:justify-center gap-4">
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Starting from</p>
                        <p className="text-3xl font-bold text-blue-600">₹{bus.price}</p>
                        <div className="flex items-center gap-1 text-sm text-gray-600 mt-2">
                          <Users className="w-4 h-4" />
                          <span>{bus.availableSeats} seats available</span>
                        </div>
                      </div>
                      <Button
                        onClick={() => handleViewSeats(bus)}
                        className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 group"
                      >
                        View Seats
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
    
  );
};
