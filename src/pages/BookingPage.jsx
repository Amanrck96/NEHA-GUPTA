import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { BookingModal } from '../components/BookingModal';
import { VoucherModal } from '../components/VoucherModal';

export const BookingPage = ({ services, business }) => {
  const location = useLocation();
  const initialService = location.state?.initialService || null;

  const [completedBooking, setCompletedBooking] = useState(null);
  const [emailResult, setEmailResult] = useState(null);
  const [isVoucherOpen, setIsVoucherOpen] = useState(false);

  const handleBookingComplete = (booking, emailRes) => {
    setCompletedBooking(booking);
    setEmailResult(emailRes);
    setIsVoucherOpen(true);
  };

  return (
    <div className="min-h-screen py-10 bg-[#0F0D13]">
      <div className="max-w-4xl mx-auto px-4">
        {/* Render Booking Wizard in-page */}
        <BookingModal
          isOpen={true}
          onClose={() => {}}
          initialService={initialService}
          services={services}
          onBookingComplete={handleBookingComplete}
        />
      </div>

      {/* Voucher Ticket Modal */}
      {isVoucherOpen && (
        <VoucherModal
          booking={completedBooking}
          emailResult={emailResult}
          onClose={() => setIsVoucherOpen(false)}
          business={business}
        />
      )}
    </div>
  );
};
