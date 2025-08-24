'use client';
import { motion } from 'framer-motion';
import { Phone, Mail, MessageCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function CTASection() {
  return (
    <section className="section bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Start Your Medical Tourism Journey?
            </h2>
            <p className="text-xl text-primary-100 mb-8 leading-relaxed">
              Get a free consultation and discover how much you can save on your medical procedure. Our experts are here to guide you every step of the way.
            </p>
            
            <div className="space-y-6 mb-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold">Free Consultation</h3>
                  <p className="text-primary-100">Speak with our medical tourism experts</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold">Personalized Planning</h3>
                  <p className="text-primary-100">Customized treatment and travel plans</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold">Ongoing Support</h3>
                  <p className="text-primary-100">24/7 assistance throughout your journey</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className="btn-secondary inline-flex items-center justify-center">
                Get Free Consultation
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
              <Link href="/calculator" className="btn-outline border-white text-white hover:bg-white hover:text-primary-600 inline-flex items-center justify-center">
                Calculate Costs
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-white/10 backdrop-blur-sm rounded-2xl p-8"
          >
            <h3 className="text-2xl font-bold mb-6">Why Choose Us?</h3>
            <div className="space-y-4">
              {[
                '50,000+ successful procedures',
                'JCI accredited facilities only',
                'Average 70% cost savings',
                '24/7 patient support',
                'Travel and accommodation assistance',
                'Post-treatment follow-up care'
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span className="text-primary-100">{item}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-8 p-4 bg-white/20 rounded-lg">
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">98%</div>
                <div className="text-primary-100">Patient Satisfaction Rate</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
