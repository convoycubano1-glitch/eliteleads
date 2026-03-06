import { loadStripe, Stripe } from '@stripe/stripe-js';

// Initialize Stripe with publishable key
let stripePromise: Promise<Stripe | null>;

export const getStripe = () => {
  if (!stripePromise) {
    stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);
  }
  return stripePromise;
};

// Plan configurations with Stripe Price IDs
// You need to create these products/prices in your Stripe Dashboard
export const PLANS = {
  starter: {
    name: 'Starter',
    priceId: 'price_starter', // Replace with actual Stripe Price ID
    price: 997,
    description: 'Perfect for small contractors just starting with lead generation',
    features: [
      'Up to 15 exclusive leads/month',
      'Basic CRM integration',
      'Email support',
      'Lead delivery via SMS & email',
      'Monthly performance report',
      'Single service area'
    ]
  },
  professional: {
    name: 'Professional',
    priceId: 'price_professional', // Replace with actual Stripe Price ID
    price: 2497,
    description: 'Ideal for established contractors looking to scale',
    features: [
      'Up to 40 exclusive leads/month',
      'Phone pre-qualified leads',
      'Advanced CRM integration',
      'Dedicated account manager',
      'Weekly strategy calls',
      'Priority lead delivery',
      'Up to 3 service areas',
      'Real-time analytics dashboard'
    ],
    popular: true
  },
  enterprise: {
    name: 'Enterprise',
    priceId: 'price_enterprise', // Replace with actual Stripe Price ID
    price: null, // Custom pricing
    description: 'For large contractors dominating their markets',
    features: [
      'Unlimited exclusive leads',
      'Multi-phone verification',
      'White-label lead forms',
      'Custom landing pages',
      'API access',
      'Multiple service areas',
      '24/7 priority support',
      'Executive strategy sessions',
      'Competitor analysis reports',
      'Custom integrations'
    ]
  }
};

export interface CheckoutSessionData {
  planId: string;
  customerEmail: string;
  customerName: string;
  companyName: string;
}

// Create checkout session - this would typically call your backend
export const createCheckoutSession = async (data: CheckoutSessionData): Promise<string> => {
  const stripe = await getStripe();
  
  if (!stripe) {
    throw new Error('Stripe failed to load');
  }

  // For a real implementation, you would call your backend API here
  // which would create a Checkout Session using the Stripe secret key
  // and return the session ID
  
  // Example backend call:
  // const response = await fetch('/api/create-checkout-session', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(data)
  // });
  // const session = await response.json();
  // return session.id;
  
  // For now, we'll use Stripe's Payment Links or redirect to a payment page
  console.log('Creating checkout session for:', data);
  
  return 'session_placeholder';
};

// Redirect to Stripe Checkout
export const redirectToCheckout = async (sessionId: string): Promise<void> => {
  const stripe = await getStripe();
  
  if (!stripe) {
    throw new Error('Stripe failed to load');
  }
  
  // Use the newer checkout.sessions.redirect pattern
  // In a real implementation, you would use stripe.checkout.sessions.create on the backend
  // and then redirect the client
  console.log('Redirecting to checkout with session:', sessionId);
  
  // For frontend-only, we'll show a message
  // In production, this would redirect to Stripe's hosted checkout page
  alert('Stripe Checkout would open here. Implement backend session creation for full functionality.');
};

// Create a payment intent for one-time payments
export const handlePayment = async (planKey: 'starter' | 'professional' | 'enterprise', customerInfo: {
  email: string;
  name: string;
  company: string;
}): Promise<void> => {
  const plan = PLANS[planKey];
  
  if (planKey === 'enterprise') {
    // For enterprise, redirect to contact form
    window.location.href = '/#capture-form';
    return;
  }
  
  try {
    const sessionData: CheckoutSessionData = {
      planId: plan.priceId,
      customerEmail: customerInfo.email,
      customerName: customerInfo.name,
      companyName: customerInfo.company
    };
    
    const sessionId = await createCheckoutSession(sessionData);
    await redirectToCheckout(sessionId);
  } catch (error) {
    console.error('Payment error:', error);
    throw error;
  }
};

export default getStripe;
