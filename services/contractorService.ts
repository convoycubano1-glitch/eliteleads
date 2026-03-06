// Firebase service for contractor landing pages
import { 
  collection, 
  addDoc, 
  doc, 
  getDoc, 
  getDocs,
  updateDoc, 
  query, 
  where,
  orderBy,
  increment,
  Timestamp,
  serverTimestamp
} from 'firebase/firestore';
import { db } from './firebase';
import { ContractorProfile, ContractorLead, Industry } from '../types';

// Generate URL-friendly slug from business name
export const generateSlug = (businessName: string): string => {
  return businessName
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '') // Remove special chars
    .replace(/\s+/g, '-')          // Replace spaces with hyphens
    .replace(/-+/g, '-')           // Replace multiple hyphens with single
    .trim();
};

// Check if slug is available
export const isSlugAvailable = async (slug: string): Promise<boolean> => {
  try {
    const q = query(collection(db, 'contractors'), where('slug', '==', slug));
    const snapshot = await getDocs(q);
    return snapshot.empty;
  } catch (error) {
    console.error('Error checking slug:', error);
    return false;
  }
};

// Get unique slug (adds number if taken)
export const getUniqueSlug = async (businessName: string): Promise<string> => {
  let baseSlug = generateSlug(businessName);
  let slug = baseSlug;
  let counter = 1;
  
  while (!(await isSlugAvailable(slug))) {
    slug = `${baseSlug}-${counter}`;
    counter++;
  }
  
  return slug;
};

// Create new contractor profile
export const createContractor = async (
  profile: Omit<ContractorProfile, 'id' | 'slug' | 'createdAt' | 'updatedAt' | 'leadCount' | 'viewCount'>
): Promise<{ success: boolean; slug?: string; error?: string }> => {
  try {
    console.log('Creating contractor:', profile.businessName);
    const slug = await getUniqueSlug(profile.businessName);
    console.log('Generated slug:', slug);
    
    // Build data object, excluding undefined values
    const contractorData: Record<string, unknown> = {
      businessName: profile.businessName,
      ownerName: profile.ownerName,
      email: profile.email,
      phone: profile.phone,
      niche: profile.niche,
      city: profile.city,
      state: profile.state,
      serviceArea: profile.serviceArea,
      tagline: profile.tagline,
      description: profile.description,
      primaryColor: profile.primaryColor,
      services: profile.services,
      yearsInBusiness: profile.yearsInBusiness,
      isInsured: profile.isInsured,
      isBonded: profile.isBonded,
      showCalculator: profile.showCalculator,
      showWhatsApp: profile.showWhatsApp,
      showFAQ: profile.showFAQ ?? true,
      showGallery: profile.showGallery ?? false,
      showTestimonials: profile.showTestimonials ?? true,
      showVideo: profile.showVideo ?? false,
      showBadges: profile.showBadges ?? false,
      showServiceAreas: profile.showServiceAreas ?? false,
      offerFinancing: profile.offerFinancing ?? false,
      showUrgency: profile.showUrgency ?? false,
      isActive: true,
      isPremium: false,
      slug,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      leadCount: 0,
      viewCount: 0
    };
    
    // Only add optional fields if they have values
    if (profile.licenseNumber) contractorData.licenseNumber = profile.licenseNumber;
    if (profile.website) contractorData.website = profile.website;
    if (profile.calendlyUrl) contractorData.calendlyUrl = profile.calendlyUrl;
    if (profile.whatsappNumber) contractorData.whatsappNumber = profile.whatsappNumber;
    if (profile.logoUrl) contractorData.logoUrl = profile.logoUrl;
    if (profile.facebookUrl) contractorData.facebookUrl = profile.facebookUrl;
    if (profile.instagramUrl) contractorData.instagramUrl = profile.instagramUrl;
    if (profile.googleBusinessUrl) contractorData.googleBusinessUrl = profile.googleBusinessUrl;
    
    // New optional fields
    if (profile.faqs && profile.faqs.length > 0) contractorData.faqs = profile.faqs;
    if (profile.testimonials && profile.testimonials.length > 0) contractorData.testimonials = profile.testimonials;
    if (profile.galleryImages && profile.galleryImages.length > 0) contractorData.galleryImages = profile.galleryImages;
    if (profile.videoUrl) contractorData.videoUrl = profile.videoUrl;
    if (profile.badges && profile.badges.length > 0) contractorData.badges = profile.badges;
    if (profile.financingText) contractorData.financingText = profile.financingText;
    if (profile.urgencyText) contractorData.urgencyText = profile.urgencyText;
    if (profile.spotsAvailable) contractorData.spotsAvailable = profile.spotsAvailable;
    if (profile.serviceCities && profile.serviceCities.length > 0) contractorData.serviceCities = profile.serviceCities;
    
    console.log('Saving to Firebase...');
    const docRef = await addDoc(collection(db, 'contractors'), contractorData);
    console.log('Saved! Doc ID:', docRef.id);
    
    return { success: true, slug };
  } catch (error) {
    console.error('Error creating contractor:', error);
    return { success: false, error: 'Failed to create profile' };
  }
};

// Get contractor by slug
export const getContractorBySlug = async (slug: string): Promise<ContractorProfile | null> => {
  try {
    const q = query(collection(db, 'contractors'), where('slug', '==', slug), where('isActive', '==', true));
    const snapshot = await getDocs(q);
    
    if (snapshot.empty) {
      return null;
    }
    
    const doc = snapshot.docs[0];
    return { id: doc.id, ...doc.data() } as ContractorProfile;
  } catch (error) {
    console.error('Error getting contractor:', error);
    return null;
  }
};

// Increment view count
export const incrementViewCount = async (contractorId: string): Promise<void> => {
  try {
    const docRef = doc(db, 'contractors', contractorId);
    await updateDoc(docRef, {
      viewCount: increment(1)
    });
  } catch (error) {
    console.error('Error incrementing view count:', error);
  }
};

// Submit lead for a contractor
export const submitContractorLead = async (
  lead: Omit<ContractorLead, 'id' | 'createdAt' | 'status'>
): Promise<{ success: boolean; leadId?: string; error?: string }> => {
  try {
    const leadData = {
      ...lead,
      createdAt: serverTimestamp(),
      status: 'new'
    };
    
    // Add lead to leads collection
    const leadRef = await addDoc(collection(db, 'contractor_leads'), leadData);
    
    // Increment contractor's lead count
    const q = query(collection(db, 'contractors'), where('slug', '==', lead.contractorSlug));
    const snapshot = await getDocs(q);
    
    if (!snapshot.empty) {
      const contractorDoc = snapshot.docs[0];
      await updateDoc(doc(db, 'contractors', contractorDoc.id), {
        leadCount: increment(1)
      });
    }
    
    return { success: true, leadId: leadRef.id };
  } catch (error) {
    console.error('Error submitting lead:', error);
    return { success: false, error: 'Failed to submit lead' };
  }
};

// Get leads for a contractor (for dashboard)
export const getContractorLeads = async (contractorSlug: string): Promise<ContractorLead[]> => {
  try {
    const q = query(
      collection(db, 'contractor_leads'),
      where('contractorSlug', '==', contractorSlug),
      orderBy('createdAt', 'desc')
    );
    const snapshot = await getDocs(q);
    
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate() || new Date()
    })) as ContractorLead[];
  } catch (error) {
    console.error('Error getting leads:', error);
    return [];
  }
};

// Update lead status
export const updateLeadStatus = async (
  leadId: string, 
  status: ContractorLead['status'],
  notes?: string
): Promise<boolean> => {
  try {
    const docRef = doc(db, 'contractor_leads', leadId);
    const updateData: any = { status };
    if (notes) updateData.notes = notes;
    
    await updateDoc(docRef, updateData);
    return true;
  } catch (error) {
    console.error('Error updating lead status:', error);
    return false;
  }
};

// Get contractor stats
export const getContractorStats = async (contractorSlug: string): Promise<{
  totalLeads: number;
  newLeads: number;
  conversionRate: number;
  viewCount: number;
}> => {
  try {
    const contractor = await getContractorBySlug(contractorSlug);
    const leads = await getContractorLeads(contractorSlug);
    
    const newLeads = leads.filter(l => l.status === 'new').length;
    const wonLeads = leads.filter(l => l.status === 'won').length;
    const conversionRate = leads.length > 0 ? (wonLeads / leads.length) * 100 : 0;
    
    return {
      totalLeads: leads.length,
      newLeads,
      conversionRate,
      viewCount: contractor?.viewCount || 0
    };
  } catch (error) {
    console.error('Error getting stats:', error);
    return { totalLeads: 0, newLeads: 0, conversionRate: 0, viewCount: 0 };
  }
};

// Send notification email when new lead comes in
export const sendLeadNotification = async (
  contractor: ContractorProfile,
  lead: ContractorLead
): Promise<boolean> => {
  try {
    console.log('📧 Sending lead notification to contractor:', contractor.email);
    console.log('📧 Lead info:', lead.name, lead.email, lead.phone);
    
    const requestBody = {
      type: 'contractor-lead',
      contractor: {
        businessName: contractor.businessName,
        email: contractor.email,
        phone: contractor.phone
      },
      lead: {
        name: lead.name,
        email: lead.email,
        phone: lead.phone,
        projectType: lead.projectType,
        projectDescription: lead.projectDescription,
        estimatedBudget: lead.estimatedBudget,
        preferredContactMethod: lead.preferredContactMethod
      }
    };
    
    console.log('📧 Request body:', JSON.stringify(requestBody, null, 2));
    
    const response = await fetch('/api/send-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(requestBody)
    });
    
    console.log('📧 Response status:', response.status);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('📧 Lead notification error:', errorText);
    }
    
    const result = await response.json();
    console.log('📧 Notification result:', result);
    
    return response.ok;
  } catch (error) {
    console.error('📧 Error sending notification:', error);
    return false;
  }
};
