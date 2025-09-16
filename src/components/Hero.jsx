import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, MapPin, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Hero = () => {
  const scrollToBooking = () => {
    const element = document.querySelector('#booking');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToAbout = () => {
    const element = document.querySelector('#about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/images/Hero.jpeg"
          alt="Bali Umara House - Villa mewah dengan kolam renang pribadi"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="text-sm font-medium">Best Villa in Bali</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight">
            Bali Umara House
          </h1>
          
          <p className="text-xl md:text-2xl font-semibold max-w-2xl mx-auto">
          Enjoy the luxury of a tropical villa with a private swimming pool in the heart of Bali
          </p>

          <div className="flex items-center justify-center space-x-2 text-lg">
            <MapPin className="w-5 h-5" />
            <span>Bali, Indonesia</span>
          </div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ y: 0 }}
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
             className="flex flex-col items-center pt-8 cursor-pointer space-y-1"
            onClick={scrollToAbout}
          >
            <ChevronDown className="w-8 h-8 text-white opacity-80" />
            <ChevronDown className="w-6 h-6 text-white opacity-70" />
       
          </motion.div>
        

          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6  z-10">
            <Button
              onClick={scrollToBooking}
              size="lg"
              className="tropical-gradient text-white font-semibold px-8 py-4 rounded-full hover:scale-105 transition-transform shadow-tropical"
            >
              Book Now
            </Button>
            <Button
            onClick={scrollToAbout}
            size="lg"
            className="
                bg-white text-emerald-600 font-semibold px-8 py-4 rounded-full
                hover:bg-white hover:text-emerald-600
                active:scale-95
                focus:bg-white focus:text-emerald-600
            "
            >
            Learn More
            </Button>
          </div>
        </motion.div>

        
      </div>

      {/* Floating Elements */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute top-20 right-10 hidden lg:block"
      >
        <div className="glass-effect rounded-full p-4 text-white">
          <div className="text-center">
            <div className="text-2xl font-bold">5.0</div>
            <div className="text-sm">Rating</div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-20 left-10 hidden lg:block"
      >
        <div className="glass-effect rounded-full p-4 text-white">
          <div className="text-center">
            <div className="text-2xl font-bold">100+</div>
            <div className="text-sm">Satisfied Guests</div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;