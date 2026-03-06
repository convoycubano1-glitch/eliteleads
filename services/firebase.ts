import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, doc, getDoc, updateDoc, query, where, getDocs, serverTimestamp, Timestamp } from 'firebase/firestore';
import { getAnalytics } from 'firebase/analytics';
import { LeadFormData } from '../types';
import { LeadTracking, LeadStatus, EmailRecord, TimelineEvent, STATUS_CONFIG, EMAIL_SEQUENCE_CONFIG } from '../types/tracking';

// Firebase configuration from environment variables
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

// Initialize Analytics (only in browser)
let analytics = null;
if (typeof window !== 'undefined') {
  analytics = getAnalytics(app);
}

export { analytics };

// Lead document interface for Firestore
export interface LeadDocument extends LeadFormData {
  createdAt: Timestamp;
  status: 'new' | 'contacted' | 'qualified' | 'converted' | 'lost';
  source: string;
  userAgent?: string;
  ipAddress?: string;
}

// Save lead to Firestore
export const saveLead = async (leadData: LeadFormData): Promise<string> => {
  try {
    const leadsCollection = collection(db, 'leads');
    
    const leadDocument = {
      ...leadData,
      createdAt: serverTimestamp(),
      status: 'new',
      source: window.location.pathname,
      userAgent: navigator.userAgent,
    };

    const docRef = await addDoc(leadsCollection, leadDocument);
    console.log('Lead saved successfully with ID:', docRef.id);
    return docRef.id;
  } catch (error) {
    console.error('Error saving lead:', error);
    throw error;
  }
};

// Save contact form submission
export const saveContactSubmission = async (data: {
  name: string;
  email: string;
  message: string;
  subject?: string;
}): Promise<string> => {
  try {
    const contactCollection = collection(db, 'contact_submissions');
    
    const contactDocument = {
      ...data,
      createdAt: serverTimestamp(),
      status: 'unread',
      source: window.location.pathname,
    };

    const docRef = await addDoc(contactCollection, contactDocument);
    console.log('Contact submission saved with ID:', docRef.id);
    return docRef.id;
  } catch (error) {
    console.error('Error saving contact submission:', error);
    throw error;
  }
};

// Generate a unique tracking ID
const generateTrackingId = (): string => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = 'RL-';
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

// Save lead with tracking support
export const saveLeadWithTracking = async (leadData: LeadFormData): Promise<{ docId: string; trackingId: string }> => {
  try {
    const leadsCollection = collection(db, 'leads');
    const trackingId = generateTrackingId();
    const now = new Date();
    
    // Initialize email sequence with scheduled times
    const emailSequence: EmailRecord[] = EMAIL_SEQUENCE_CONFIG.map(config => {
      const record: EmailRecord = {
        type: config.type,
        sent: config.type === 'welcome',
        scheduledAt: new Date(now.getTime() + config.delay * 60 * 60 * 1000)
      };
      // Only add sentAt if it's the welcome email
      if (config.type === 'welcome') {
        record.sentAt = now;
      }
      return record;
    });
    
    // Initialize timeline with first step completed
    const timeline: TimelineEvent[] = [
      {
        step: 'received' as LeadStatus,
        title: 'Lead Received',
        description: 'Your information has been received',
        completedAt: now
      }
    ];
    
    const leadDocument = {
      ...leadData,
      trackingId,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      status: 'received' as LeadStatus,
      source: window.location.pathname,
      userAgent: navigator.userAgent,
      emailSequence,
      timeline,
    };

    const docRef = await addDoc(leadsCollection, leadDocument);
    console.log('Lead saved with tracking ID:', trackingId);
    return { docId: docRef.id, trackingId };
  } catch (error) {
    console.error('Error saving lead with tracking:', error);
    throw error;
  }
};

// Get lead by tracking ID
export const getLeadByTrackingId = async (trackingId: string): Promise<LeadTracking | null> => {
  try {
    const leadsCollection = collection(db, 'leads');
    const q = query(leadsCollection, where('trackingId', '==', trackingId));
    const querySnapshot = await getDocs(q);
    
    if (querySnapshot.empty) {
      return null;
    }
    
    const doc = querySnapshot.docs[0];
    const data = doc.data();
    
    // Convert Firestore timestamps to Date objects
    const lead: LeadTracking = {
      id: doc.id,
      name: data.name,
      email: data.email,
      phone: data.phone,
      company: data.company,
      industry: data.industry,
      status: data.status || 'received',
      createdAt: data.createdAt?.toDate() || new Date(),
      updatedAt: data.updatedAt?.toDate() || new Date(),
      emailSequence: (data.emailSequence || []).map((e: any) => ({
        ...e,
        sentAt: e.sentAt?.toDate ? e.sentAt.toDate() : e.sentAt,
        scheduledAt: e.scheduledAt?.toDate ? e.scheduledAt.toDate() : e.scheduledAt,
        openedAt: e.openedAt?.toDate ? e.openedAt.toDate() : e.openedAt,
        clickedAt: e.clickedAt?.toDate ? e.clickedAt.toDate() : e.clickedAt,
      })),
      timeline: (data.timeline || []).map((t: any) => ({
        ...t,
        completedAt: t.completedAt?.toDate ? t.completedAt.toDate() : t.completedAt,
        estimatedAt: t.estimatedAt?.toDate ? t.estimatedAt.toDate() : t.estimatedAt,
      })),
      assignedTo: data.assignedTo,
      notes: data.notes,
      aiStrategy: data.aiStrategy,
    };
    
    return lead;
  } catch (error) {
    console.error('Error fetching lead by tracking ID:', error);
    throw error;
  }
};

// Update lead status
export const updateLeadStatus = async (
  trackingId: string, 
  newStatus: LeadStatus,
  notes?: string
): Promise<boolean> => {
  try {
    const leadsCollection = collection(db, 'leads');
    const q = query(leadsCollection, where('trackingId', '==', trackingId));
    const querySnapshot = await getDocs(q);
    
    if (querySnapshot.empty) {
      return false;
    }
    
    const leadDoc = querySnapshot.docs[0];
    const leadRef = doc(db, 'leads', leadDoc.id);
    const currentData = leadDoc.data();
    
    // Add new timeline event
    const timeline = currentData.timeline || [];
    const statusConfig = STATUS_CONFIG.find(s => s.id === newStatus);
    
    timeline.push({
      step: newStatus,
      title: statusConfig?.label || newStatus,
      description: statusConfig?.description || '',
      completedAt: new Date()
    });
    
    // Add note if provided
    const existingNotes = currentData.notes || [];
    if (notes) {
      existingNotes.push(`[${new Date().toISOString()}] ${notes}`);
    }
    
    await updateDoc(leadRef, {
      status: newStatus,
      updatedAt: serverTimestamp(),
      timeline,
      notes: existingNotes
    });
    
    console.log('Lead status updated to:', newStatus);
    return true;
  } catch (error) {
    console.error('Error updating lead status:', error);
    throw error;
  }
};

// Mark email as sent
export const markEmailSent = async (
  trackingId: string,
  emailType: string
): Promise<boolean> => {
  try {
    const leadsCollection = collection(db, 'leads');
    const q = query(leadsCollection, where('trackingId', '==', trackingId));
    const querySnapshot = await getDocs(q);
    
    if (querySnapshot.empty) {
      return false;
    }
    
    const leadDoc = querySnapshot.docs[0];
    const leadRef = doc(db, 'leads', leadDoc.id);
    const currentData = leadDoc.data();
    
    const emailSequence = currentData.emailSequence || [];
    const emailIndex = emailSequence.findIndex((e: any) => e.type === emailType);
    
    if (emailIndex !== -1) {
      emailSequence[emailIndex] = {
        ...emailSequence[emailIndex],
        sent: true,
        sentAt: new Date()
      };
      
      await updateDoc(leadRef, {
        emailSequence,
        updatedAt: serverTimestamp()
      });
      
      console.log('Email marked as sent:', emailType);
      return true;
    }
    
    return false;
  } catch (error) {
    console.error('Error marking email as sent:', error);
    throw error;
  }
};

// Save AI strategy to lead
export const saveAIStrategy = async (
  trackingId: string,
  strategy: string
): Promise<boolean> => {
  try {
    const leadsCollection = collection(db, 'leads');
    const q = query(leadsCollection, where('trackingId', '==', trackingId));
    const querySnapshot = await getDocs(q);
    
    if (querySnapshot.empty) {
      return false;
    }
    
    const leadDoc = querySnapshot.docs[0];
    const leadRef = doc(db, 'leads', leadDoc.id);
    
    await updateDoc(leadRef, {
      aiStrategy: strategy,
      updatedAt: serverTimestamp()
    });
    
    console.log('AI strategy saved for lead');
    return true;
  } catch (error) {
    console.error('Error saving AI strategy:', error);
    throw error;
  }
};

export default app;
