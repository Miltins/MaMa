/**
 * Everything that needs to be double checked.
 * Search the project for "TODO(owner)" to find things that still need checking.
 */
export const site = {
  /**
   * false = search engines are told not to index the site.
   * Set to true on launch day.
   */
  launched: false,

  // TODO(OWNER): Choose between 'MaMa Boutique Hotel';'Boutique Hotel MaMa';'Hotel MaMa';'MaMa'.
  name: 'MaMa Boutique Hotel',

  // TODO(owner): check phone and email.
  phone: '+371 67761271',
  email: 'info@hotelmama.lv',
  address: {
    street: 'Tirgoņu iela 22',
    area: 'Majori',
    city: 'Jūrmala',
    postalCode: 'LV-2015',
    country: 'LV',
  },

  // Swap these files (or paths) if a new logo is made
  branding: {
    logo: '/branding/wordmark.svg',
    mark: '/branding/mark.svg',
    apple: '/branding/apple.webp',
  },

  social: {
    facebook: 'https://www.facebook.com/mamahotel.lv/',
    // TODO(owner): add instagram profile link.
    instagram: 'https://www.instagram.com/',
  },

  booking: {
    url: 'https://www.booking.com/hotel/lv/boutique-restaurant.html',
  },
};

const { street, city, postalCode } = site.address;

export const bookingUrl = site.booking.url;
export const phoneUrl = `tel:${site.phone.replaceAll(' ', '')}`;
export const fullAddress = `${street}, ${site.address.area}, ${city}, ${postalCode}`;
export const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${site.name}, ${street}, ${city}`,
)}`;
