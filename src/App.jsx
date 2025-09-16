import React from 'react';
import { Helmet } from 'react-helmet';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Gallery from '@/components/Gallery';
import Amenities from '@/components/Amenities';
import Booking from '@/components/Booking';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Bali Umara House - Villa Mewah di Bali dengan Kolam Renang Pribadi</title>
        <meta name="description" content="Nikmati pengalaman menginap tak terlupakan di Bali Umara House. Villa mewah dengan kolam renang pribadi, desain modern tropis, dan fasilitas lengkap di jantung Bali." />
        <meta name="keywords" content="villa bali, sewa villa bali, villa dengan kolam renang, akomodasi bali, liburan bali" />
        <meta property="og:title" content="Bali Umara House - Villa Mewah di Bali" />
        <meta property="og:description" content="Villa mewah dengan kolam renang pribadi dan fasilitas lengkap di Bali" />
        <meta property="og:type" content="website" />
      </Helmet>
      
      <Header />
      <main>
        <Hero />
        <About />
        <Gallery />
        <Amenities />
        <Booking />
        <Contact />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}

export default App;