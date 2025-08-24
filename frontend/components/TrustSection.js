'use client';
import { motion } from 'framer-motion';
import { Shield, Award, Users, CheckCircle, Star, Globe } from 'lucide-react';

const trustFeatures = [
  {
    icon: Shield,
    title: 'JCI Accredited Facilities',
    description: 'All our partner hospitals meet international healthcare standards',
    color: 'text-blue-600'
  },
  {
    icon: Award,
    title: 'Board-Certified Surgeons',
    description: 'Experienced doctors with international certifications',
    color: 'text-green-600'
  },
  {
    icon: Users,
    title: 'Patient Satisfaction',
    description: '98% satisfaction rate from our patients worldwide',
    color: 'text-purple-600'
  },
  {
    icon: CheckCircle,
    title: 'Safety Protocols',
    description: 'Rigorous safety measures and quality assurance',
    color: 'text-orange-600'
  }
];

export default function TrustSection() {
  return (
    <section className="section bg-gray-50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Why Trust Medical Tourism?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We partner only with the most reputable healthcare providers worldwide, ensuring your safety and satisfaction
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {trustFeatures.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center p-6 bg-white rounded-xl shadow-soft hover:shadow-medium transition-all duration-300"
            >
              <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center`}>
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
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium">
            <Star className="w-4 h-4" />
            <span>Trusted by 50,000+ patients worldwide</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
