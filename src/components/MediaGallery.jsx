import React, { useState } from 'react';
import { Play, Heart, X, Sparkles, Film, Image as ImageIcon } from 'lucide-react';
import { InstagramIcon as Instagram } from './Icons';

export const MediaGallery = ({ gallery, business }) => {
  const [activeTab, setActiveTab] = useState('all');
  const [selectedMedia, setSelectedMedia] = useState(null);

  const filteredItems = activeTab === 'all' 
    ? gallery 
    : gallery.filter(item => item.category === activeTab || (activeTab === 'video' && item.type === 'video'));

  return (
    <section id="gallery" className="py-20 bg-[#0F0D13] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-semibold uppercase tracking-wider mb-3">
              <Instagram className="w-3.5 h-3.5" /> @{business.instagram} Portfolio
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-stone-100">
              Bridal Transformations & Reels
            </h2>
            <p className="text-stone-400 text-sm mt-2 max-w-xl">
              Explore real client looks, behind-the-scenes artistry, and video reels by Neha Gupta.
            </p>
          </div>

          <a
            href={business.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start md:self-auto px-5 py-2.5 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-rose-500 text-white font-semibold text-xs sm:text-sm shadow-lg hover:shadow-pink-500/25 transition-all flex items-center gap-2"
          >
            <Instagram className="w-4 h-4" /> Follow @{business.instagram}
          </a>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-3 mb-8 overflow-x-auto no-scrollbar">
          {[
            { id: 'all', label: 'All Media' },
            { id: 'makeup', label: '👰 Bridal & HD Glam' },
            { id: 'hair', label: '💇‍♀️ Hair Reels' },
            { id: 'skin', label: '✨ Skin Treatments' },
            { id: 'nails', label: '💅 Nail Art' },
            { id: 'video', label: '🎥 Videos & Reels' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-amber-300 text-stone-950 font-bold shadow-md'
                  : 'bg-stone-900 text-stone-300 hover:text-amber-200 border border-stone-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Media Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map(item => (
            <div
              key={item.id}
              onClick={() => setSelectedMedia(item)}
              className="group relative rounded-2xl overflow-hidden bg-stone-900 border border-stone-800 hover:border-amber-500/50 cursor-pointer transition-all duration-300 shadow-xl"
            >
              <div className="aspect-[4/3] w-full overflow-hidden relative">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/30 to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />

                {/* Video Play Overlay */}
                {item.type === 'video' ? (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-amber-400/90 text-stone-950 flex items-center justify-center shadow-2xl group-hover:scale-115 transition-transform">
                      <Play className="w-6 h-6 fill-stone-950 ml-1" />
                    </div>
                  </div>
                ) : (
                  <div className="absolute top-3 right-3 p-2 rounded-full bg-stone-950/60 text-amber-200 backdrop-blur-md">
                    <ImageIcon className="w-4 h-4" />
                  </div>
                )}

                {/* Reel Badge */}
                {item.type === 'video' && (
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-rose-600/90 text-white text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                    <Film className="w-3 h-3" /> Reel
                  </span>
                )}
              </div>

              {/* Item Card Footer */}
              <div className="p-4 space-y-2">
                <h4 className="font-serif text-lg font-bold text-amber-100 group-hover:text-amber-300 transition-colors">
                  {item.title}
                </h4>
                <p className="text-xs text-stone-400 line-clamp-2">
                  {item.caption}
                </p>
                <div className="pt-2 flex items-center justify-between text-xs text-stone-400 font-sans border-t border-stone-800">
                  <span className="flex items-center gap-1 text-rose-400 font-medium">
                    <Heart className="w-3.5 h-3.5 fill-rose-400" /> {item.likes} Likes
                  </span>
                  <span>{item.date}</span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedMedia && (
        <div className="fixed inset-0 z-50 bg-stone-950/95 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full bg-stone-900 border border-amber-500/30 rounded-3xl overflow-hidden shadow-2xl">
            
            {/* Close Button */}
            <button
              onClick={() => setSelectedMedia(null)}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-stone-950/80 text-stone-300 hover:text-white border border-stone-800"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="grid md:grid-cols-12 max-h-[85vh] overflow-y-auto">
              
              {/* Media Player / Image */}
              <div className="md:col-span-7 bg-black flex items-center justify-center min-h-[300px]">
                {selectedMedia.type === 'video' && selectedMedia.videoUrl ? (
                  <video
                    src={selectedMedia.videoUrl}
                    controls
                    autoPlay
                    className="w-full max-h-[60vh] object-contain"
                  />
                ) : (
                  <img
                    src={selectedMedia.imageUrl}
                    alt={selectedMedia.title}
                    className="w-full max-h-[60vh] object-contain"
                  />
                )}
              </div>

              {/* Details & Instagram Caption */}
              <div className="md:col-span-5 p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-400 to-rose-400 p-[2px]">
                      <img src="/images/artist_neha_portrait.jpg" alt="Neha" className="w-full h-full object-cover rounded-full" />
                    </div>
                    <div>
                      <h4 className="font-bold text-amber-100 text-sm">@{business.instagram}</h4>
                      <p className="text-xs text-rose-200/70">{business.title}</p>
                    </div>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-stone-100">
                    {selectedMedia.title}
                  </h3>

                  <p className="text-xs text-stone-300 leading-relaxed bg-stone-950/50 p-3.5 rounded-xl border border-stone-800">
                    {selectedMedia.caption}
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-800 space-y-3">
                  <div className="flex items-center justify-between text-xs text-stone-400">
                    <span className="flex items-center gap-1 text-rose-400 font-semibold">
                      <Heart className="w-4 h-4 fill-rose-400" /> {selectedMedia.likes} Likes
                    </span>
                    <span>Posted {selectedMedia.date}</span>
                  </div>

                  <a
                    href={business.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-rose-600 text-white font-bold text-xs text-center block shadow-md hover:opacity-90"
                  >
                    View Original Post on Instagram
                  </a>
                </div>

              </div>

            </div>

          </div>
        </div>
      )}
    </section>
  );
};
