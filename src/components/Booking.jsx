import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Users, Clock, Star, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const Booking = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    checkIn: '',
    checkOut: '',
    guests: '2',
    name: '',
    email: '',
    phone: '',
    message: '',
    package: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  

  // const handleSubmit = (e) => {
  //   e.preventDefault();
    
  //   // Save to localStorage
  //   const bookingData = {
  //     ...formData,
  //     bookingDate: new Date().toISOString(),
  //     id: Date.now().toString()
  //   };
    
  //   const existingBookings = JSON.parse(localStorage.getItem('villaBookings') || '[]');
  //   existingBookings.push(bookingData);
  //   localStorage.setItem('villaBookings', JSON.stringify(existingBookings));
    
  //   toast({
  //     title: "Booking Request Successful!",
  //     description: "We will contact you within 24 hours to confirm.",
  //   });

  const handleSubmit = (e) => {
    e.preventDefault();
  
    const message = 
  `*New Booking Request*
  ------------------------
  Package: ${formData.package || "-"}
  Check In: ${formData.checkIn || "-"}
  Check Out: ${formData.checkOut || "-"}
  Guests: ${formData.guests || "-"}
  Name: ${formData.name || "-"}
  Email: ${formData.email || "-"}
  Phone: ${formData.phone || "-"}
  Message: ${formData.message || "-"}`;
  
    const encodedMessage = encodeURIComponent(message);
    const phoneNumber = "6282144007008";
  
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, "_blank");
  
    setFormData({
      checkIn: '',
      checkOut: '',
      guests: '2',
      name: '',
      email: '',
      phone: '',
      message: ''
    });
  };
  

  const packages = [
    {
      name: 'Weekend Getaway',
      duration: '2 Days 1 Night',
      price: 'Rp 2.500.000',
      features: ['Private swimming pool', 'Breakfast for 2 people', 'Free WiFi', 'Free parking'],
      popular: false
    },
    {
      name: 'Family Package',
      duration: '3 Days 2 Nights',
      price: 'Rp 4.200.000',
      features: ['Private swimming pool', 'Breakfast for 4 people', 'Free WiFi', 'Free parking', 'Welcome drink'],
      popular: true
    },
    {
      name: 'Extended Stay',
      duration: '7 Days 6 Nights',
      price: 'Rp 8.500.000',
      features: ['Private swimming pool', 'Daily breakfast', 'Free WiFi', 'Free parking', 'Cleaning service', 'Airport transfer'],
      popular: false
    }
  ];

  

  return (
    <section id="booking" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
            Book <span className="gradient-text">Now</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose the package that suits your needs and enjoy an unforgettable stay at Bali Umara House.
          </p>
        </motion.div>

        {/* Packages */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`relative bg-white rounded-2xl p-8 shadow-lg hover-lift ${
                pkg.popular ? 'ring-2 ring-emerald-500' : ''
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-emerald-500 text-white px-4 py-2 rounded-full text-sm font-medium flex items-center space-x-1">
                    <Star className="w-4 h-4 fill-current" />
                    <span>Most Popular</span>
                  </div>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
                <p className="text-gray-600 mb-4">{pkg.duration}</p>
                <div className="text-3xl font-bold text-emerald-600">{pkg.price}</div>
                <p className="text-sm text-gray-500">per package</p>
              </div>

              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                    <span className="text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                className={`w-full ${
                  pkg.popular 
                    ? 'tropical-gradient text-white' 
                    : 'border border-emerald-500 text-emerald-600 hover:bg-emerald-50'
                }`}
                variant={pkg.popular ? 'default' : 'outline'}
                onClick={() => {
                  setFormData(prev => ({ ...prev, package: pkg.name }));  // 👈 isi dropdown otomatis
                  toast({
                    title: "Package selected!",
                    description: `You chose ${pkg.name}. Please complete the reservation form.`
                  });
                  // 👉 scroll ke reservation form
                  const formSection = document.getElementById("reservation-form");
                  if (formSection) {
                    formSection.scrollIntoView({ behavior: "smooth" });
                  }
                }}
              >
                Choose Package
              </Button>
            </motion.div>
          ))}
        </div>

        {/* Booking Form */}
        <motion.div
          id="reservation-form"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto bg-gray-50 rounded-2xl p-8"
        >
          <div className="text-center mb-8">
            <h3 className="text-3xl font-display font-bold text-gray-900 mb-4">
              Reservation Form
            </h3>
            <p className="text-gray-600">
              Fill out the form below to make a villa reservation.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Calendar className="w-4 h-4 inline mr-2" />
                  Check-in
                </label>
                <input
                  type="date"
                  name="checkIn"
                  value={formData.checkIn}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Calendar className="w-4 h-4 inline mr-2" />
                  Check-out
                </label>
                <input
                  type="date"
                  name="checkOut"
                  value={formData.checkOut}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Users className="w-4 h-4 inline mr-2" />
                  Number of Guests
                </label>
                <select
                  name="guests"
                  value={formData.guests}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                >
                  <option value="1">1 Person</option>
                  <option value="2">2 People</option>
                </select>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  placeholder="example@email.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                placeholder="+62 812 3456 7890"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Package
              </label>
              <select
                name="package"
                value={formData.package}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              >
                <option value="">-- Choose a package --</option>
                {packages.map((pkg, index) => (
                  <option key={index} value={pkg.name}>
                    {pkg.name} - ${pkg.price}/night
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Special Message (Optional)
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                placeholder="Special requests or additional notes..."
              />
            </div>

            <div className="text-center">
              <Button
                type="submit"
                size="lg"
                className="tropical-gradient text-white px-12 py-4 rounded-full hover:scale-105 transition-transform shadow-tropical"
              >
                <Clock className="w-5 h-5 mr-2" />
                Submit Booking Request
              </Button>
              <p className="text-sm text-gray-500 mt-4">
                Our team will contact you within 24 hours for confirmation.
              </p>
               {/* --- Airbnb Booking --- */}
              <div className="mt-8">
                <p className="text-gray-600 mb-4">
                  Or book instantly via <span className="font-semibold">Airbnb</span>:
                </p>
                <a
                  href="https://www.airbnb.com/l/7vEFbBFL" // 👉 ganti dengan link Airbnb-mu
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-3 bg-[#FF5A5F] hover:bg-[#e04e53] text-white font-semibold px-8 py-4 rounded-full shadow-md transition-transform hover:scale-105"
                >
                  {/* Airbnb Logo */}
                  <img src="/images/Airbnb_logo.webp"
                  alt="Airbnb Logo Bélo"
                  className="w-8 h-8" />
                  <span>Book on Airbnb</span>
                </a>
              </div>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

export default Booking;