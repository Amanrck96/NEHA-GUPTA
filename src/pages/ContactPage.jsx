import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, CheckCircle2 } from 'lucide-react';
import { InstagramIcon as Instagram } from '../components/Icons';

export const ContactPage = ({ business }) => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div className="min-h-screen py-16 bg-[#0F0D13]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Page Banner */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5" /> Visit Our Studio
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold text-stone-100">
            Contact & Studio Location
          </h1>
          <p className="text-stone-300 text-sm">
            Visit Neha Gupta's Premier Beauty Studio in New Delhi or get in touch for on-location wedding bookings.
          </p>
        </div>

        {/* Info Grid */}
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Details & Map */}
          <div className="lg:col-span-6 space-y-8">
            
            <div className="p-8 rounded-3xl bg-stone-900/80 border border-amber-500/20 space-y-6 text-sm">
              <h3 className="font-serif text-2xl font-bold text-amber-100 border-b border-stone-800 pb-3">
                Studio Information
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-300 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-stone-200 block">Address</strong>
                    <span className="text-stone-400 text-xs">{business.address}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-300 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-stone-200 block">Phone / WhatsApp</strong>
                    <span className="text-amber-300 font-bold text-xs">{business.phone}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-300 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-stone-200 block">Email</strong>
                    <span className="text-stone-400 text-xs">{business.email}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-300 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-stone-200 block">Operating Hours</strong>
                    <span className="text-stone-400 text-xs">{business.openingHours}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-stone-800 flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/${business.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold text-xs flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" /> Chat on WhatsApp
                </a>

                <a
                  href={business.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-rose-600 text-white font-bold text-xs flex items-center gap-2"
                >
                  <Instagram className="w-4 h-4" /> @{business.instagram}
                </a>
              </div>
            </div>

            {/* Simulated Interactive Studio Map Frame */}
            <div className="rounded-3xl overflow-hidden border border-amber-500/20 bg-stone-900 h-64 relative flex items-center justify-center text-center p-6">
              <div className="space-y-2 relative z-10">
                <MapPin className="w-10 h-10 text-amber-400 mx-auto animate-bounce" />
                <h4 className="font-serif text-lg font-bold text-amber-100">Neha Gupta Premier Beauty Studio</h4>
                <p className="text-xs text-stone-400">Model Town Arcade, New Delhi (Near Metro Station Gate #2)</p>
              </div>
              <div className="absolute inset-0 bg-stone-950/80 backdrop-blur-sm pointer-events-none" />
            </div>

          </div>

          {/* Direct Message Form */}
          <div className="lg:col-span-6 p-8 rounded-3xl bg-stone-900/80 border border-amber-500/20">
            <h3 className="font-serif text-2xl font-bold text-amber-100 mb-6">
              Send Studio Inquiry
            </h3>

            {formSubmitted ? (
              <div className="p-8 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h4 className="font-serif text-xl font-bold text-emerald-200">Message Sent!</h4>
                <p className="text-xs text-stone-300">
                  Thank you {name}. Neha Gupta's studio team will reply to your inquiry shortly via WhatsApp or Email.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block text-stone-300 font-semibold mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-3 rounded-xl bg-stone-950 border border-stone-800 text-amber-100 focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-stone-300 font-semibold mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="Email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full p-3 rounded-xl bg-stone-950 border border-stone-800 text-amber-100 focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-300 font-semibold mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="Phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full p-3 rounded-xl bg-stone-950 border border-stone-800 text-amber-100 focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-stone-300 font-semibold mb-1">Message / Inquiry Details</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us about your event date, required services, or questions..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full p-3 rounded-xl bg-stone-950 border border-stone-800 text-amber-100 focus:outline-none focus:border-amber-400"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl font-bold text-stone-950 bg-gradient-to-r from-amber-300 to-rose-300 hover:from-amber-200 hover:to-rose-200 shadow-md text-sm flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4 text-stone-950" /> Send Studio Message
                </button>
              </form>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};
