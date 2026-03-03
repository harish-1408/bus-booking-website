import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Search, Calendar, Users, ArrowLeftRight } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { useApp } from '../context/AppContext';
import { cities } from '../data/mockData';

export const SearchBox = () => {
  const navigate = useNavigate();
  const { setSearchParams } = useApp();
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [departureDate, setDepartureDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [passengers, setPassengers] = useState(1);

  const handleSwap = () => {
    const temp = from;
    setFrom(to);
    setTo(temp);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!from || !to || !departureDate) {
      alert('Please fill in all required fields');
      return;
    }
    
    setSearchParams({
      from,
      to,
      departureDate,
      returnDate,
      passengers,
    });
    
    navigate('/search-results');
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-6 md:p-8 max-w-5xl mx-auto -mt-24 relative z-10"
    >
      <h2 className="text-2xl font-semibold mb-6 text-gray-800">Find Your Bus</h2>
      <form onSubmit={handleSearch}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
          {/* From */}
          <div className="lg:col-span-1">
            <Label htmlFor="from" className="text-gray-700 mb-2 block">
              From
            </Label>
            <Select value={from} onValueChange={setFrom}>
              <SelectTrigger id="from" className="h-12">
                <SelectValue placeholder="Select city" />
              </SelectTrigger>
              <SelectContent>
                {cities.map((city) => (
                  <SelectItem key={city} value={city}>
                    {city}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Swap Button */}
          <div className="hidden lg:flex items-end justify-center pb-1.5">
            <button
              type="button"
              onClick={handleSwap}
              className="p-2 hover:bg-blue-50 rounded-full transition-colors"
              aria-label="Swap cities"
            >
              <ArrowLeftRight className="w-5 h-5 text-blue-600" />
            </button>
          </div>

          {/* To */}
          <div className="lg:col-span-1">
            <Label htmlFor="to" className="text-gray-700 mb-2 block">
              To
            </Label>
            <Select value={to} onValueChange={setTo}>
              <SelectTrigger id="to" className="h-12">
                <SelectValue placeholder="Select city" />
              </SelectTrigger>
              <SelectContent>
                {cities.map((city) => (
                  <SelectItem key={city} value={city}>
                    {city}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Departure Date */}
          <div>
            <Label htmlFor="departureDate" className="text-gray-700 mb-2 block flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Departure
            </Label>
            <Input
              id="departureDate"
              type="date"
              value={departureDate}
              onChange={(e) => setDepartureDate(e.target.value)}
              min={today}
              className="h-12"
            />
          </div>

          {/* Return Date */}
          <div>
            <Label htmlFor="returnDate" className="text-gray-700 mb-2 block flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Return (Optional)
            </Label>
            <Input
              id="returnDate"
              type="date"
              value={returnDate}
              onChange={(e) => setReturnDate(e.target.value)}
              min={departureDate || today}
              className="h-12"
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-end gap-4">
          {/* Passengers */}
          <div className="flex-1">
            <Label htmlFor="passengers" className="text-gray-700 mb-2 block flex items-center gap-2">
              <Users className="w-4 h-4" />
              Passengers
            </Label>
            <Select value={passengers.toString()} onValueChange={(val) => setPassengers(parseInt(val))}>
              <SelectTrigger id="passengers" className="h-12">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {[1, 2, 3, 4, 5, 6].map((num) => (
                  <SelectItem key={num} value={num.toString()}>
                    {num} {num === 1 ? 'Passenger' : 'Passengers'}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Search Button */}
          <Button type="submit" size="lg" className="h-12 px-8 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800">
            <Search className="w-5 h-5 mr-2" />
            Search Buses
          </Button>
        </div>
      </form>
    </motion.div>
  );
};
