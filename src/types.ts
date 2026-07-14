export type PropertyType = 'Condo' | 'House' | 'Townhouse' | 'Villa' | 'Apartment' | 'Land' | 'Commercial'
export type ListingType = 'Rent' | 'Buy'

export type Property = {
  id: string
  title: string
  type: PropertyType
  listing: ListingType
  province: string
  district: string
  location: string
  price: number
  priceUnit?: string
  beds: number
  baths: number
  area: number
  floor?: number
  parking: number
  furnished: boolean
  petFriendly: boolean
  image: string
  images: string[]
  tag?: string
  featured?: boolean
  description: string
  facilities: string[]
  owner: { name: string; initials: string; avatar: string; verified: boolean; listings: number }
  createdAt: string
}

export type FilterState = {
  query: string
  listing: 'All' | ListingType
  type: 'All' | PropertyType
  province: string
  beds: string
  minPrice: string
  maxPrice: string
  sort: 'newest' | 'oldest' | 'low' | 'high'
}
