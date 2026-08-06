import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, MapPin, User, Mail, Phone, Sparkles, CheckCircle2, ArrowRight, ArrowLeft, ShieldCheck, Send, DollarSign } from 'lucide-react';
import confetti from 'canvas-confetti';
import { addBooking } from '../utils/storage';
import { sendBookingEmail, generateWhatsAppLink } from '../utils/emailService';

export const BookingModal = ({ isOpen, onClose, initialService, services, onBookingComplete }) => {
  if (!isOpen) return null;

  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState(initialService || services[0]);
  const [selectedAddons, setSelectedAddons] = useState([]);
  
  // Date & Time
  const todayStr = new Date().toISOString().split('T')[0];
  const [bookingDate, setBookingDate] = useState(todayStr);
  const [timeSlot, setTimeSlot] = useState('10:00 AM - 01:30 PM');
  
  // Location
  const [locationType, setLocationType] = useState('Studio Appointment');
  const [venueAddress, setVenueAddress] = useState('');

  // Client Details
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [eventType, setEventType] = useState('Wedding / Bridal');
  const [notes, setNotes] = useState('');

  // Submission state
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialService) {
      setSelectedService(initialService);
      setSelectedAddons([]);
    }
  }, [initialService]);

  const handleAddonToggle = (addon) => {
    if (selectedAddons.some(a => a.id === addon.id)) {
      setSelectedAddons(selectedAddons.filter(a => a.id !== addon.id));
    } else {
      setSelectedAddons([...selectedAddons, addon]);
    }
  };

  const calculateTotal = () => {
    const base = selectedService ? selectedService.price : 0;
    const addonsTotal = selectedAddons.reduce((sum, a) => sum + a.price, 0);
    return base + addonsTotal;
  };

  const handleSubmitBooking = async (e) => {
    e.preventDefault();
    if (!clientName || !clientEmail || !clientPhone) {
      alert('Please fill in your Name, Email, and Phone number.');
      return;
    }

    setIsSubmitting(true);

    const bookingId = `BK-${Math.floor(1000 + Math.random() * 9000)}`;
    const newBooking = {
      id: bookingId,
      createdAt: new Date().toISOString(),
      clientName,
      clientEmail,
      clientPhone,
      serviceTitle: selectedService.title,
      servicePrice: selectedService.price,
      selectedAddons,
      totalAmount: calculateTotal(),
      bookingDate,
      timeSlot,
      locationType,
      venueAddress: locationType === 'Venue / On-Location' ? venueAddress : 'Neha Gupta Studio (Model Town)',
      eventType,
      notes,
      status: 'Confirmed'
    };

    // Save to LocalStorage
    addBooking(newBooking);

    // Trigger Email Dispatch
    const emailResult = await sendBookingEmail(newBooking);

    // Trigger celebratory confetti
    try {
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (err) {}

    setIsSubmitting(false);
    onBookingComplete(newBooking, emailResult);
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="relative max-w-2xl w-full bg-[#13101A] border border-amber-500/30 rounded-3xl overflow-hidden shadow-2xl my-8">
        
        {/* Modal Header */}
        <div className="p-6 bg-gradient-to-r from-stone-900 via-stone-900 to-amber-950/40 border-b border-stone-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-400 to-rose-400 p-[2px]">
              <img src="/images/artist_neha_portrait.jpg" alt="Neha" className="w-full h-full object-cover rounded-full" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-amber-100 flex items-center gap-1.5">
                A-to-Z Salon Booking Wizard
              </h3>
              <p className="text-xs text-rose-200/70">Step {step} of 4 • Instant Email Voucher</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-stone-900 text-stone-400 hover:text-white border border-stone-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Wizard Progress Bar */}
        <div className="w-full bg-stone-900 h-1.5 flex">
          {[1, 2, 3, 4].map(s => (
            <div
              key={s}
              className={`h-full flex-1 transition-all duration-500 ${
                s <= step ? 'bg-gradient-to-r from-amber-400 to-rose-400' : 'bg-stone-800'
              }`}
            />
          ))}
        </div>

        {/* Wizard Content Body */}
        <div className="p-6 sm:p-8">

          {/* STEP 1: Select Service & Addons */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-amber-300 mb-2">
                  1. Choose Service Package
                </label>
                <select
                  value={selectedService?.id || ''}
                  onChange={(e) => {
                    const s = services.find(item => item.id === e.target.value);
                    setSelectedService(s);
                    setSelectedAddons([]);
                  }}
                  className="w-full p-3.5 rounded-xl bg-stone-900 border border-stone-700 text-amber-100 font-serif text-lg focus:outline-none focus:border-amber-400"
                >
                  {services.map(s => (
                    <option key={s.id} value={s.id}>
                      {s.title} — ₹{s.price.toLocaleString('en-IN')} ({s.duration})
                    </option>
                  ))}
                </select>
              </div>

              {/* Service Description Summary */}
              {selectedService && (
                <div className="p-4 rounded-2xl bg-stone-900/60 border border-stone-800 space-y-2 text-xs text-stone-300">
                  <p className="font-sans leading-relaxed">{selectedService.description}</p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {selectedService.inclusions.map((inc, i) => (
                      <span key={i} className="px-2.5 py-1 rounded-md bg-stone-800 text-amber-200 border border-stone-700">
                        ✓ {inc}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Optional Addons */}
              {selectedService?.addons && selectedService.addons.length > 0 && (
                <div className="space-y-3 pt-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-amber-300">
                    Custom Add-on Enhancements (Optional):
                  </label>
                  <div className="space-y-2">
                    {selectedService.addons.map(addon => {
                      const isSelected = selectedAddons.some(a => a.id === addon.id);
                      return (
                        <div
                          key={addon.id}
                          onClick={() => handleAddonToggle(addon)}
                          className={`p-3.5 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                            isSelected 
                              ? 'bg-amber-950/40 border-amber-400 text-amber-100 shadow-md'
                              : 'bg-stone-900/80 border-stone-800 text-stone-300 hover:border-stone-700'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => {}}
                              className="w-4 h-4 accent-amber-400"
                            />
                            <span className="text-xs sm:text-sm font-semibold">{addon.name}</span>
                          </div>
                          <span className="text-xs font-bold text-amber-300">+₹{addon.price.toLocaleString('en-IN')}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Running Total Footer */}
              <div className="p-4 rounded-2xl bg-amber-950/30 border border-amber-500/30 flex items-center justify-between">
                <div>
                  <span className="text-xs text-rose-200/70 block">Estimated Total</span>
                  <span className="font-serif text-2xl font-bold text-amber-200">
                    ₹{calculateTotal().toLocaleString('en-IN')}
                  </span>
                </div>
                <button
                  onClick={() => setStep(2)}
                  className="px-6 py-3 rounded-xl font-bold text-xs sm:text-sm text-stone-950 bg-gradient-to-r from-amber-300 to-rose-300 hover:from-amber-200 hover:to-rose-200 shadow-md flex items-center gap-2"
                >
                  <span>Select Date & Time</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          )}

          {/* STEP 2: Date & Time Picker */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-amber-300 mb-2 flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-amber-400" /> 2. Select Appointment Date
                </label>
                <input
                  type="date"
                  min={todayStr}
                  value={bookingDate}
                  onChange={(e) => setBookingDate(e.target.value)}
                  className="w-full p-3.5 rounded-xl bg-stone-900 border border-stone-700 text-amber-100 font-sans text-base focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-amber-300 mb-2 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-amber-400" /> Choose Available Time Slot
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    '10:00 AM - 01:30 PM',
                    '02:00 PM - 05:30 PM',
                    '06:00 PM - 08:30 PM'
                  ].map((slot, idx) => (
                    <button
                      key={idx}
                      onClick={() => setTimeSlot(slot)}
                      className={`p-3.5 rounded-xl text-xs font-bold border transition-all text-center ${
                        timeSlot === slot
                          ? 'bg-gradient-to-r from-amber-400 to-rose-400 text-stone-950 border-amber-300 shadow-md'
                          : 'bg-stone-900 border-stone-800 text-stone-300 hover:border-amber-500/40'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              {/* Navigation buttons */}
              <div className="flex items-center justify-between pt-4">
                <button
                  onClick={() => setStep(1)}
                  className="px-5 py-3 rounded-xl font-semibold text-xs text-stone-300 bg-stone-900 hover:bg-stone-800 border border-stone-700 flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>

                <button
                  onClick={() => setStep(3)}
                  className="px-6 py-3 rounded-xl font-bold text-xs sm:text-sm text-stone-950 bg-gradient-to-r from-amber-300 to-rose-300 hover:from-amber-200 hover:to-rose-200 shadow-md flex items-center gap-2"
                >
                  <span>Select Location</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Location Choice */}
          {step === 3 && (
            <div className="space-y-6">
              <label className="block text-xs font-bold uppercase tracking-wider text-amber-300 mb-2 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-amber-400" /> 3. Service Venue Preference
              </label>

              <div className="grid grid-cols-2 gap-4">
                <div
                  onClick={() => setLocationType('Studio Appointment')}
                  className={`p-5 rounded-2xl border cursor-pointer transition-all space-y-2 ${
                    locationType === 'Studio Appointment'
                      ? 'bg-amber-950/40 border-amber-400 text-amber-100 shadow-md'
                      : 'bg-stone-900/80 border-stone-800 text-stone-400 hover:border-stone-700'
                  }`}
                >
                  <h4 className="font-bold text-sm text-amber-200">🏬 Neha's Studio Visit</h4>
                  <p className="text-xs text-stone-300">Model Town Arcade Studio, New Delhi. Includes full lighting setup & refreshments.</p>
                </div>

                <div
                  onClick={() => setLocationType('Venue / On-Location')}
                  className={`p-5 rounded-2xl border cursor-pointer transition-all space-y-2 ${
                    locationType === 'Venue / On-Location'
                      ? 'bg-amber-950/40 border-amber-400 text-amber-100 shadow-md'
                      : 'bg-stone-900/80 border-stone-800 text-stone-400 hover:border-stone-700'
                  }`}
                >
                  <h4 className="font-bold text-sm text-amber-200">🏨 Venue / Home Delivery</h4>
                  <p className="text-xs text-stone-300">Neha & team visit your wedding venue or home for maximum comfort.</p>
                </div>
              </div>

              {locationType === 'Venue / On-Location' && (
                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-1.5">
                    Wedding Venue / Home Address Details:
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Enter complete hotel/resort name, room number, or street address..."
                    value={venueAddress}
                    onChange={(e) => setVenueAddress(e.target.value)}
                    className="w-full p-3 rounded-xl bg-stone-900 border border-stone-700 text-amber-100 text-xs focus:outline-none focus:border-amber-400"
                  />
                </div>
              )}

              {/* Navigation buttons */}
              <div className="flex items-center justify-between pt-4">
                <button
                  onClick={() => setStep(2)}
                  className="px-5 py-3 rounded-xl font-semibold text-xs text-stone-300 bg-stone-900 hover:bg-stone-800 border border-stone-700 flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>

                <button
                  onClick={() => setStep(4)}
                  className="px-6 py-3 rounded-xl font-bold text-xs sm:text-sm text-stone-950 bg-gradient-to-r from-amber-300 to-rose-300 hover:from-amber-200 hover:to-rose-200 shadow-md flex items-center gap-2"
                >
                  <span>Client Information</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Client Contact Details & Confirmation */}
          {step === 4 && (
            <form onSubmit={handleSubmitBooking} className="space-y-5">
              <label className="block text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                <User className="w-4 h-4 text-amber-400" /> 4. Client Contact Details (For Email Voucher)
              </label>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ananya Sharma"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full p-3 rounded-xl bg-stone-900 border border-stone-700 text-amber-100 text-sm focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-1">Email Address (For Receipt) *</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. ananya@example.com"
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    className="w-full p-3 rounded-xl bg-stone-900 border border-stone-700 text-amber-100 text-sm focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-1">WhatsApp / Phone *</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +91 9876543210"
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    className="w-full p-3 rounded-xl bg-stone-900 border border-stone-700 text-amber-100 text-sm focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-1">Event Type</label>
                  <select
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="w-full p-3 rounded-xl bg-stone-900 border border-stone-700 text-amber-100 text-sm focus:outline-none focus:border-amber-400"
                  >
                    <option value="Wedding / Bridal">Wedding / Bridal</option>
                    <option value="Engagement / Sagan">Engagement / Sagan</option>
                    <option value="Sangeet / Cocktail">Sangeet / Cocktail</option>
                    <option value="Party / Guest Glam">Party / Guest Glam</option>
                    <option value="Fashion / Editorial">Fashion / Editorial</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1">Special Preferences / Notes</label>
                <textarea
                  rows={2}
                  placeholder="e.g., Preferred lipstick tone, outfit color, hair extension request..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full p-3 rounded-xl bg-stone-900 border border-stone-700 text-amber-100 text-xs focus:outline-none focus:border-amber-400"
                />
              </div>

              {/* Booking Summary Box */}
              <div className="p-4 rounded-2xl bg-amber-950/40 border border-amber-500/30 text-xs space-y-2">
                <div className="flex justify-between text-stone-300">
                  <span>Selected Service:</span>
                  <span className="font-bold text-amber-200">{selectedService?.title}</span>
                </div>
                <div className="flex justify-between text-stone-300">
                  <span>Date & Slot:</span>
                  <span className="font-bold text-amber-200">{bookingDate} ({timeSlot})</span>
                </div>
                <div className="flex justify-between text-stone-300">
                  <span>Venue:</span>
                  <span className="font-bold text-amber-200">{locationType}</span>
                </div>
                <div className="pt-2 border-t border-amber-500/20 flex justify-between items-center text-sm font-bold">
                  <span className="text-amber-100">Total Booking Amount:</span>
                  <span className="text-lg text-amber-300">₹{calculateTotal().toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Navigation & Submit */}
              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="px-5 py-3 rounded-xl font-semibold text-xs text-stone-300 bg-stone-900 hover:bg-stone-800 border border-stone-700 flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-8 py-3.5 rounded-xl font-extrabold text-sm text-stone-950 bg-gradient-to-r from-amber-300 via-amber-400 to-rose-300 hover:from-amber-200 hover:to-rose-200 shadow-xl shadow-amber-500/25 flex items-center gap-2 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Dispatching Voucher...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-stone-950" />
                      <span>Confirm & Send Email Voucher</span>
                    </>
                  )}
                </button>
              </div>

            </form>
          )}

        </div>

      </div>
    </div>
  );
};
