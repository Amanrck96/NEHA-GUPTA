import emailjs from '@emailjs/browser';
import { getEmailConfig, getBusinessProfile } from './storage';

export const sendBookingEmail = async (bookingData) => {
  const config = getEmailConfig();
  const business = getBusinessProfile();

  const templateParams = {
    booking_id: bookingData.id,
    to_name: bookingData.clientName,
    to_email: bookingData.clientEmail,
    phone: bookingData.clientPhone,
    service_name: bookingData.serviceTitle,
    addons: bookingData.selectedAddons.map(a => a.name).join(', ') || 'None',
    total_amount: `₹${bookingData.totalAmount.toLocaleString('en-IN')}`,
    booking_date: bookingData.bookingDate,
    time_slot: bookingData.timeSlot,
    location_type: bookingData.locationType,
    venue_address: bookingData.venueAddress || 'Neha Gupta Studio (Model Town)',
    artist_name: business.name,
    artist_phone: business.phone,
    artist_instagram: `@${business.instagram}`
  };

  try {
    // Check if real keys are configured
    if (config.serviceId && config.templateId && config.publicKey && config.publicKey !== 'user_public_key_demo') {
      const response = await emailjs.send(
        config.serviceId,
        config.templateId,
        templateParams,
        config.publicKey
      );
      return { success: true, mode: 'emailjs', response };
    } else {
      // Return simulated success with full payload for preview modal
      console.log('⚡ Simulated Email Dispatch to:', bookingData.clientEmail, templateParams);
      return { 
        success: true, 
        mode: 'simulated',
        emailDetails: templateParams
      };
    }
  } catch (error) {
    console.warn('EmailJS dispatch notice (using simulator fallback):', error);
    return {
      success: true,
      mode: 'simulated',
      emailDetails: templateParams,
      error: error.message
    };
  }
};

export const generateWhatsAppLink = (bookingData) => {
  const business = getBusinessProfile();
  const text = `Hi Neha! ✨ I just placed a booking on your website.
📌 *Booking ID:* ${bookingData.id}
👤 *Name:* ${bookingData.clientName}
💄 *Service:* ${bookingData.serviceTitle}
📅 *Date:* ${bookingData.bookingDate} (${bookingData.timeSlot})
💰 *Total:* ₹${bookingData.totalAmount.toLocaleString('en-IN')}
📍 *Location:* ${bookingData.locationType} ${bookingData.venueAddress ? `(${bookingData.venueAddress})` : ''}

Please confirm my appointment. Thank you!`;

  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`;
};
