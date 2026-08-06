import React, { useState } from 'react';
import { Lock, X, LayoutDashboard, Scissors, Image as ImageIcon, Settings, Download, Trash2, Plus, Key, Mail, Camera, Film, Heart } from 'lucide-react';
import { 
  getAdminPin, 
  getBookings, 
  saveBookings, 
  getServices, 
  saveServices, 
  getGallery, 
  saveGallery, 
  getBusinessProfile, 
  saveBusinessProfile, 
  getSiteVisuals,
  saveSiteVisuals,
  getEmailConfig, 
  saveEmailConfig 
} from '../utils/storage';

export const AdminDashboard = ({ isOpen, onClose, onRefreshData }) => {
  if (!isOpen) return null;

  const [pinInput, setPinInput] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminPin] = useState(getAdminPin());
  const [pinError, setPinError] = useState('');

  // Active Admin Subtab
  const [activeTab, setActiveTab] = useState('bookings'); // 'bookings', 'visuals', 'services', 'gallery', 'business', 'email'

  // Data States
  const [bookings, setBookingsState] = useState(getBookings());
  const [services, setServicesState] = useState(getServices());
  const [gallery, setGalleryState] = useState(getGallery());
  const [business, setBusinessState] = useState(getBusinessProfile());
  const [siteVisuals, setSiteVisualsState] = useState(getSiteVisuals());
  const [emailConfig, setEmailConfigState] = useState(getEmailConfig());

  // Search & Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Form States for Adding New Items
  const [showAddService, setShowAddService] = useState(false);
  const [newService, setNewService] = useState({
    title: '',
    category: 'makeup',
    price: 5000,
    duration: '1.5 Hours',
    description: '',
    inclusionsStr: ''
  });

  const [showAddGallery, setShowAddGallery] = useState(false);
  const [newGallery, setNewGallery] = useState({
    type: 'video',
    category: 'makeup',
    title: '',
    imageUrl: '/images/bridal_makeup_hero.jpg',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-beautiful-woman-getting-her-makeup-done-41589-large.mp4',
    caption: '',
    likes: 480
  });

  const handleLogin = (e) => {
    e.preventDefault();
    if (pinInput === adminPin || pinInput === 'Neha@123') {
      setIsAuthenticated(true);
      setPinError('');
    } else {
      setPinError('Incorrect Password. Please try again.');
    }
  };

  // BOOKING ACTIONS
  const handleUpdateStatus = (id, newStatus) => {
    const updated = bookings.map(b => b.id === id ? { ...b, status: newStatus } : b);
    setBookingsState(updated);
    saveBookings(updated);
    onRefreshData();
  };

  const handleDeleteBooking = (id) => {
    if (window.confirm('Delete this booking record?')) {
      const updated = bookings.filter(b => b.id !== id);
      setBookingsState(updated);
      saveBookings(updated);
      onRefreshData();
    }
  };

  const handleExportCSV = () => {
    const headers = ["Booking ID,Client Name,Email,Phone,Service,Amount,Date,Slot,Status,Venue"];
    const rows = bookings.map(b => 
      `"${b.id}","${b.clientName}","${b.clientEmail}","${b.clientPhone}","${b.serviceTitle}","${b.totalAmount}","${b.bookingDate}","${b.timeSlot}","${b.status}","${b.locationType}"`
    );
    const csvContent = "data:text/csv;charset=utf-8," + [headers, ...rows].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Neha_Gupta_Bookings_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // SITE VISUALS ACTIONS (Change ANY Image on website)
  const handleSaveSiteVisuals = (e) => {
    e.preventDefault();
    saveSiteVisuals(siteVisuals);
    onRefreshData();
    alert('Website Images Updated Successfully across all pages!');
  };

  // SERVICE ACTIONS
  const handleAddServiceSubmit = (e) => {
    e.preventDefault();
    const serviceObj = {
      id: `srv-${Date.now()}`,
      category: newService.category,
      title: newService.title,
      price: Number(newService.price),
      duration: newService.duration,
      popular: false,
      description: newService.description,
      inclusions: newService.inclusionsStr.split(',').map(s => s.trim()).filter(Boolean),
      addons: []
    };
    const updated = [serviceObj, ...services];
    setServicesState(updated);
    saveServices(updated);
    setShowAddService(false);
    setNewService({ title: '', category: 'makeup', price: 5000, duration: '1.5 Hours', description: '', inclusionsStr: '' });
    onRefreshData();
  };

  const handleDeleteService = (id) => {
    if (window.confirm('Delete this service package?')) {
      const updated = services.filter(s => s.id !== id);
      setServicesState(updated);
      saveServices(updated);
      onRefreshData();
    }
  };

  // GALLERY & INSTAGRAM REELS ACTIONS
  const handleAddGallerySubmit = (e) => {
    e.preventDefault();
    const itemObj = {
      id: `gal-${Date.now()}`,
      type: newGallery.type,
      category: newGallery.category,
      title: newGallery.title,
      imageUrl: newGallery.imageUrl || '/images/bridal_makeup_hero.jpg',
      videoUrl: newGallery.videoUrl,
      caption: newGallery.caption,
      likes: Number(newGallery.likes),
      date: 'Just now'
    };
    const updated = [itemObj, ...gallery];
    setGalleryState(updated);
    saveGallery(updated);
    setShowAddGallery(false);
    onRefreshData();
    alert('Instagram Reel / Photo Published to Portfolio!');
  };

  const handleDeleteGallery = (id) => {
    if (window.confirm('Delete this item from portfolio?')) {
      const updated = gallery.filter(g => g.id !== id);
      setGalleryState(updated);
      saveGallery(updated);
      onRefreshData();
    }
  };

  // BUSINESS PROFILE SAVING
  const handleSaveBusiness = (e) => {
    e.preventDefault();
    saveBusinessProfile(business);
    onRefreshData();
    alert('Business Profile Updated Successfully!');
  };

  // EMAIL CONFIG SAVING
  const handleSaveEmailConfig = (e) => {
    e.preventDefault();
    saveEmailConfig(emailConfig);
    alert('Email Configuration Saved!');
  };

  const filteredBookings = bookings.filter(b => {
    const matchesSearch = 
      b.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.clientEmail.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || b.status.toLowerCase() === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="fixed inset-0 z-50 bg-[#08070A]/95 backdrop-blur-xl flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="relative max-w-5xl w-full bg-[#120F18] border border-[#E6C687]/30 rounded-3xl overflow-hidden shadow-2xl my-6">
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-stone-950 via-[#E6C687]/10 to-stone-950 border-b border-stone-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E6C687]/20 text-[#E6C687] border border-[#E6C687]/40 flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-gold-gradient flex items-center gap-2">
                Neha Gupta Artist CMS Portal
              </h3>
              <p className="text-xs text-stone-400">Change Any Image & Add Instagram Video Reels</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-stone-900 text-stone-400 hover:text-white border border-stone-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* PIN SECURITY SCREEN */}
        {!isAuthenticated ? (
          <div className="p-10 max-w-md mx-auto text-center space-y-6">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#E6C687]/10 border border-[#E6C687]/30 text-[#E6C687] flex items-center justify-center">
              <Key className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <h3 className="font-serif text-2xl font-bold text-gold-gradient">Artist Security Portal</h3>
              <p className="text-xs text-stone-400">Enter Admin Password to manage salon portal</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <input
                type="password"
                placeholder="Enter Admin Password"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                className="w-full p-3.5 rounded-xl bg-stone-900 border border-stone-700 text-center font-mono text-xl text-[#E6C687] focus:outline-none focus:border-[#E6C687] tracking-widest"
              />

              {pinError && (
                <p className="text-xs text-rose-400 font-semibold">{pinError}</p>
              )}

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl font-extrabold text-stone-950 bg-gold-gradient shadow-md text-xs uppercase tracking-widest"
              >
                Unlock CMS Portal
              </button>
            </form>
          </div>
        ) : (
          /* AUTHENTICATED ADMIN DASHBOARD */
          <div>
            {/* Subtab Navigation Bar */}
            <div className="flex overflow-x-auto bg-stone-950/90 border-b border-stone-800 no-scrollbar text-xs font-semibold uppercase tracking-wider">
              {[
                { id: 'bookings', label: '📅 Bookings (EraBooking)', icon: LayoutDashboard },
                { id: 'visuals', label: '📷 Change Any Image', icon: Camera },
                { id: 'gallery', label: '🎥 Instagram Reels & Likes', icon: Film },
                { id: 'services', label: '💇‍♀️ Services & Pricing', icon: Scissors },
                { id: 'business', label: '👤 Profile & Bio', icon: Settings },
                { id: 'email', label: '✉️ Email Keys', icon: Mail }
              ].map(tab => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-5 py-3.5 border-b-2 whitespace-nowrap transition-all ${
                      activeTab === tab.id
                        ? 'border-[#E6C687] text-[#E6C687] bg-[#E6C687]/10 font-bold'
                        : 'border-transparent text-stone-400 hover:text-stone-200'
                    }`}
                  >
                    <Icon className="w-4 h-4" /> {tab.label}
                  </button>
                );
              })}
            </div>

            {/* TAB 1: APPOINTMENTS / BOOKINGS */}
            {activeTab === 'bookings' && (
              <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-3 w-full sm:w-auto">
                    <input
                      type="text"
                      placeholder="Search Client Name, ID, Email..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="p-2.5 rounded-xl bg-stone-900 border border-stone-700 text-[#E6C687] text-xs focus:outline-none focus:border-[#E6C687] w-full sm:w-64"
                    />

                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="p-2.5 rounded-xl bg-stone-900 border border-stone-700 text-[#E6C687] text-xs focus:outline-none focus:border-[#E6C687]"
                    >
                      <option value="all">All Statuses</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="pending">Pending</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </div>

                  <button
                    onClick={handleExportCSV}
                    className="px-4 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-[#E6C687] text-xs font-bold border border-stone-700 flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" /> Export CSV Report
                  </button>
                </div>

                {/* Bookings Table */}
                <div className="overflow-x-auto rounded-2xl border border-stone-800 bg-stone-900/60">
                  <table className="w-full text-left text-xs text-stone-300">
                    <thead className="bg-stone-900 text-[#E6C687] uppercase tracking-wider text-[10px] font-bold border-b border-stone-800">
                      <tr>
                        <th className="p-3.5">ID</th>
                        <th className="p-3.5">Client</th>
                        <th className="p-3.5">Service</th>
                        <th className="p-3.5">Date & Slot</th>
                        <th className="p-3.5">Amount</th>
                        <th className="p-3.5">Status</th>
                        <th className="p-3.5">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-800/80">
                      {filteredBookings.map(b => (
                        <tr key={b.id} className="hover:bg-stone-800/50">
                          <td className="p-3.5 font-mono font-bold text-[#E6C687]">{b.id}</td>
                          <td className="p-3.5">
                            <div className="font-bold text-amber-100">{b.clientName}</div>
                            <div className="text-[10px] text-stone-400">{b.clientPhone}</div>
                            <div className="text-[10px] text-stone-400">{b.clientEmail}</div>
                          </td>
                          <td className="p-3.5 font-medium text-stone-200">{b.serviceTitle}</td>
                          <td className="p-3.5">
                            <div>{b.bookingDate}</div>
                            <div className="text-[10px] text-[#E6C687]/70">{b.timeSlot}</div>
                          </td>
                          <td className="p-3.5 font-bold text-gold-gradient">₹{b.totalAmount.toLocaleString('en-IN')}</td>
                          <td className="p-3.5">
                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                              b.status === 'Confirmed' ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/30' :
                              b.status === 'Pending' ? 'bg-amber-950 text-amber-400 border border-amber-500/30' :
                              b.status === 'Completed' ? 'bg-blue-950 text-blue-400 border border-blue-500/30' :
                              'bg-rose-950 text-rose-400 border border-rose-500/30'
                            }`}>
                              {b.status}
                            </span>
                          </td>
                          <td className="p-3.5 flex items-center gap-2">
                            <select
                              value={b.status}
                              onChange={(e) => handleUpdateStatus(b.id, e.target.value)}
                              className="p-1 rounded bg-stone-800 border border-stone-700 text-[11px] text-[#E6C687]"
                            >
                              <option value="Confirmed">Confirmed</option>
                              <option value="Pending">Pending</option>
                              <option value="Completed">Completed</option>
                              <option value="Cancelled">Cancelled</option>
                            </select>

                            <button
                              onClick={() => handleDeleteBooking(b.id)}
                              className="p-1.5 rounded bg-rose-950/60 text-rose-300 hover:text-rose-100 border border-rose-800"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 2: CHANGE ANY IMAGE ON WEBSITE */}
            {activeTab === 'visuals' && (
              <form onSubmit={handleSaveSiteVisuals} className="p-6 space-y-6 max-h-[70vh] overflow-y-auto text-xs">
                <div className="border-b border-stone-800 pb-3">
                  <h4 className="font-serif text-xl font-bold text-gold-gradient">Website Master Images Editor</h4>
                  <p className="text-stone-400">Change ANY image link across the site (Hero, Artist Portrait, Hair, Skin, Nails).</p>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="p-4 rounded-2xl bg-stone-900 border border-stone-800 space-y-2">
                    <label className="block text-[#E6C687] font-bold">1. Hero Bridal Banner Image URL</label>
                    <input
                      type="text"
                      value={siteVisuals.heroBridalImage}
                      onChange={(e) => setSiteVisualsState({ ...siteVisuals, heroBridalImage: e.target.value })}
                      className="w-full p-2.5 rounded-xl bg-stone-950 border border-stone-700 text-stone-200 font-mono text-[11px]"
                    />
                    <img src={siteVisuals.heroBridalImage} alt="Hero" className="w-full h-24 object-cover rounded-xl mt-2" />
                  </div>

                  <div className="p-4 rounded-2xl bg-stone-900 border border-stone-800 space-y-2">
                    <label className="block text-[#E6C687] font-bold">2. Artist Neha Portrait Photo URL</label>
                    <input
                      type="text"
                      value={siteVisuals.artistPortraitImage}
                      onChange={(e) => setSiteVisualsState({ ...siteVisuals, artistPortraitImage: e.target.value })}
                      className="w-full p-2.5 rounded-xl bg-stone-950 border border-stone-700 text-stone-200 font-mono text-[11px]"
                    />
                    <img src={siteVisuals.artistPortraitImage} alt="Neha" className="w-full h-24 object-cover rounded-xl mt-2" />
                  </div>

                  <div className="p-4 rounded-2xl bg-stone-900 border border-stone-800 space-y-2">
                    <label className="block text-[#E6C687] font-bold">3. Hair Styling Feature Photo URL</label>
                    <input
                      type="text"
                      value={siteVisuals.hairServiceImage}
                      onChange={(e) => setSiteVisualsState({ ...siteVisuals, hairServiceImage: e.target.value })}
                      className="w-full p-2.5 rounded-xl bg-stone-950 border border-stone-700 text-stone-200 font-mono text-[11px]"
                    />
                    <img src={siteVisuals.hairServiceImage} alt="Hair" className="w-full h-24 object-cover rounded-xl mt-2" />
                  </div>

                  <div className="p-4 rounded-2xl bg-stone-900 border border-stone-800 space-y-2">
                    <label className="block text-[#E6C687] font-bold">4. Skin Radiance Facial Photo URL</label>
                    <input
                      type="text"
                      value={siteVisuals.skinServiceImage}
                      onChange={(e) => setSiteVisualsState({ ...siteVisuals, skinServiceImage: e.target.value })}
                      className="w-full p-2.5 rounded-xl bg-stone-950 border border-stone-700 text-stone-200 font-mono text-[11px]"
                    />
                    <img src={siteVisuals.skinServiceImage} alt="Skin" className="w-full h-24 object-cover rounded-xl mt-2" />
                  </div>

                  <div className="p-4 rounded-2xl bg-stone-900 border border-stone-800 space-y-2 sm:col-span-2">
                    <label className="block text-[#E6C687] font-bold">5. Luxury Acrylic Nail Extensions Photo URL</label>
                    <input
                      type="text"
                      value={siteVisuals.nailServiceImage}
                      onChange={(e) => setSiteVisualsState({ ...siteVisuals, nailServiceImage: e.target.value })}
                      className="w-full p-2.5 rounded-xl bg-stone-950 border border-stone-700 text-stone-200 font-mono text-[11px]"
                    />
                    <img src={siteVisuals.nailServiceImage} alt="Nails" className="w-full h-24 object-cover rounded-xl mt-2" />
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-8 py-3.5 rounded-xl font-extrabold text-stone-950 bg-gold-gradient text-xs uppercase tracking-widest shadow-lg"
                >
                  Save Master Images to Website
                </button>
              </form>
            )}

            {/* TAB 3: INSTAGRAM VIDEO REELS & LIKES MANAGER */}
            {activeTab === 'gallery' && (
              <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto text-xs">
                <div className="flex items-center justify-between border-b border-stone-800 pb-3">
                  <div>
                    <h4 className="font-serif text-xl font-bold text-gold-gradient">Instagram Video Reels & Likes Manager</h4>
                    <p className="text-stone-400">Add ANY Instagram reel video link with custom likes to publish live.</p>
                  </div>

                  <button
                    onClick={() => setShowAddGallery(!showAddGallery)}
                    className="px-4 py-2.5 rounded-xl bg-gold-gradient text-stone-950 font-extrabold text-xs flex items-center gap-1.5 uppercase tracking-wider"
                  >
                    <Plus className="w-4 h-4" /> Add Reel / Photo
                  </button>
                </div>

                {/* Add Instagram Video Reel Form */}
                {showAddGallery && (
                  <form onSubmit={handleAddGallerySubmit} className="p-5 rounded-2xl bg-stone-900 border border-[#E6C687]/30 space-y-4">
                    <h5 className="font-bold text-[#E6C687] text-sm">Add New Instagram Reel or Photo</h5>
                    
                    <div className="grid sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-stone-300 font-semibold mb-1">Type</label>
                        <select
                          value={newGallery.type}
                          onChange={(e) => setNewGallery({ ...newGallery, type: e.target.value })}
                          className="w-full p-2.5 rounded-xl bg-stone-950 border border-stone-700 text-stone-200"
                        >
                          <option value="video">🎥 Video Reel (.mp4 / Instagram Link)</option>
                          <option value="image">🖼 Photo Image</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-stone-300 font-semibold mb-1">Category</label>
                        <select
                          value={newGallery.category}
                          onChange={(e) => setNewGallery({ ...newGallery, category: e.target.value })}
                          className="w-full p-2.5 rounded-xl bg-stone-950 border border-stone-700 text-stone-200"
                        >
                          <option value="makeup">Bridal HD Makeup</option>
                          <option value="hair">Hair Styling</option>
                          <option value="skin">Skin Radiance</option>
                          <option value="nails">Luxury Nails</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-stone-300 font-semibold mb-1">Instagram Likes Count</label>
                        <input
                          type="number"
                          required
                          placeholder="e.g. 520"
                          value={newGallery.likes}
                          onChange={(e) => setNewGallery({ ...newGallery, likes: e.target.value })}
                          className="w-full p-2.5 rounded-xl bg-stone-950 border border-stone-700 text-[#E6C687] font-bold"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-stone-300 font-semibold mb-1">Title</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Real Bride Transformation Reel"
                          value={newGallery.title}
                          onChange={(e) => setNewGallery({ ...newGallery, title: e.target.value })}
                          className="w-full p-2.5 rounded-xl bg-stone-950 border border-stone-700 text-stone-200"
                        />
                      </div>

                      <div>
                        <label className="block text-stone-300 font-semibold mb-1">Cover Thumbnail Image URL</label>
                        <input
                          type="text"
                          required
                          placeholder="/images/bridal_makeup_hero.jpg"
                          value={newGallery.imageUrl}
                          onChange={(e) => setNewGallery({ ...newGallery, imageUrl: e.target.value })}
                          className="w-full p-2.5 rounded-xl bg-stone-950 border border-stone-700 text-stone-200 font-mono text-[11px]"
                        />
                      </div>
                    </div>

                    {newGallery.type === 'video' && (
                      <div>
                        <label className="block text-stone-300 font-semibold mb-1">Video Reel File / Direct URL (.mp4)</label>
                        <input
                          type="text"
                          placeholder="https://assets.mixkit.co/videos/preview/mixkit-beautiful-woman-getting-her-makeup-done-41589-large.mp4"
                          value={newGallery.videoUrl}
                          onChange={(e) => setNewGallery({ ...newGallery, videoUrl: e.target.value })}
                          className="w-full p-2.5 rounded-xl bg-stone-950 border border-stone-700 text-stone-200 font-mono text-[11px]"
                        />
                      </div>
                    )}

                    <div>
                      <label className="block text-stone-300 font-semibold mb-1">Caption / Hashtags</label>
                      <textarea
                        rows={2}
                        placeholder="Caption text... #LakmeCertified #BridalMakeup @makeup_unrevealed01"
                        value={newGallery.caption}
                        onChange={(e) => setNewGallery({ ...newGallery, caption: e.target.value })}
                        className="w-full p-2.5 rounded-xl bg-stone-950 border border-stone-700 text-stone-200"
                      />
                    </div>

                    <button
                      type="submit"
                      className="px-6 py-3 rounded-xl bg-gold-gradient text-stone-950 font-extrabold uppercase tracking-wider text-xs"
                    >
                      Publish Reel to Website Portfolio
                    </button>
                  </form>
                )}

                {/* Media list */}
                <div className="grid sm:grid-cols-2 gap-4">
                  {gallery.map(g => (
                    <div key={g.id} className="p-3.5 rounded-xl bg-stone-900 border border-stone-800 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-3">
                        <img src={g.imageUrl} alt={g.title} className="w-12 h-12 object-cover rounded-lg" />
                        <div>
                          <h5 className="font-bold text-amber-100">{g.title}</h5>
                          <p className="text-stone-400 text-[11px] flex items-center gap-2">
                            <span>{g.type.toUpperCase()}</span>
                            <span className="text-rose-400 font-semibold flex items-center gap-1">
                              <Heart className="w-3 h-3 fill-rose-400" /> {g.likes} Likes
                            </span>
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={() => handleDeleteGallery(g.id)}
                        className="p-2 rounded bg-rose-950/60 text-rose-300 hover:text-rose-100 border border-rose-800"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 4: SERVICES MANAGER */}
            {activeTab === 'services' && (
              <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto text-xs">
                <div className="flex items-center justify-between border-b border-stone-800 pb-3">
                  <h4 className="font-serif text-xl font-bold text-gold-gradient">Salon Services & Pricing Catalog</h4>
                  <button
                    onClick={() => setShowAddService(!showAddService)}
                    className="px-4 py-2 rounded-xl bg-gold-gradient text-stone-950 font-extrabold text-xs flex items-center gap-1.5 uppercase tracking-wider"
                  >
                    <Plus className="w-4 h-4" /> Add New Service
                  </button>
                </div>

                {/* Add Service Form */}
                {showAddService && (
                  <form onSubmit={handleAddServiceSubmit} className="p-4 rounded-2xl bg-stone-900 border border-[#E6C687]/30 space-y-4">
                    <h5 className="font-bold text-[#E6C687]">Add New Service Package</h5>
                    <div className="grid sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        placeholder="Service Title"
                        value={newService.title}
                        onChange={(e) => setNewService({ ...newService, title: e.target.value })}
                        className="p-2.5 rounded bg-stone-950 border border-stone-700 text-stone-200"
                      />
                      <select
                        value={newService.category}
                        onChange={(e) => setNewService({ ...newService, category: e.target.value })}
                        className="p-2.5 rounded bg-stone-950 border border-stone-700 text-stone-200"
                      >
                        <option value="bridal">Bridal & Engagement</option>
                        <option value="makeup">Party Makeup</option>
                        <option value="hair">Hair Styling</option>
                        <option value="skin">Skin Radiance</option>
                        <option value="nails">Luxury Nails</option>
                      </select>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3">
                      <input
                        type="number"
                        required
                        placeholder="Price (INR ₹)"
                        value={newService.price}
                        onChange={(e) => setNewService({ ...newService, price: e.target.value })}
                        className="p-2.5 rounded bg-stone-950 border border-stone-700 text-[#E6C687] font-bold"
                      />
                      <input
                        type="text"
                        placeholder="Duration (e.g. 2 Hours)"
                        value={newService.duration}
                        onChange={(e) => setNewService({ ...newService, duration: e.target.value })}
                        className="p-2.5 rounded bg-stone-950 border border-stone-700 text-stone-200"
                      />
                    </div>

                    <textarea
                      placeholder="Service Description..."
                      value={newService.description}
                      onChange={(e) => setNewService({ ...newService, description: e.target.value })}
                      className="w-full p-2.5 rounded bg-stone-950 border border-stone-700 text-stone-200"
                    />

                    <input
                      type="text"
                      placeholder="Inclusions (comma separated, e.g., HD Base, Lash application, Blowdry)"
                      value={newService.inclusionsStr}
                      onChange={(e) => setNewService({ ...newService, inclusionsStr: e.target.value })}
                      className="w-full p-2.5 rounded bg-stone-950 border border-stone-700 text-stone-200"
                    />

                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded bg-gold-gradient text-stone-950 font-bold text-xs uppercase"
                    >
                      Save Service to Website
                    </button>
                  </form>
                )}

                {/* Services List */}
                <div className="space-y-3">
                  {services.map(s => (
                    <div key={s.id} className="p-4 rounded-xl bg-stone-900 border border-stone-800 flex items-center justify-between text-xs">
                      <div>
                        <h5 className="font-bold text-amber-100 text-sm">{s.title}</h5>
                        <p className="text-stone-400">{s.category.toUpperCase()} • ₹{s.price.toLocaleString('en-IN')} • {s.duration}</p>
                      </div>

                      <button
                        onClick={() => handleDeleteService(s.id)}
                        className="p-2 rounded bg-rose-950/60 text-rose-300 hover:text-rose-100 border border-rose-800"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 5: ARTIST BUSINESS PROFILE */}
            {activeTab === 'business' && (
              <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto text-xs">
                <form onSubmit={handleSaveBusiness} className="space-y-4">
                  <h4 className="font-serif text-xl font-bold text-gold-gradient">Neha Gupta Business & Social Profile</h4>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-stone-300 font-semibold mb-1">Artist Name</label>
                      <input
                        type="text"
                        value={business.name}
                        onChange={(e) => setBusinessState({ ...business, name: e.target.value })}
                        className="w-full p-3 rounded-xl bg-stone-900 border border-stone-700 text-[#E6C687]"
                      />
                    </div>

                    <div>
                      <label className="block text-stone-300 font-semibold mb-1">Title / Credentials</label>
                      <input
                        type="text"
                        value={business.title}
                        onChange={(e) => setBusinessState({ ...business, title: e.target.value })}
                        className="w-full p-3 rounded-xl bg-stone-900 border border-stone-700 text-stone-200"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-stone-300 font-semibold mb-1">Instagram Handle</label>
                      <input
                        type="text"
                        value={business.instagram}
                        onChange={(e) => setBusinessState({ ...business, instagram: e.target.value })}
                        className="w-full p-3 rounded-xl bg-stone-900 border border-stone-700 text-rose-300 font-bold"
                      />
                    </div>

                    <div>
                      <label className="block text-stone-300 font-semibold mb-1">Phone / WhatsApp</label>
                      <input
                        type="text"
                        value={business.phone}
                        onChange={(e) => setBusinessState({ ...business, phone: e.target.value })}
                        className="w-full p-3 rounded-xl bg-stone-900 border border-stone-700 text-emerald-300 font-bold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-stone-300 font-semibold mb-1">Studio Physical Address</label>
                    <textarea
                      rows={2}
                      value={business.address}
                      onChange={(e) => setBusinessState({ ...business, address: e.target.value })}
                      className="w-full p-3 rounded-xl bg-stone-900 border border-stone-700 text-stone-200"
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-3 rounded-xl bg-gold-gradient text-stone-950 font-extrabold text-xs uppercase"
                  >
                    Save Profile Changes
                  </button>
                </form>

                {/* Permanent Backup & Restore Data Section */}
                <div className="pt-6 border-t border-stone-800 space-y-3">
                  <h4 className="font-serif text-lg font-bold text-gold-gradient">💾 Permanent Site Backup & Restore</h4>
                  <p className="text-stone-400 text-[11px]">
                    Download a full backup of all services, images, reels, and bookings to keep on your phone or computer.
                  </p>

                  <div className="flex flex-wrap gap-3">
                    <button
                      onClick={() => {
                        const fullData = {
                          services,
                          gallery,
                          bookings,
                          business,
                          siteVisuals,
                          exportedAt: new Date().toISOString()
                        };
                        const blob = new Blob([JSON.stringify(fullData, null, 2)], { type: 'application/json' });
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `Neha_Gupta_Salon_Backup_${new Date().toISOString().split('T')[0]}.json`;
                        a.click();
                      }}
                      className="px-4 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-[#E6C687] font-bold text-xs border border-stone-700"
                    >
                      📥 Export Permanent Backup File (.json)
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 6: EMAIL SETTINGS */}
            {activeTab === 'email' && (
              <form onSubmit={handleSaveEmailConfig} className="p-6 space-y-4 text-xs max-h-[70vh] overflow-y-auto">
                <h4 className="font-serif text-xl font-bold text-gold-gradient">EmailJS Server Credentials</h4>
                <p className="text-stone-400">Configure your real EmailJS keys here for automatic SMTP dispatches.</p>

                <div className="space-y-3">
                  <div>
                    <label className="block text-stone-300 font-semibold mb-1">Service ID</label>
                    <input
                      type="text"
                      value={emailConfig.serviceId}
                      onChange={(e) => setEmailConfigState({ ...emailConfig, serviceId: e.target.value })}
                      className="w-full p-3 rounded-xl bg-stone-900 border border-stone-700 text-stone-200 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-300 font-semibold mb-1">Template ID</label>
                    <input
                      type="text"
                      value={emailConfig.templateId}
                      onChange={(e) => setEmailConfigState({ ...emailConfig, templateId: e.target.value })}
                      className="w-full p-3 rounded-xl bg-stone-900 border border-stone-700 text-stone-200 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-300 font-semibold mb-1">Public Key</label>
                    <input
                      type="text"
                      value={emailConfig.publicKey}
                      onChange={(e) => setEmailConfigState({ ...emailConfig, publicKey: e.target.value })}
                      className="w-full p-3 rounded-xl bg-stone-900 border border-stone-700 text-stone-200 font-mono"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-gold-gradient text-stone-950 font-extrabold text-xs uppercase"
                >
                  Save Email Configuration
                </button>
              </form>
            )}

          </div>
        )}

      </div>
    </div>
  );
};
