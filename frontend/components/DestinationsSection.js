'use client';
import { motion } from 'framer-motion';
import { MapPin, Star, Shield, DollarSign, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const destinations = [
  {
    name: 'Thailand',
    image: 'https://picsum.photos/400/300?random=1',
    savings: 'Save 60-80%',
    procedures: 'Dental, Cosmetic, Cardiac',
    rating: 4.8,
    jci: true
  },
  {
    name: 'Mexico',
    image: 'https://picsum.photos/400/300?random=2',
    savings: 'Save 50-70%',
    procedures: 'Dental, Bariatric, Orthopedic',
    rating: 4.7,
    jci: true
  },
  {
    name: 'Turkey',
    image: 'https://picsum.photos/400/300?random=3',
    savings: 'Save 70-85%',
    procedures: 'Hair Transplant, Dental, Eye',
    rating: 4.9,
    jci: true
  },
  {
    name: 'India',
    image: 'https://picsum.photos/400/300?random=4',
    savings: 'Save 75-90%',
    procedures: 'Cardiac, Orthopedic, Cancer',
    rating: 4.6,
    jci: true
  }
];

export default function DestinationsSection() {
  return (
    <section className="section bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Top Medical Tourism Destinations
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover world-class healthcare facilities in beautiful destinations around the globe
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {destinations.map((destination, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl overflow-hidden shadow-soft hover:shadow-medium transition-all duration-300"
            >
              <div className="relative">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-48 object-cover"
                />
                {destination.jci && (
                  <div className="absolute top-4 right-4">
                    <div className="bg-blue-600 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                      <Shield className="w-3 h-3" />
                      JCI
                    </div>
                  </div>
                )}
                <div className="absolute bottom-4 left-4">
                  <div className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                    <Star className="w-3 h-3 text-yellow-500" />
                    {destination.rating}
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{destination.name}</h3>
                <div className="space-y-2 mb-4">
                  <div className="text-green-600 font-semibold text-sm">{destination.savings}</div>
                  <div className="text-gray-600 text-sm">{destination.procedures}</div>
                </div>
                <Link
                  href={`/destinations/${destination.name.toLowerCase()}`}
                  className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium text-sm"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link href="/destinations" className="btn-primary inline-flex items-center">
            Explore All Destinations
            <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
