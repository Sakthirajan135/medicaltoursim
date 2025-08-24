'use client';
import { motion } from 'framer-motion';
import { Star, Quote, Heart } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    procedure: 'Dental Implants',
    destination: 'Thailand',
    rating: 5,
    story: 'I saved over $15,000 on my dental implants in Thailand. The care was exceptional and the facility was world-class. Highly recommend!',
    savings: '$15,000',
    avatar: 'https://picsum.photos/100/100?random=1'
  },
  {
    name: 'Michael Chen',
    procedure: 'LASIK Surgery',
    destination: 'Mexico',
    rating: 5,
    story: 'My LASIK surgery in Mexico was perfect. The doctor was highly qualified and I saved 70% compared to US prices.',
    savings: '$3,500',
    avatar: 'https://picsum.photos/100/100?random=2'
  },
  {
    name: 'Emily Rodriguez',
    procedure: 'Hip Replacement',
    destination: 'India',
    rating: 5,
    story: 'The hip replacement surgery in India exceeded my expectations. Professional care, modern facilities, and incredible savings.',
    savings: '$25,000',
    avatar: 'https://picsum.photos/100/100?random=3'
  }
];

export default function TestimonialsSection() {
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
            What Our Patients Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real stories from patients who have successfully undergone medical tourism procedures
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-50 rounded-xl p-6 relative"
            >
              <Quote className="w-8 h-8 text-primary-400 absolute top-4 right-4" />
              
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="font-semibold text-gray-900">{testimonial.name}</h3>
                  <p className="text-sm text-gray-600">{testimonial.procedure} in {testimonial.destination}</p>
                </div>
              </div>

              <div className="flex items-center gap-1 mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                ))}
              </div>

              <p className="text-gray-700 mb-4 leading-relaxed">"{testimonial.story}"</p>

              <div className="flex items-center justify-between">
                <div className="text-green-600 font-semibold">
                  Saved {testimonial.savings}
                </div>
                <Heart className="w-5 h-5 text-red-400" />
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
          <div className="bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Share Your Story
            </h3>
            <p className="text-gray-600 mb-6">
              Help others by sharing your medical tourism experience
            </p>
            <button className="btn-primary">
              Submit Testimonial
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
