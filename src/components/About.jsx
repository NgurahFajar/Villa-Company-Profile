import React from 'react';
import { motion } from 'framer-motion';
import { Wifi, Car, Coffee, Utensils, Waves, TreePine } from 'lucide-react';

const About = () => {
  const features = [
    { icon: Waves, title: 'Private Swimming Pool', description: 'An exclusive swimming pool with a tropical garden view' },
    { icon: Wifi, title: 'Free WiFi', description: 'High-speed internet throughout the villa' },
    { icon: Car, title: 'Free Parking', description: 'A safe and spacious parking area for your vehicle' },
    { icon: Coffee, title: 'Fully Equipped Kitchen', description: 'A modern kitchen with premium cooking utensils' },
    { icon: Utensils, title: 'Dining Area', description: 'A comfortable dining area with a pool view' },
    { icon: TreePine, title: 'Tropical Garden', description: 'A beautiful garden with typical Balinese plants' }
  ];

  return (
    <section id="about" className=" bg-gray-50">
      <div className="container mx-auto px-4 mt-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
            About <span className="gradient-text">Bali Umara House</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Bali Umara House is a luxurious villa that combines modern design with traditional Balinese touches. 
            Located in a strategic location, this villa offers an unforgettable stay with premium facilities and the best service.
          </p>
        </motion.div>

        <div className="grid gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <img 
              src="https://horizons-cdn.hostinger.com/8673b809-49b7-42dd-b267-c548fa75e77c/5dcd4cf0e095da2bb64d171282751ffe.jpg"
              alt="Villa swimming pool with a beautiful tropical garden"
              // Tambahkan kelas lebar maksimum di sini, misalnya max-w-lg
            className="rounded-xl shadow-tropical hover-lift w-full max-w-lg lg:max-w-xl mx-auto max-h-96 object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-display font-bold text-gray-900 text-center">
              A Special Staying Experience
            </h3>
            <p className="text-gray-600 text-lg leading-relaxed">
              Our villa is specially designed to provide maximum comfort for guests. With architecture that combines modern and traditional Balinese styles, every corner of the villa exudes elegance and warmth.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              The private swimming pool facing the tropical garden provides a calming and refreshing atmosphere. Enjoy a relaxing moment while taking in the stunning natural beauty of Bali.
            </p>
            <div className="flex items-center justify-center space-x-4 pt-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-600">1</div>
                <div className="text-L text-gray-600">Master Bedrooms</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-600">1</div>
                <div className="text-L text-gray-600">Bathrooms</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-600">2</div>
                <div className="text-L text-gray-600">Max Guests</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-xl shadow-lg hover-lift"
            >
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-emerald-600" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h4>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
      //   </motion.div> */}
      </div>
    </section>
  );
};

export default About;