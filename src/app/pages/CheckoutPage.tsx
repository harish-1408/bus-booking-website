import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { ArrowLeft, CreditCard, Smartphone, Wallet, Tag, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { useApp } from '../context/AppContext';
import { toast } from 'sonner';

export const CheckoutPage = () => {
  const navigate = useNavigate();
  const { selectedBus, selectedSeats, searchParams, user, addBooking, setUser, setSelectedSeats } = useApp();
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal' | 'upi'>('card');
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
  });
  const [confirmedBooking, setConfirmedBooking] = useState<any | null>(null);

  if (!selectedBus || selectedSeats.length === 0) {
    navigate('/search-results');
    return null;
  }

  const subtotal = selectedSeats.length * selectedBus.price;
  const total = subtotal - discount;

  const handlePromoCode = () => {
    if (promoCode === 'SWIFT10') {
      setDiscount(subtotal * 0.1);
      toast.success('Promo code applied! 10% discount');
    } else if (promoCode === 'FIRST20') {
      setDiscount(subtotal * 0.2);
      toast.success('Promo code applied! 20% discount');
    } else {
      toast.error('Invalid promo code');
      setDiscount(0);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.phone) {
      toast.error('Please fill in all passenger details');
      return;
    }

    // Auto-login if not logged in
    if (!user) {
      setUser({
        id: `user-${Date.now()}`,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
      });
    }

    // Create booking
    const booking = {
      id: `BKG${Date.now()}`,
      userId: user?.id || `user-${Date.now()}`,
      busId: selectedBus.id,
      busOperator: selectedBus.operator,
      from: selectedBus.from,
      to: selectedBus.to,
      departureDate: searchParams.departureDate,
      departureTime: selectedBus.departureTime,
      arrivalTime: selectedBus.arrivalTime,
      seats: selectedSeats,
      totalFare: total,
      status: 'confirmed' as const,
      passengerName: formData.name,
      passengerEmail: formData.email,
      passengerPhone: formData.phone,
      bookingDate: new Date().toISOString(),
    };

    addBooking(booking);
    setSelectedSeats([]);

    // show full-page confirmation
    setConfirmedBooking(booking);
  };

  if (confirmedBooking) {
    return (
      <div className="min-h-screen bg-green-50 flex items-center justify-center py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center bg-white rounded-xl shadow-md p-10">
          <h1 className="text-4xl font-bold text-green-700 mb-4">Booking Confirmed</h1>
          <p className="text-gray-700 mb-6">Your booking <span className="font-mono">{confirmedBooking.id}</span> has been confirmed.</p>

          <div className="space-y-4">
            <p className="text-gray-600">Passenger: {confirmedBooking.passengerName}</p>
            <p className="text-gray-600">Route: {confirmedBooking.from} → {confirmedBooking.to}</p>
            <p className="text-gray-600">Seats: {confirmedBooking.seats.join(', ')}</p>
          </div>

          <div className="mt-8 flex justify-center gap-4">
            <Button
              onClick={async () => {
                // attempt PDF download like in MyBookingsPage
                const booking = confirmedBooking;
                const content = `SwiftRide E-Ticket\n\nBooking ID: ${booking.id}\nPassenger: ${booking.passengerName}\nRoute: ${booking.from} → ${booking.to}\nOperator: ${booking.busOperator}\nJourney Date: ${booking.departureDate} ${booking.departureTime}\nSeats: ${booking.seats.join(', ')}\nTotal Fare: ₹${booking.totalFare}\nStatus: ${booking.status}\n\nThank you for choosing SwiftRide.`;
                try {
                  try {
                    // @ts-ignore - dynamic import may not have types in workspace
                    const { jsPDF } = await import('jspdf') as any;
                    const doc: any = new jsPDF();
                    const lines = content.split('\n');
                    let y = 20;
                    doc.setFontSize(12);
                    lines.forEach((line) => {
                      doc.text(line, 10, y);
                      y += 8;
                    });
                    doc.save(`${booking.id}-eticket.pdf`);
                    toast.success('E-ticket PDF downloaded');
                    return;
                  } catch (e) {
                    // fall back to text
                  }

                  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `${booking.id}-eticket.txt`;
                  document.body.appendChild(a);
                  a.click();
                  a.remove();
                  URL.revokeObjectURL(url);
                  toast.success('E-ticket downloaded (text). Install "jspdf" for PDF support');
                } catch (err) {
                  toast.error('Failed to download e-ticket');
                }
              }}
              className="bg-blue-600 hover:bg-blue-700"
            >
              Download E-Ticket
            </Button>

            <Button onClick={() => navigate(`/track/${confirmedBooking.id}`)} variant="outline">
              Track Bus
            </Button>

            <Button onClick={() => navigate('/my-bookings')} variant="ghost">
              View My Bookings
            </Button>
          </div>
        </div>
      </div>
    );
  }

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
            onClick={() => navigate('/seat-selection')}
            variant="ghost"
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Seat Selection
          </Button>
          <h1 className="text-3xl font-bold text-gray-800">Complete Your Booking</h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Passenger Details */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-xl shadow-md p-6"
            >
              <h2 className="text-xl font-semibold mb-6 text-gray-800">Passenger Details</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+1 (234) 567-8900"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                  />
                </div>
              </form>
            </motion.div>

            {/* Promo Code */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-xl shadow-md p-6"
            >
              <h2 className="text-xl font-semibold mb-4 text-gray-800 flex items-center gap-2">
                <Tag className="w-5 h-5" />
                Promo Code
              </h2>
              <div className="flex gap-2">
                <Input
                  type="text"
                  placeholder="Enter promo code"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                />
                <Button type="button" onClick={handlePromoCode} variant="outline">
                  Apply
                </Button>
              </div>
              <p className="text-sm text-gray-600 mt-2">
                Try: <code className="bg-gray-100 px-2 py-1 rounded">SWIFT10</code> or{' '}
                <code className="bg-gray-100 px-2 py-1 rounded">FIRST20</code>
              </p>
            </motion.div>

            {/* Payment Method */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl shadow-md p-6"
            >
              <h2 className="text-xl font-semibold mb-6 text-gray-800">Payment Method</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`p-4 border-2 rounded-lg flex flex-col items-center gap-2 transition-all ${
                    paymentMethod === 'card'
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-blue-300'
                  }`}
                >
                  <CreditCard className={`w-8 h-8 ${paymentMethod === 'card' ? 'text-blue-600' : 'text-gray-600'}`} />
                  <span className={`font-semibold ${paymentMethod === 'card' ? 'text-blue-600' : 'text-gray-700'}`}>
                    Card
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('paypal')}
                  className={`p-4 border-2 rounded-lg flex flex-col items-center gap-2 transition-all ${
                    paymentMethod === 'paypal'
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-blue-300'
                  }`}
                >
                  <Wallet className={`w-8 h-8 ${paymentMethod === 'paypal' ? 'text-blue-600' : 'text-gray-600'}`} />
                  <span className={`font-semibold ${paymentMethod === 'paypal' ? 'text-blue-600' : 'text-gray-700'}`}>
                    PayPal
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('upi')}
                  className={`p-4 border-2 rounded-lg flex flex-col items-center gap-2 transition-all ${
                    paymentMethod === 'upi'
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-blue-300'
                  }`}
                >
                  <Smartphone className={`w-8 h-8 ${paymentMethod === 'upi' ? 'text-blue-600' : 'text-gray-600'}`} />
                  <span className={`font-semibold ${paymentMethod === 'upi' ? 'text-blue-600' : 'text-gray-700'}`}>
                    UPI
                  </span>
                </button>
              </div>

              {paymentMethod === 'card' && (
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="cardNumber">Card Number</Label>
                    <Input id="cardNumber" type="text" placeholder="1234 5678 9012 3456" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="expiry">Expiry Date</Label>
                      <Input id="expiry" type="text" placeholder="MM/YY" />
                    </div>
                    <div>
                      <Label htmlFor="cvv">CVV</Label>
                      <Input id="cvv" type="text" placeholder="123" />
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === 'upi' && (
                <div>
                  <Label htmlFor="upiId">UPI ID</Label>
                  <Input id="upiId" type="text" placeholder="yourname@upi" />
                </div>
              )}
            </motion.div>
          </div>

          {/* Booking Summary */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-xl shadow-md p-6 sticky top-20"
            >
              <h3 className="text-lg font-semibold mb-6 text-gray-800">Booking Summary</h3>

              <div className="space-y-4 mb-6">
                <div className="pb-4 border-b">
                  <p className="font-semibold text-gray-800 mb-2">{selectedBus.operator}</p>
                  <p className="text-sm text-gray-600">{selectedBus.busType}</p>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Route</span>
                    <span className="font-semibold text-gray-800">
                      {selectedBus.from} → {selectedBus.to}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date</span>
                    <span className="font-semibold text-gray-800">{searchParams.departureDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Time</span>
                    <span className="font-semibold text-gray-800">{selectedBus.departureTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Seats</span>
                    <span className="font-semibold text-blue-600">{selectedSeats.join(', ')}</span>
                  </div>
                </div>
              </div>

              <div className="border-t pt-4 mb-6 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal ({selectedSeats.length} seats)</span>
                  <span className="text-gray-800">₹{subtotal}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount</span>
                    <span>-${discount.toFixed(2)}</span>
                  </div>
                )}
              </div>

              <div className="border-t pt-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-gray-800">Total Amount</span>
                    <span className="text-2xl font-bold text-blue-600">₹{total.toFixed(2)}</span>
                </div>
              </div>

              <Button
                onClick={handleSubmit}
                className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
                size="lg"
              >
                <CheckCircle className="w-5 h-5 mr-2" />
                Confirm Booking
              </Button>

              <div className="mt-4 p-3 bg-green-50 rounded-lg">
                <p className="text-xs text-green-800">
                  🔒 Your payment is secure and encrypted. You'll receive a confirmation email immediately.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};
