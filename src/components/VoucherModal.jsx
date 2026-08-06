import React, { useState } from 'react';
import { X, CheckCircle2, Mail, Printer, MessageCircle, QrCode, Sparkles, Award, ShieldCheck, Download } from 'lucide-react';
import { generateWhatsAppLink } from '../utils/emailService';

export const VoucherModal = ({ booking, emailResult, onClose, business }) => {
  if (!booking) return null;

  const [activeTab, setActiveTab] = useState('ticket'); // 'ticket' or 'email'

  const handlePrint = () => {
    window.print();
  };

  const whatsappUrl = generateWhatsAppLink(booking);

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto print:p-0 print:bg-white">
      <div className="relative max-w-2xl w-full bg-[#120F18] border border-amber-500/40 rounded-3xl overflow-hidden shadow-2xl my-8 print:shadow-none print:border-none print:w-full print:max-w-none">
        
        {/* Header (Hidden on Print) */}
        <div className="p-6 bg-gradient-to-r from-amber-950/60 via-stone-900 to-rose-950/60 border-b border-amber-500/20 flex items-center justify-between print:hidden">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-amber-100 flex items-center gap-2">
                Booking Confirmed! #{booking.id}
              </h3>
              <p className="text-xs text-rose-200/70">Instant Email Voucher Dispatched</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-stone-900 text-stone-400 hover:text-white border border-stone-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* View Switcher (Hidden on Print) */}
        <div className="flex bg-stone-900 border-b border-stone-800 text-xs font-semibold print:hidden">
          <button
            onClick={() => setActiveTab('ticket')}
            className={`flex-1 py-3 text-center border-b-2 transition-colors ${
              activeTab === 'ticket'
                ? 'border-amber-400 text-amber-300 bg-amber-950/20 font-bold'
                : 'border-transparent text-stone-400 hover:text-stone-200'
            }`}
          >
            🎫 Digital Luxury Ticket
          </button>
          <button
            onClick={() => setActiveTab('email')}
            className={`flex-1 py-3 text-center border-b-2 transition-colors flex items-center justify-center gap-1.5 ${
              activeTab === 'email'
                ? 'border-amber-400 text-amber-300 bg-amber-950/20 font-bold'
                : 'border-transparent text-stone-400 hover:text-stone-200'
            }`}
          >
            <Mail className="w-3.5 h-3.5" /> Email Receipt Preview
          </button>
        </div>

        {/* BODY 1: DIGITAL LUXURY TICKET */}
        {activeTab === 'ticket' && (
          <div className="p-6 sm:p-8 space-y-6 print:text-black">
            
            {/* Ticket Top Banner */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-rose-500/10 to-amber-500/10 border border-amber-500/30 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-amber-400 block mb-1">
                  OFFICIAL APPOINTMENT PASS
                </span>
                <h2 className="font-serif text-2xl font-bold text-amber-100">{business.name}</h2>
                <p className="text-xs text-rose-200/80">{business.title}</p>
              </div>

              <div className="text-right">
                <div className="text-xs font-mono font-bold text-amber-300 bg-amber-950/60 px-3 py-1.5 rounded-lg border border-amber-500/40">
                  {booking.id}
                </div>
                <span className="text-[10px] text-emerald-400 font-semibold block mt-1">● PASS CONFIRMED</span>
              </div>
            </div>

            {/* Service & Client Details Grid */}
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-stone-900/80 border border-stone-800 space-y-1">
                <span className="text-stone-400 block font-semibold">Client Name</span>
                <span className="font-bold text-amber-100 text-sm">{booking.clientName}</span>
                <span className="text-stone-400 block text-[11px]">{booking.clientPhone}</span>
                <span className="text-stone-400 block text-[11px]">{booking.clientEmail}</span>
              </div>

              <div className="p-4 rounded-xl bg-stone-900/80 border border-stone-800 space-y-1">
                <span className="text-stone-400 block font-semibold">Appointment Date & Slot</span>
                <span className="font-bold text-amber-300 text-sm">{booking.bookingDate}</span>
                <span className="text-amber-200/80 block text-[11px]">{booking.timeSlot}</span>
                <span className="text-emerald-400 block text-[11px]">📍 {booking.locationType}</span>
              </div>
            </div>

            {/* Breakdown */}
            <div className="p-4 rounded-xl bg-stone-900/50 border border-stone-800 space-y-2 text-xs">
              <div className="flex justify-between font-semibold text-amber-100">
                <span>{booking.serviceTitle}</span>
                <span>₹{booking.servicePrice.toLocaleString('en-IN')}</span>
              </div>
              
              {booking.selectedAddons && booking.selectedAddons.map((addon, idx) => (
                <div key={idx} className="flex justify-between text-stone-400 pl-3">
                  <span>+ {addon.name}</span>
                  <span>₹{addon.price.toLocaleString('en-IN')}</span>
                </div>
              ))}

              <div className="pt-3 border-t border-stone-800 flex justify-between items-center text-sm font-extrabold text-amber-300">
                <span>Total Package Price</span>
                <span className="text-xl font-serif">₹{booking.totalAmount.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Venue & QR Code */}
            <div className="p-4 rounded-xl bg-stone-900/80 border border-stone-800 flex items-center justify-between text-xs">
              <div className="space-y-1 max-w-[70%]">
                <span className="font-semibold text-amber-300 block">Venue / Studio Location:</span>
                <p className="text-stone-300 leading-tight">
                  {booking.venueAddress || business.address}
                </p>
              </div>

              <div className="w-16 h-16 bg-white p-1.5 rounded-lg flex items-center justify-center shadow-md">
                <QrCode className="w-full h-full text-stone-950" />
              </div>
            </div>

          </div>
        )}

        {/* BODY 2: EMAIL RECEIPT PREVIEW */}
        {activeTab === 'email' && (
          <div className="p-6 sm:p-8 space-y-4 font-sans text-xs">
            <div className="p-4 rounded-xl bg-stone-900 border border-stone-800 space-y-2">
              <div className="flex justify-between text-stone-400">
                <span>From:</span>
                <span className="font-semibold text-amber-300">{business.name} ({business.email})</span>
              </div>
              <div className="flex justify-between text-stone-400">
                <span>To:</span>
                <span className="font-semibold text-amber-100">{booking.clientEmail}</span>
              </div>
              <div className="flex justify-between text-stone-400">
                <span>Subject:</span>
                <span className="font-bold text-amber-200">✨ Booking Confirmation Voucher #{booking.id} - Neha Gupta</span>
              </div>
              <div className="flex justify-between text-stone-400">
                <span>Dispatch Status:</span>
                <span className="font-bold text-emerald-400">
                  {emailResult?.mode === 'emailjs' ? '✓ Sent via EmailJS Server' : '✓ Simulated Email Voucher Generated'}
                </span>
              </div>
            </div>

            {/* HTML Email Mockup Body */}
            <div className="p-6 rounded-2xl bg-stone-950 border border-amber-500/20 space-y-4 text-stone-200">
              <div className="border-b border-stone-800 pb-3 flex items-center justify-between">
                <h4 className="font-serif text-lg font-bold text-amber-200">Dear {booking.clientName},</h4>
                <Sparkles className="w-5 h-5 text-amber-400" />
              </div>

              <p className="leading-relaxed">
                Thank you for booking your appointment with <strong className="text-amber-300">Neha Gupta</strong> (Lakme Certified Professional Makeup Artist). We are thrilled to style you for your upcoming <strong className="text-rose-300">{booking.eventType}</strong>!
              </p>

              <div className="p-3 rounded-lg bg-stone-900 space-y-1 text-[11px]">
                <p><strong>Booking Ref:</strong> {booking.id}</p>
                <p><strong>Service:</strong> {booking.serviceTitle}</p>
                <p><strong>Date & Time:</strong> {booking.bookingDate} at {booking.timeSlot}</p>
                <p><strong>Total Amount:</strong> ₹{booking.totalAmount.toLocaleString('en-IN')}</p>
              </div>

              <p className="text-stone-400 text-[11px]">
                For any changes or queries, reach us on Instagram @{business.instagram} or call {business.phone}.
              </p>
            </div>
          </div>
        )}

        {/* Modal Footer & Actions (Hidden on Print) */}
        <div className="p-6 bg-stone-900 border-t border-stone-800 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <button
            onClick={handlePrint}
            className="px-4 py-2.5 rounded-xl text-xs font-semibold text-amber-200 bg-stone-800 hover:bg-stone-700 border border-stone-700 flex items-center gap-2"
          >
            <Printer className="w-4 h-4" /> Save PDF / Print Pass
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl text-xs font-bold text-stone-950 bg-emerald-400 hover:bg-emerald-300 flex items-center gap-2 shadow-md"
          >
            <MessageCircle className="w-4 h-4 fill-stone-950" /> Send to Neha's WhatsApp
          </a>
        </div>

      </div>
    </div>
  );
};
