import { initialServices } from '../data/servicesData';
import { initialGallery } from '../data/galleryData';

const KEYS = {
  SERVICES: 'neha_services_v1',
  GALLERY: 'neha_gallery_v1',
  BOOKINGS: 'neha_bookings_v1',
  BUSINESS: 'neha_business_v1',
  ADMIN_PIN: 'neha_admin_pin_v1',
  EMAIL_CONFIG: 'neha_email_config_v1',
  SITE_VISUALS: 'neha_site_visuals_v1'
};

const initialBusiness = {
  name: "𝙽𝙴𝙷𝙰gupta࿐★",
  title: "Lakme Certified Professional Makeup Artist",
  instagram: "makeup_unrevealed01",
  instagramUrl: "https://www.instagram.com/makeup_unrevealed01",
  phone: "+91 98765 43210",
  whatsapp: "919876543210",
  email: "nehagupta.makeup01@gmail.com",
  address: "Studio 402, Royal Beauty Arcade, Model Town, New Delhi",
  followers: "467+",
  following: "70",
  bio: "Lakme Certified Professional Makeup Artist ✨ Makeup . Hair . Skin . Nails 📍 Bookings Open | Studio & On-Location Bridal Services",
  openingHours: "Mon - Sun: 10:00 AM - 8:00 PM"
};

const initialSiteVisuals = {
  heroBridalImage: "/images/bridal_makeup_hero.jpg",
  artistPortraitImage: "https://scontent.cdninstagram.com/v/t51.82787-19/584590300_17845122009613612_7101167480561945281_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_cat=104&ccb=7-5&_nc_sid=f7ccc5&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy44NjIuQzIifQ%3D%3D&_nc_ohc=TTlcJZH7NF8Q7kNvwEkkB0L&_nc_oc=AdrBh0PNcPhKwBnfR_rxBgvpAzpXRDjrOQebEb_h2Hu9zhYgstL6LPGxgb3YQbp7l86cP28lvk8gnpANog-I0MBQ&_nc_zt=24&_nc_ht=scontent.cdninstagram.com&_nc_gid=knkEuOduAGvNrjU92jZh7Q&_nc_ss=7b689&oh=00_AQG7hZrnL5WzihFJI564mHq3rJjKSZSyirfIVkW-Pa6SFQ&oe=6A7A9F0A",
  hairServiceImage: "/images/hair_styling_service.jpg",
  skinServiceImage: "/images/skin_radiance_facial.jpg",
  nailServiceImage: "/images/luxury_nail_art.jpg"
};

const initialBookings = [
  {
    id: "BK-8092",
    createdAt: "2026-08-06T14:30:00.000Z",
    clientName: "Priya Sharma",
    clientEmail: "priya.sharma@example.com",
    clientPhone: "+91 98112 34567",
    serviceTitle: "Royal HD Bridal Makeup",
    servicePrice: 18000,
    selectedAddons: [
      { name: "Pre-Bridal Trial Session", price: 2500 }
    ],
    totalAmount: 20500,
    bookingDate: "2026-08-15",
    timeSlot: "10:00 AM - 01:30 PM",
    locationType: "Venue / On-Location",
    venueAddress: "Taj Palace Hotel, Chanakyapuri, New Delhi",
    status: "Confirmed",
    notes: "Bride prefers gold-toned eye glam and sleek low bun with jasmine mesh."
  },
  {
    id: "BK-8091",
    createdAt: "2026-08-05T09:15:00.000Z",
    clientName: "Simran Kaur",
    clientEmail: "simran.kaur@example.com",
    clientPhone: "+91 98711 99887",
    serviceTitle: "Signature HD Party Makeup",
    servicePrice: 6500,
    selectedAddons: [
      { name: "Advanced Hair Styling (Bun/Updo)", price: 1500 }
    ],
    totalAmount: 8000,
    bookingDate: "2026-08-12",
    timeSlot: "04:00 PM - 05:30 PM",
    locationType: "Studio Appointment",
    venueAddress: "",
    status: "Pending",
    notes: "Sangeet guest look."
  }
];

const initialEmailConfig = {
  serviceId: "service_neha_salon",
  templateId: "template_booking_confirm",
  publicKey: "user_public_key_demo",
  autoSendEnabled: true
};

export const getStorageData = (key, fallback) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch (err) {
    console.error("Error reading localStorage:", err);
    return fallback;
  }
};

export const setStorageData = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (err) {
    console.error("Error writing localStorage:", err);
  }
};

export const getServices = () => getStorageData(KEYS.SERVICES, initialServices);
export const saveServices = (services) => setStorageData(KEYS.SERVICES, services);

export const getGallery = () => getStorageData(KEYS.GALLERY, initialGallery);
export const saveGallery = (gallery) => setStorageData(KEYS.GALLERY, gallery);

export const getBookings = () => getStorageData(KEYS.BOOKINGS, initialBookings);
export const saveBookings = (bookings) => setStorageData(KEYS.BOOKINGS, bookings);

export const addBooking = (newBooking) => {
  const current = getBookings();
  const updated = [newBooking, ...current];
  saveBookings(updated);
  return updated;
};

export const getBusinessProfile = () => getStorageData(KEYS.BUSINESS, initialBusiness);
export const saveBusinessProfile = (profile) => setStorageData(KEYS.BUSINESS, profile);

export const getSiteVisuals = () => getStorageData(KEYS.SITE_VISUALS, initialSiteVisuals);
export const saveSiteVisuals = (visuals) => setStorageData(KEYS.SITE_VISUALS, visuals);

export const getAdminPin = () => getStorageData(KEYS.ADMIN_PIN, "Neha@123");
export const saveAdminPin = (pin) => setStorageData(KEYS.ADMIN_PIN, pin);

export const getEmailConfig = () => getStorageData(KEYS.EMAIL_CONFIG, initialEmailConfig);
export const saveEmailConfig = (config) => setStorageData(KEYS.EMAIL_CONFIG, config);
