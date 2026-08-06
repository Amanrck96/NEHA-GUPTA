import React from 'react';
import { Hero } from '../components/Hero';
import { Services } from '../components/Services';
import { MediaGallery } from '../components/MediaGallery';
import { Testimonials } from '../components/Testimonials';
import { useNavigate } from 'react-router-dom';

export const HomePage = ({ services, gallery, business, siteVisuals }) => {
  const navigate = useNavigate();

  return (
    <div>
      {/* Hero Section */}
      <Hero 
        onOpenBooking={() => navigate('/book')}
        business={business}
        siteVisuals={siteVisuals}
      />

      {/* Services Catalog */}
      <Services 
        services={services}
        onSelectService={(srv) => navigate('/book', { state: { initialService: srv } })}
      />

      {/* Instagram Media & Reels */}
      <MediaGallery 
        gallery={gallery}
        business={business}
      />

      {/* Reviews */}
      <Testimonials 
        business={business}
      />
    </div>
  );
};
