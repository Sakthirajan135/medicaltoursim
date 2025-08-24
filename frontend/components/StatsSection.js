'use client';

import { motion } from 'framer-motion';
import { Users, Globe, DollarSign, Heart, Award, Star, Shield } from 'lucide-react';
import { useInView } from 'react-intersection-observer';

const stats = [
  { icon: Users, value: '50,000+', label: 'Happy Patients', color: 'text-blue-600' },
  { icon: Globe, value: '50+', label: 'Countries', color: 'text-green-600' },
  { icon: DollarSign, value: '80%', label: 'Cost Savings', color: 'text-purple-600' },
  { icon: Heart, value: '98%', label: 'Satisfaction Rate', color: 'text-red-600' },
  { icon: Award, value: '100%', label: 'JCI Accredited', color: 'text-yellow-600' },
  { icon: Star, value: '4.9/5', label: 'Patient Rating', color: 'text-orange-600' }
];

export default function StatsSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  return (
    <section className="section bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Our Impact in Numbers
          </h2>
          <p className="text-xl text-primary-100 max-w-3xl mx-auto">
            Join thousands of patients who have already discovered affordable, quality healthcare worldwide
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-white/20 flex items-center justify-center`}>
                <stat.icon className={`w-8 h-8 ${stat.color}`} />
              </div>
              <div className="text-3xl md:text-4xl font-bold mb-2">{stat.value}</div>
              <div className="text-primary-100 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
