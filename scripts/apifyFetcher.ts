// Apify Data Fetcher - Fetches business data from Google Maps dataset
import axios from 'axios';

const APIFY_API_KEY = process.env.APIFY_API_KEY || '';
const DATASET_ID = process.env.APIFY_DATASET_ID || '';

export interface BusinessContact {
  name: string;
  email: string;
  phone?: string;
  website?: string;
  address?: string;
  city?: string;
  state?: string;
  category?: string;
  rating?: number;
  reviewCount?: number;
  placeId?: string;
}

export interface ApifyDatasetItem {
  title?: string;
  name?: string;
  email?: string;
  emails?: string[];
  phone?: string;
  phones?: string[];
  website?: string;
  url?: string;
  address?: string;
  city?: string;
  state?: string;
  categoryName?: string;
  categories?: string[];
  totalScore?: number;
  reviewsCount?: number;
  placeId?: string;
}

// Fetch data from Apify dataset
export async function fetchApifyDataset(limit: number = 100, offset: number = 0): Promise<BusinessContact[]> {
  try {
    const url = `https://api.apify.com/v2/datasets/${DATASET_ID}/items?token=${APIFY_API_KEY}&limit=${limit}&offset=${offset}&format=json`;
    
    console.log(`📊 Fetching ${limit} items from Apify dataset (offset: ${offset})...`);
    
    const response = await axios.get<ApifyDatasetItem[]>(url);
    const items = response.data;
    
    console.log(`✅ Fetched ${items.length} items from Apify`);
    
    // Transform and filter data
    const contacts: BusinessContact[] = items
      .map(item => {
        // Extract email - could be in 'email' or 'emails' array
        let email = item.email;
        if (!email && item.emails && item.emails.length > 0) {
          email = item.emails[0];
        }
        
        // Extract phone
        let phone = item.phone;
        if (!phone && item.phones && item.phones.length > 0) {
          phone = item.phones[0];
        }
        
        // Extract category
        let category = item.categoryName;
        if (!category && item.categories && item.categories.length > 0) {
          category = item.categories[0];
        }
        
        return {
          name: item.title || item.name || 'Business Owner',
          email: email || '',
          phone: phone,
          website: item.website || item.url,
          address: item.address,
          city: item.city,
          state: item.state,
          category: category,
          rating: item.totalScore,
          reviewCount: item.reviewsCount,
          placeId: item.placeId
        };
      })
      .filter(contact => {
        // Only include contacts with valid emails
        if (!contact.email) return false;
        if (!contact.email.includes('@')) return false;
        if (contact.email.includes('example.com')) return false;
        return true;
      });
    
    console.log(`📧 Found ${contacts.length} contacts with valid emails`);
    
    return contacts;
  } catch (error) {
    console.error('❌ Error fetching Apify dataset:', error);
    throw error;
  }
}

// Get dataset info
export async function getDatasetInfo(): Promise<{ itemCount: number; cleanItemCount: number }> {
  try {
    const url = `https://api.apify.com/v2/datasets/${DATASET_ID}?token=${APIFY_API_KEY}`;
    const response = await axios.get(url);
    
    return {
      itemCount: response.data.data.itemCount || 0,
      cleanItemCount: response.data.data.cleanItemCount || 0
    };
  } catch (error) {
    console.error('❌ Error getting dataset info:', error);
    throw error;
  }
}

// Fetch all contacts with pagination
export async function fetchAllContacts(maxContacts: number = 1000): Promise<BusinessContact[]> {
  const allContacts: BusinessContact[] = [];
  let offset = 0;
  const batchSize = 100;
  
  while (allContacts.length < maxContacts) {
    const batch = await fetchApifyDataset(batchSize, offset);
    
    if (batch.length === 0) break;
    
    allContacts.push(...batch);
    offset += batchSize;
    
    // Small delay to avoid rate limiting
    await new Promise(resolve => setTimeout(resolve, 500));
  }
  
  return allContacts.slice(0, maxContacts);
}

export default {
  fetchApifyDataset,
  getDatasetInfo,
  fetchAllContacts
};
