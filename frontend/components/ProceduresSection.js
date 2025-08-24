'use client';
import { motion } from 'framer-motion';
import { Heart, Stethoscope, Eye, Brain, Hand, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const procedures = [
  {
    icon: Stethoscope, // replaced Tooth -> Stethoscope
    title: 'Dental Implants',
    savings: 'Save 70-80%',
    recovery: '3-7 days',
    color: 'text-blue-600'
  },
  {
    icon: Eye,
    title: 'LASIK Surgery',
    savings: 'Save 60-70%',
    recovery: '1-2 days',
    color: 'text-green-600'
  },
  {
    icon: Heart,
    title: 'Cardiac Surgery',
    savings: 'Save 75-85%',
    recovery: '2-4 weeks',
    color: 'text-red-600'
  },
  {
    icon: Hand, // Bone -> Hand as you noted
    title: 'Joint Replacement',
    savings: 'Save 70-80%',
    recovery: '4-6 weeks',
    color: 'text-purple-600'
  }
];

const categories = [
  'Dental Care',
  'Cosmetic Surgery',
  'Cardiac Procedures',
  'Orthopedic Surgery',
  'Fertility Treatment',
  'Cancer Care'
];

export default function ProceduresSection() {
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
            Popular Medical Procedures
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover affordable medical procedures with significant cost savings and world-class care
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {procedures.map((procedure, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl p-6 shadow-soft hover:shadow-medium transition-all duration-300"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
                <procedure.icon className={`w-8 h-8 ${procedure.color}`} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3 text-center">
                {procedure.title}
              </h3>
              <div className="space-y-2 text-center">
                <div className="text-green-600 font-semibold">{procedure.savings}</div>
                <div className="text-gray-600 text-sm">Recovery: {procedure.recovery}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {categories.map((category, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-white rounded-full text-gray-700 font-medium shadow-soft hover:shadow-medium transition-all duration-300 cursor-pointer"
              >
                {category}
              </span>
            ))}
          </div>
          <Link href="/procedures" className="btn-primary inline-flex items-center">
            View All Procedures
            <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
