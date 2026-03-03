import React from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { Clock, Shield, CheckCircle, Headphones, Star, MapPin, ArrowRight } from 'lucide-react';
import { AnimatedHero } from '../components/AnimatedHero';
import { SearchBox } from '../components/SearchBox';
import { Button } from '../components/ui/button';
import { popularRoutes, testimonials } from '../data/mockData';
import { useApp } from '../context/AppContext';

export const HomePage = () => {
  const { setSearchParams } = useApp();

  const handleQuickRoute = (from: string, to: string) => {
    setSearchParams({
      from,
      to,
      departureDate: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Tomorrow
      returnDate: '',
      passengers: 1,
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900">
        <AnimatedHero />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-4">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold text-center mb-4"
          >
            Travel in Comfort with{' '}
            <span className="bg-gradient-to-r from-orange-400 to-orange-500 bg-clip-text text-transparent">
              SwiftRide
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-blue-100 text-center mb-8"
          >
            Book your journey with just a few clicks
          </motion.p>
        </div>
      </section>

      {/* Search Box */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SearchBox />
      </section>

      {/* Features */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Why Choose SwiftRide?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Clock,
                title: 'Real-time Availability',
                description: 'Check live seat availability and book instantly',
                color: 'from-blue-500 to-blue-600',
              },
              {
                icon: CheckCircle,
                title: 'Instant Confirmation',
                description: 'Get your booking confirmed immediately via email/SMS',
                color: 'from-green-500 to-green-600',
              },
              {
                icon: Shield,
                title: 'Secure Payments',
                description: 'Safe and encrypted online payment options',
                color: 'from-purple-500 to-purple-600',
              },
              {
                icon: Headphones,
                title: '24/7 Support',
                description: 'Round-the-clock customer assistance',
                color: 'from-orange-500 to-orange-600',
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-lg flex items-center justify-center mb-4`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-800">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Popular Routes */}
      <section id="routes" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-center mb-4 text-gray-800">Popular Routes</h2>
            <p className="text-center text-gray-600 mb-12">Explore our most traveled destinations</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {popularRoutes.map((route, index) => (
                <motion.div
                  key={route.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6 border border-blue-100 hover:border-blue-300 transition-all hover:shadow-lg group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <MapPin className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg text-gray-800">
                          {route.from} → {route.to}
                        </h3>
                        <p className="text-sm text-gray-600">{route.buses} buses available</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Starting from</p>
                      <p className="text-2xl font-bold text-blue-600">₹{route.price}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">Duration</p>
                      <p className="font-semibold text-gray-800">{route.duration}</p>
                    </div>
                  </div>
                  <Link to="/search-results" onClick={() => handleQuickRoute(route.from, route.to)}>
                    <Button className="w-full mt-4 group-hover:bg-blue-700 transition-colors">
                      Book Now
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-center mb-4 text-gray-800">What Our Customers Say</h2>
            <p className="text-center text-gray-600 mb-12">Join thousands of satisfied travelers</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">{testimonial.name}</h4>
                      <p className="text-sm text-gray-500">{testimonial.date}</p>
                    </div>
                  </div>
                  <div className="flex gap-1 mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-orange-400 text-orange-400" />
                    ))}
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{testimonial.comment}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">About SwiftRide</h2>
          <p className="text-gray-600 mb-6">SwiftRide is committed to providing safe, comfortable, and affordable bus travel across the country. Our platform connects trusted operators with travelers and offers real-time availability, secure payments, and 24/7 support.</p>
          <p className="text-gray-600">We value punctuality, comfort, and customer service. Whether you&apos;re commuting or traveling long-distance, SwiftRide makes booking simple and reliable.</p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Book your bus ticket today and travel with comfort and confidence
            </p>
            <Link to="/register">
              <Button
                size="lg"
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-6 text-lg"
              >
                Sign Up Now - It's Free!
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
