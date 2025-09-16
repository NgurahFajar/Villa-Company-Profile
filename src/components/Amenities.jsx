import React from 'react';
import { motion } from 'framer-motion';
import { 
  Wifi, 
  Car, 
  Coffee, 
  Utensils, 
  Waves, 
  TreePine, 
  Tv, 
  Refrigerator, 
  Shield, 
  Sparkles,
  LucideShowerHead,
  BikeIcon
} from 'lucide-react';

const Amenities = () => {
  const amenities = [
    {
      icon: Waves,
      title: 'Private Swimming Pool',
      description: 'An exclusive swimming pool with a modern filtration system',
      category: 'Outdoor'
    },
    {
      icon: Wifi,
      title: 'High-Speed WiFi',
      description: 'Free fiber optic internet throughout the villa',
      category: 'Technology'
    },
    {
      icon: Coffee,
      title: 'Fully Equipped Kitchen',
      description: 'A modern kitchen with premium cooking utensils',
      category: 'Facilities'
    },
    {
      icon: Tv,
      title: 'Smart TV',
      description: 'Smart television with streaming access',
      category: 'Technology'
    },
    {
      icon: Car,
      title: 'Free Parking',
      description: 'A safe and spacious parking area',
      category: 'Facilities'
    },
    {
      icon: Refrigerator,
      title: 'Refrigerator & Minibar',
      description: 'A large refrigerator and minibar for cold beverages',
      category: 'Facilities'
    },
    {
      icon: TreePine,
      title: 'Tropical Garden',
      description: 'A beautiful garden with typical Balinese plants',
      category: 'Outdoor'
    },
    {
      icon: Utensils,
      title: 'Dining Area',
      description: 'Comfortable indoor and outdoor dining areas',
      category: 'Facilities'
    },
    {
      icon: Sparkles,
      title: 'Cleaning Service',
      description: 'Daily cleaning service to maintain villa cleanliness',
      category: 'Services'
    },
    {
      icon: LucideShowerHead,
      title: 'Complimentary Toiletries',
      description: 'Essential toiletries and fresh towels are provided daily',
      category: 'Facilities'
    }
  ];

  const categories = ['All', 'Outdoor', 'Facilities', 'Technology', 'Services'];
  const [selectedCategory, setSelectedCategory] = React.useState('All');

  const filteredAmenities = selectedCategory === 'All' 
    ? amenities 
    : amenities.filter(amenity => amenity.category === selectedCategory);

  return (
    <section id="amenities" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
            Premium <span className="gradient-text">Amenities</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Enjoy a variety of luxurious amenities prepared to provide an unforgettable stay
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-emerald-600 text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-emerald-50 hover:text-emerald-600'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Amenities Grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {filteredAmenities.map((amenity, index) => (
            <motion.div
              key={amenity.title}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-xl shadow-lg hover-lift group"
            >
              <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-emerald-600 transition-colors">
                <amenity.icon className="w-7 h-7 text-emerald-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{amenity.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{amenity.description}</p>
              <div className="mt-3">
                <span className="inline-block px-3 py-1 bg-emerald-50 text-emerald-600 text-xs font-medium rounded-full">
                  {amenity.category}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Special Features */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 bg-white rounded-2xl p-8 shadow-tropical"
        >
          <div className="text-center mb-8">
            <h3 className="text-3xl font-display font-bold text-gray-900 mb-4">
              Special Features
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Bali Umara House offers an experience that is more than just a stay
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-emerald-600" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">Exclusive Design</h4>
              <p className="text-gray-600">
                Modern architecture that combines traditional Balinese elements with a contemporary touch
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BikeIcon className="w-8 h-8 text-emerald-600" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">
                Motorbike Rental
              </h4>
              <p className="text-gray-600">
                Enjoy the convenience of exploring Bali. We provide an affordable daily motorbike rental service for an additional charge.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TreePine className="w-8 h-8 text-emerald-600" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">Serene Environment</h4>
              <p className="text-gray-600">
                Surrounded by a beautiful tropical garden with a tranquil and refreshing atmosphere
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Amenities;