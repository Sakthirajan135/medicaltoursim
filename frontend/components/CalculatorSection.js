'use client';
import { motion } from 'framer-motion';
import { Calculator, DollarSign, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function CalculatorSection() {
  return (
    <section className="section bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Calculate Your Medical Tourism Costs
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Get instant cost estimates for medical procedures worldwide. Compare prices, include travel expenses, and see your total savings in real-time.
            </p>
            
            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Calculator className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Instant Estimates</h3>
                  <p className="text-gray-600">Get accurate cost breakdowns for procedures, travel, and accommodation</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <DollarSign className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Total Savings</h3>
                  <p className="text-gray-600">See exactly how much you can save compared to domestic treatment</p>
                </div>
              </div>
            </div>

            <Link href="/calculator" className="btn-primary inline-flex items-center text-lg px-8 py-4">
              Try Our Calculator
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 shadow-large"
          >
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Sample Calculation</h3>
              <p className="text-gray-600">Dental Implants in Thailand</p>
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center py-3 border-b border-gray-200">
                <span className="text-gray-600">Procedure Cost (US)</span>
                <span className="font-semibold text-gray-900">$4,500</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-gray-200">
                <span className="text-gray-600">Procedure Cost (Thailand)</span>
                <span className="font-semibold text-gray-900">$1,200</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-gray-200">
                <span className="text-gray-600">Travel & Accommodation</span>
                <span className="font-semibold text-gray-900">$800</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-gray-200">
                <span className="text-gray-600">Total Cost</span>
                <span className="font-semibold text-gray-900">$2,000</span>
              </div>
              <div className="flex justify-between items-center py-4 bg-green-50 rounded-lg px-4">
                <span className="text-green-800 font-semibold">Total Savings</span>
                <span className="text-green-800 font-bold text-xl">$2,500</span>
              </div>
            </div>
            
            <div className="text-center mt-6">
              <p className="text-sm text-gray-500">* Actual costs may vary. Get your personalized estimate today!</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}