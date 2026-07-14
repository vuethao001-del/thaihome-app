import { collection, getDocs, limit, orderBy, query, where } from 'firebase/firestore'
import { db, firebaseReady } from './firebase'
import type { FilterState, Property } from '../types'
import { properties as localProperties } from '../data/properties'

export async function fetchProperties(filters: FilterState): Promise<Property[]> {
  if (!firebaseReady) return filterLocalProperties(filters)
  const constraints = [where('status', '==', 'published'), orderBy('createdAt', 'desc'), limit(24)]
  const snapshot = await getDocs(query(collection(db, 'properties'), ...constraints))
  return filterLocalProperties({ ...filters, query: '' }, snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Property)))
}

function filterLocalProperties(filters: FilterState, source = localProperties) {
  return source.filter((property) => {
    const haystack = `${property.title} ${property.location} ${property.province} ${property.district}`.toLowerCase()
    return (!filters.query || haystack.includes(filters.query.toLowerCase())) && (filters.listing === 'All' || property.listing === filters.listing) && (filters.type === 'All' || property.type === filters.type) && (!filters.province || property.province === filters.province) && (!filters.beds || property.beds >= Number(filters.beds)) && (!filters.minPrice || property.price >= Number(filters.minPrice)) && (!filters.maxPrice || property.price <= Number(filters.maxPrice))
  }).sort((a, b) => filters.sort === 'low' ? a.price - b.price : filters.sort === 'high' ? b.price - a.price : filters.sort === 'oldest' ? a.createdAt.localeCompare(b.createdAt) : b.createdAt.localeCompare(a.createdAt))
}
