import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ScrollToTop } from './components/ScrollToTop';
import { Navbar } from './components/Navbar';
import { ContactFooter } from './components/ContactFooter';

import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { GalleryPage } from './pages/GalleryPage';
import { AboutPage } from './pages/AboutPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { ContactPage } from './pages/ContactPage';
import { BookingPage } from './pages/BookingPage';
import { AdminPage } from './pages/AdminPage';

import { 
  getServices, 
  getGallery, 
  getBusinessProfile,
  getSiteVisuals
} from './utils/storage';

export function App() {
  const [services, setServices] = useState(getServices());
  const [gallery, setGallery] = useState(getGallery());
  const [business, setBusiness] = useState(getBusinessProfile());
  const [siteVisuals, setSiteVisuals] = useState(getSiteVisuals());

  const handleRefreshData = () => {
    setServices(getServices());
    setGallery(getGallery());
    setBusiness(getBusinessProfile());
    setSiteVisuals(getSiteVisuals());
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-[#08070A] text-stone-100 font-sans selection:bg-[#E6C687] selection:text-stone-950 flex flex-col justify-between">
        
        <div>
          {/* Multi-Page Navigation Header */}
          <Navbar business={business} siteVisuals={siteVisuals} />

          {/* Page Routes */}
          <Routes>
            <Route 
              path="/" 
              element={<HomePage services={services} gallery={gallery} business={business} siteVisuals={siteVisuals} />} 
            />
            <Route 
              path="/services" 
              element={<ServicesPage services={services} siteVisuals={siteVisuals} />} 
            />
            <Route 
              path="/gallery" 
              element={<GalleryPage gallery={gallery} business={business} />} 
            />
            <Route 
              path="/about" 
              element={<AboutPage business={business} siteVisuals={siteVisuals} />} 
            />
            <Route 
              path="/reviews" 
              element={<ReviewsPage business={business} />} 
            />
            <Route 
              path="/contact" 
              element={<ContactPage business={business} />} 
            />
            <Route 
              path="/book" 
              element={<BookingPage services={services} business={business} />} 
            />
            <Route 
              path="/admin" 
              element={<AdminPage onRefreshData={handleRefreshData} />} 
            />
          </Routes>
        </div>

        {/* Global Footer */}
        <ContactFooter business={business} siteVisuals={siteVisuals} />

      </div>
    </BrowserRouter>
  );
}

export default App;
