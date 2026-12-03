// Business identity and verified contact details supplied by TravRays.
export const business = {
  name: 'TravRays Tours & Travels',
  tagline: 'Your Journey, Our Commitment',
  whatsapp: '+971502108485',
  phone: '+91 8547046526',
  phones: [
    { label: 'India', value: '+91 8547046526' },
    { label: 'UAE', value: '+971 50 210 8485' },
  ],
  email: '',
  address: 'N.P 16/657, Nedumpana P.O., Muttakkavu, Thrikkovilvattom, Kollam, Kerala - 691576, India.',
  mapUrl: 'https://share.google/uHeTDAEs3quyNjf2F',
  hours: '',
  isPlaceholder: false,
  social: [],
  introduction: 'TravRays Tours & Travels is a customer-focused travel management company based in India and UAE, dedicated to providing reliable, affordable, and hassle-free travel solutions worldwide.',
  specialties: 'We specialize in international flight bookings, holiday packages, hotel reservations, visa assistance, travel insurance, sightseeing activities, and customized travel arrangements.',
  commitment: 'With a strong commitment to customer satisfaction, we work with trusted airline and travel partners to provide convenient travel services for individuals, families, and corporate clients.',
  mission: 'To provide dependable, affordable, and quality travel services while building long-term relationships with our customers and business partners.',
  vision: 'To become a trusted global travel partner, recognized for excellent service, innovation, and customer satisfaction.',
  whyChoose: [
    'Competitive travel fares',
    'Professional customer support',
    'Worldwide travel solutions',
    'Reliable travel partnerships',
    'Personalized travel assistance',
    'Commitment to customer satisfaction',
  ],
}
export const destinations = [
  { id: 'bali', name: 'Bali', country: 'Indonesia', category: 'International', mood: 'Island time, your way', image: '/images/bali.webp', alt: 'Lush green rice terraces on a tropical hillside', description: 'Slow mornings, green valleys and a little ocean air. Explore an island-inspired journey with room to wander.', highlights: ['Ubud countryside', 'Coastal sunsets', 'Temple architecture'], vibe: 'Culture & coast' },
  { id: 'kerala', name: 'Kerala', country: 'India', category: 'Domestic', mood: 'Take the scenic route', image: '/images/kerala.webp', alt: 'Palm-lined backwaters in Kerala', description: 'Follow palm-fringed waterways and winding hill roads. A gentle escape inspired by the landscapes of southern India.', highlights: ['Backwater experiences', 'Tea country', 'Local food discoveries'], vibe: 'Naturally slow' },
  { id: 'maldives', name: 'Maldives', country: 'Indian Ocean', category: 'International', mood: 'A different shade of blue', image: '/images/maldives.webp', alt: 'Overwater villas extending into a clear turquoise lagoon', description: 'Make space for saltwater swims and unhurried afternoons. Discover ideas for your own island retreat.', highlights: ['Lagoon time', 'Island stays', 'Sunset experiences'], vibe: 'Barefoot days' },
  { id: 'dubai', name: 'Dubai', country: 'United Arab Emirates', category: 'International', mood: 'A city of possibilities', image: '/images/dubai.webp', alt: 'Dubai skyline with the Burj Khalifa rising above the city', description: 'From striking skylines to open desert, build a city break around the things that spark your curiosity.', highlights: ['City architecture', 'Desert landscapes', 'Creek-side discoveries'], vibe: 'City & beyond' },
  { id: 'kashmir', name: 'Kashmir', country: 'India', category: 'Domestic', mood: 'Find your mountain moment', image: '/images/mountains.webp', alt: 'Dramatic mountain landscape beneath a pale sky', description: 'A mountain-inspired escape for cool mornings, long views and time outdoors. Plan the details around the season.', highlights: ['Scenic valleys', 'Lakeside moments', 'Mountain drives'], vibe: 'Into the mountains' },
  { id: 'thailand', name: 'Thailand', country: 'Southeast Asia', category: 'International', mood: 'Stay a little longer', image: '/images/thailand.webp', alt: 'Limestone cliffs and clear water beside a Thai beach', description: 'Combine coastal downtime with food, culture and lively streets in a holiday shaped around your interests.', highlights: ['Coastal landscapes', 'Local markets', 'Island inspiration'], vibe: 'A little adventure' },
]

export const packages = [
  { id: 'bali-slow-escape', name: 'The Bali slow escape', destination: 'Bali', category: 'International', tags: ['International', 'Honeymoon'], duration: '6 days / 5 nights', days: '6 days', image: '/images/bali.webp', alt: 'Green tropical rice terraces in Bali', description: 'A little culture, a little coast, and plenty of time for yourselves.', highlights: ['Ubud & the coast', 'Private trip ideas', 'A flexible pace'], itinerary: ['Arrive & settle into island time', 'Discover the Ubud countryside', 'A day for culture & local flavours', 'Head towards the coast', 'Make the day your own', 'One last slow morning & departure'] },
  { id: 'kerala-unhurried', name: 'Kerala, unhurried', destination: 'Kerala', category: 'Domestic', tags: ['Domestic', 'Family'], duration: '5 days / 4 nights', days: '5 days', image: '/images/kerala.webp', alt: 'Quiet Kerala waterway bordered by coconut palms', description: 'From misty tea country to backwaters that ask you to slow down.', highlights: ['Hills & backwaters', 'Family moments', 'Scenic drives'], itinerary: ['Arrival & a warm introduction', 'A scenic drive into the hills', 'Explore tea country at your pace', 'Spend a day beside the backwaters', 'Breakfast & your journey home'] },
  { id: 'maldives-for-two', name: 'Somewhere, just us', destination: 'Maldives', category: 'Honeymoon', tags: ['Honeymoon', 'International'], duration: '4 days / 3 nights', days: '4 days', image: '/images/maldives.webp', alt: 'Wooden overwater villas in a blue Maldivian lagoon', description: 'Barefoot days, blue horizons, and a beautiful beginning together.', highlights: ['Island stay ideas', 'Sunset moments', 'Time for two'], itinerary: ['Arrive & find your island rhythm', 'A day by the lagoon', 'Slow down & watch the sunset', 'A final swim & departure'] },
  { id: 'dubai-together', name: 'Dubai, together', destination: 'Dubai', category: 'Family', tags: ['Family', 'International'], duration: '5 days / 4 nights', days: '5 days', image: '/images/dubai.webp', alt: 'Sunlit architecture and skyline in Dubai', description: 'Big city discoveries and little moments the whole family can share.', highlights: ['City & desert', 'Family-friendly ideas', 'Flexible sightseeing'], itinerary: ['Arrive & explore your neighbourhood', 'Discover the city skyline', 'A change of scene in the desert', 'Your family, your choice of adventure', 'Breakfast & departure'] },
  { id: 'mountain-pause', name: 'A mountain kind of pause', destination: 'Kashmir', category: 'Domestic', tags: ['Domestic', 'Honeymoon'], duration: '6 days / 5 nights', days: '6 days', image: '/images/mountains.webp', alt: 'Layered mountain peaks in soft daylight', description: 'Trade the everyday rush for mountain air and wide-open views.', highlights: ['Valley discoveries', 'Lakeside time', 'Scenic journeys'], itinerary: ['Arrive & unwind', 'Spend time by the lake', 'Follow a scenic valley road', 'A day for mountain views', 'A little more exploring', 'Departure'] },
  { id: 'thailand-discovery', name: 'A taste of Thailand', destination: 'Thailand', category: 'Family', tags: ['Family', 'International'], duration: '7 days / 6 nights', days: '7 days', image: '/images/thailand.webp', alt: 'Tropical beach and limestone islands in Thailand', description: 'A colourful mix of city energy, coastal calm and new discoveries.', highlights: ['City & coast', 'Food discoveries', 'Island inspiration'], itinerary: ['Arrive & settle in', 'Discover local culture', 'Explore colourful markets', 'Continue towards the coast', 'Enjoy the beach', 'Make room for your favourite experience', 'Departure'] },
]

export const services = [
  { id: 'flights', name: 'International and Domestic Flight Bookings', icon: 'plane', image: '/images/service-flights.webp', imageAlt: 'Passenger aircraft seen through an airport terminal window', description: 'International and domestic flight bookings with competitive fares.', intro: 'TravRays supports international and domestic flight enquiries for individuals, families, and corporate clients.', items: ['International flight bookings', 'Domestic flight bookings'], form: 'International and Domestic Flight Bookings' },
  { id: 'hotels', name: 'Hotel Reservations Worldwide', icon: 'hotel', image: '/images/hotel.webp', imageAlt: 'Tropical resort pool surrounded by palms', description: 'Hotel reservations worldwide for your travel plans.', intro: 'Tell us your destination, dates, and stay preferences to enquire about hotel reservations worldwide.', items: ['Hotel reservations worldwide', 'Stay preferences and travel dates'], form: 'Hotel Reservations Worldwide' },
  { id: 'tour-packages', name: 'Holiday Packages and Customized Tours', icon: 'compass', image: '/images/bali.webp', imageAlt: 'Green rice terraces in Bali', description: 'Holiday packages and customized tours shaped around your preferences.', intro: 'Explore holiday packages or share your interests, dates, and destination ideas for a customized tour enquiry.', items: ['Holiday packages', 'Customized tours'], form: 'Holiday Packages and Customized Tours' },
  { id: 'visa', name: 'Visa Assistance and Documentation', icon: 'file', image: '/images/service-visa.webp', imageAlt: 'Travel documents and passport holder on an airport lounge table', description: 'Visa assistance and documentation guidance for your travel plans.', intro: 'Request assistance with visa documentation for your planned destination. Requirements and decisions are set by the relevant authorities; assistance does not guarantee approval.', items: ['Visa assistance', 'Documentation guidance'], form: 'Visa Assistance and Documentation' },
  { id: 'travel-insurance', name: 'Travel Insurance', icon: 'file', image: '/images/service-insurance.webp', imageAlt: 'Packed suitcase and blank travel paperwork beside a scenic window', description: 'Travel insurance assistance for individuals, families, and groups.', intro: 'Share your destination and travel dates to enquire about travel insurance options.', items: ['Travel insurance enquiries', 'Destination and travel-date details'], form: 'Travel Insurance' },
  { id: 'transportation', name: 'Airport Transfers', icon: 'car', image: '/images/service-transfers.webp', imageAlt: 'Vehicle loading luggage outside an airport terminal', description: 'Airport transfers to connect the different parts of your journey.', intro: 'Share your pickup, drop-off, travel date, and group size to enquire about airport transfers.', items: ['Airport transfers', 'Pickup and drop-off details'], form: 'Airport Transfers' },
  { id: 'sightseeing-activities', name: 'Sightseeing and Activities Tickets', icon: 'sun', image: '/images/dubai.webp', imageAlt: 'Dubai skyline and landmarks in daylight', description: 'Sightseeing activities and tickets for your trip.', intro: 'Tell us where you are travelling and which sightseeing activities you would like to explore.', items: ['Sightseeing activities', 'Activities tickets'], form: 'Sightseeing and Activities Tickets' },
  { id: 'corporate-group-travel', name: 'Corporate and Group Travel Services', icon: 'plane', image: '/images/service-corporate.webp', imageAlt: 'Business travelers walking together through an airport', description: 'Travel services for corporate clients and groups.', intro: 'Share your destination, dates, and group requirements to discuss corporate or group travel arrangements.', items: ['Corporate travel services', 'Group travel services'], form: 'Corporate and Group Travel Services' },
  { id: 'b2b-travel-solutions', name: 'B2B Travel Solutions', icon: 'compass', image: '/images/service-b2b.webp', imageAlt: 'Travel partners discussing itineraries around a table', description: 'Travel solutions for business-to-business enquiries.', intro: 'Contact TravRays to discuss B2B travel requirements and potential service arrangements.', items: ['B2B travel solutions', 'Business partner enquiries'], form: 'B2B Travel Solutions' },
]

export const hotels = [
  { name: 'The coastal retreat', location: 'Island destination', type: 'Sample resort', image: '/images/hotel.webp', alt: 'Tropical resort swimming pool surrounded by palms', description: 'An illustrative resort stay for long poolside afternoons and easy coastal access.', amenities: ['Pool', 'Restaurant', 'Garden setting'] },
  { name: 'A quiet countryside stay', location: 'Countryside destination', type: 'Sample hotel', image: '/images/bali.webp', alt: 'Lush hillside landscape inspiring a countryside stay', description: 'An illustrative stay surrounded by greenery, with space to slow down after a day out.', amenities: ['Breakfast options', 'Scenic surroundings', 'Family room requests'] },
]

export const testimonials = [
  { name: 'A family traveller', initials: 'FT', trip: 'Family holiday', quote: '“We loved having time for the little things. The trip felt like it was planned around us, with a lovely balance of exploring and slowing down.”' },
  { name: 'A couple of explorers', initials: 'CE', trip: 'A trip for two', quote: '“We came with a few ideas and a long wish list. It was wonderful to imagine a journey that made room for our favourite things.”' },
  { name: 'A curious wanderer', initials: 'CW', trip: 'A personal escape', quote: '“The best part was the pace. There was space for discovery, good food and those quiet moments that make a holiday feel special.”' },
]

export const gallery = [
  { src: '/images/thailand.webp', alt: 'Limestone cliffs beside a quiet turquoise bay', category: 'Destinations', title: 'A different point of view' },
  { src: '/images/kerala.webp', alt: 'Palms reflected in a calm Kerala backwater', category: 'Experiences', title: 'Life in the slow lane' },
  { src: '/images/hotel.webp', alt: 'Palm trees and a sunlit resort swimming pool', category: 'Stays', title: 'Stay a little longer' },
  { src: '/images/bali.webp', alt: 'Verdant rice terraces stretching across a hillside', category: 'Sightseeing', title: 'Follow the green' },
  { src: '/images/dubai.webp', alt: 'Dubai city architecture viewed from above', category: 'Sightseeing', title: 'New city, new stories' },
  { src: '/images/maldives.webp', alt: 'Overwater villas surrounded by blue water', category: 'Stays', title: 'Out of office' },
  { src: '/images/mountains.webp', alt: 'A vast mountain landscape in gentle light', category: 'Destinations', title: 'Room to breathe' },
  { src: '/images/friends.webp', alt: 'Travellers enjoying time together in the outdoors', category: 'Group tours', title: 'Better, together' },
]

export const sampleNotice = 'Sample travel ideas. Itineraries, inclusions and arrangements are tailored and confirmed during your enquiry. No live prices or availability are shown.'
