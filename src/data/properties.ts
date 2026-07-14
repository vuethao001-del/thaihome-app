import type { Property } from '../types'

// Development fallback only. Production reads the same shape from Firestore.
export const properties: Property[] = [
  {
    id: 'th-001', title: 'The Riverstone Residence', type: 'Condo', listing: 'Buy', province: 'Bangkok', district: 'Khlong San', location: 'Charoen Nakhon, Bangkok', price: 12800000, beds: 2, baths: 2, area: 86, floor: 22, parking: 1, furnished: true, petFriendly: false,
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85', images: ['https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85', 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=85', 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85'], tag: "Editor's pick", featured: true,
    description: 'A quiet, light-filled residence with river views, timeless materials, and a considered relationship between living spaces. Designed for slow mornings and easy evenings in one of Bangkok’s most connected neighbourhoods.', facilities: ['Swimming pool', 'Fitness studio', 'Sky lounge', '24-hour security', 'EV charging'], owner: { name: 'Sirin Chantarangsu', initials: 'SC', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80', verified: true, listings: 24 }, createdAt: '2026-07-11',
  },
  {
    id: 'th-002', title: 'Ari Garden House', type: 'House', listing: 'Rent', province: 'Bangkok', district: 'Phaya Thai', location: 'Ari Soi 4, Bangkok', price: 98000, priceUnit: '/ month', beds: 3, baths: 3, area: 240, floor: 2, parking: 2, furnished: true, petFriendly: true,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85', images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85', 'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1600&q=85'], tag: 'New this week', featured: true,
    description: 'An intimate garden home on a calm lane in Ari. The living room opens to a private courtyard, while three generous bedrooms make it a natural fit for families or a small creative team.', facilities: ['Private garden', 'Outdoor kitchen', 'Laundry room', 'Covered parking', 'Pet-friendly'], owner: { name: 'Narin Property Co.', initials: 'NP', avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80', verified: true, listings: 18 }, createdAt: '2026-07-10',
  },
  {
    id: 'th-003', title: 'Mali House on the Hill', type: 'Villa', listing: 'Rent', province: 'Chiang Mai', district: 'Mueang Chiang Mai', location: 'Mae Hia, Chiang Mai', price: 145000, priceUnit: '/ month', beds: 4, baths: 4, area: 318, floor: 2, parking: 2, furnished: true, petFriendly: true,
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85', images: ['https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=85', 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=85'], tag: 'Long stay',
    description: 'A modern Lanna-inspired villa framed by mountain air and mature trees. High ceilings, handmade tile, and a generous pool terrace create a home that feels both grounded and expansive.', facilities: ['Private pool', 'Mountain view', 'Maid room', 'Solar panels', 'Gated community'], owner: { name: 'Pimpa Living', initials: 'PL', avatar: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=200&q=80', verified: true, listings: 31 }, createdAt: '2026-07-08',
  },
  {
    id: 'th-004', title: 'The Palm Courtyard', type: 'Townhouse', listing: 'Buy', province: 'Phuket', district: 'Mueang Phuket', location: 'Rawai, Phuket', price: 15900000, beds: 3, baths: 3, area: 198, floor: 2, parking: 1, furnished: true, petFriendly: false,
    image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85', images: ['https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=85'], tag: 'Move-in ready',
    description: 'A warm, low-maintenance townhouse minutes from Rawai’s beaches and everyday conveniences. A private courtyard brings the outdoors into the centre of the plan.', facilities: ['Courtyard', 'Shared pool', 'Gym', 'Smart entry', 'Beach shuttle'], owner: { name: 'Andaman Homes', initials: 'AH', avatar: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=200&q=80', verified: true, listings: 12 }, createdAt: '2026-07-05',
  },
  {
    id: 'th-005', title: 'Sathorn Atelier', type: 'Apartment', listing: 'Rent', province: 'Bangkok', district: 'Sathon', location: 'Soi Suan Phlu, Bangkok', price: 65000, priceUnit: '/ month', beds: 1, baths: 1, area: 72, floor: 12, parking: 1, furnished: true, petFriendly: false,
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85', images: ['https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85'], tag: 'Best value',
    description: 'An artful one-bedroom apartment with a gallery-like sense of calm. A rare balance of privacy, natural light, and proximity to the best of central Bangkok.', facilities: ['Rooftop garden', 'Co-working lounge', 'Concierge', 'Bike storage'], owner: { name: 'Sirin Chantarangsu', initials: 'SC', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80', verified: true, listings: 24 }, createdAt: '2026-07-02',
  },
  {
    id: 'th-006', title: 'Bang Tao Land Parcel', type: 'Land', listing: 'Buy', province: 'Phuket', district: 'Thalang', location: 'Bang Tao, Phuket', price: 22400000, beds: 0, baths: 0, area: 640, parking: 0, furnished: false, petFriendly: false,
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85', images: ['https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=85'], tag: 'Rare find',
    description: 'A level, build-ready parcel in a fast-growing pocket of Bang Tao. Surrounded by established homes and a short drive from the coast.', facilities: ['Chanote title', 'Road access', 'Electricity on site'], owner: { name: 'Andaman Homes', initials: 'AH', avatar: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=200&q=85', verified: true, listings: 12 }, createdAt: '2026-06-28',
  },
]
