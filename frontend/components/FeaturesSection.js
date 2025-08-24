'use client';
import { motion } from 'framer-motion';
import { Calculator, Globe, Shield, Users, FileText, Phone, CreditCard, Clock, MapPin, Heart, Star, CheckCircle } from 'lucide-react';

const features = [
  {
    icon: Calculator,
    title: 'Cost Calculator',
    description: 'Get instant estimates for medical procedures worldwide',
    color: 'text-blue-600'
  },
  {
    icon: Globe,
    title: 'Global Network',
    description: 'Access to 50+ countries with accredited facilities',
    color: 'text-green-600'
  },
  {
    icon: Shield,
    title: 'Safety First',
    description: 'JCI accredited hospitals and board-certified doctors',
    color: 'text-purple-600'
  },
  {
    icon: Users,
    title: 'Patient Community',
    description: 'Connect with others who have similar experiences',
    color: 'text-orange-600'
  }
];

export default function FeaturesSection() {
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
            Everything You Need for Medical Tourism
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our comprehensive platform provides all the tools and information you need to make informed decisions about your healthcare abroad
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center p-6 bg-gray-50 rounded-xl hover:shadow-medium transition-all duration-300"
            >
              <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-white flex items-center justify-center shadow-soft`}>
                <feature.icon className={`w-8 h-8 ${feature.color}`} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-8 md:p-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                Why Choose Our Platform?
              </h3>
              <div className="space-y-4">
                {[
                  'Comprehensive cost comparisons',
                  'Verified patient testimonials',
                  '24/7 support throughout your journey',
                  'Secure payment processing',
                  'Travel and accommodation assistance'
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
                <Star className="w-4 h-4" />
                <span>Trusted by 50,000+ patients</span>
              </div>
              <p className="text-gray-600 mb-6">
                Join thousands of satisfied patients who have already discovered affordable, quality healthcare worldwide
              </p>
              <button className="btn-primary">
                Get Started Today
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
