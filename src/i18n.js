// src/i18n.js
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n.use(initReactI18next).init({
  resources: {
    id: {
      translation: {
        brand: "Bali Umara House",
        nav: {
          home: "Beranda",
          about: "Tentang",
          gallery: "Galeri",
          amenities: "Fasilitas",
          booking: "Booking",
          contact: "Kontak"
        }
      }
    },
    en: {
      translation: {
        brand: "Bali Umara House",
        nav: {
          home: "Home",
          about: "About",
          gallery: "Gallery",
          amenities: "Amenities",
          booking: "Booking",
          contact: "Contact"
        }
      }
    }
  },
  lng: "id", // default bahasa
  fallbackLng: "en",
  interpolation: { escapeValue: false }
});

export default i18n;
