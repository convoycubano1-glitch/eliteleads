// Content Generation Service - Generates realistic content for landing pages
import { faker } from '@faker-js/faker';
import { Industry } from '../types';

// Unsplash image URLs by niche (free, no API key needed)
const NICHE_IMAGES: Record<Industry, { gallery: string[]; hero: string }> = {
  [Industry.ROOFING]: {
    hero: 'https://images.unsplash.com/photo-1632759145351-1d592919f522?w=1920&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80',
      'https://images.unsplash.com/photo-1513584684374-8bab748fbf90?w=800&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80',
    ]
  },
  [Industry.POOLS]: {
    hero: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=1920&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1572331165267-854da2b021d1?w=800&q=80',
      'https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?w=800&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
      'https://images.unsplash.com/photo-1601918774946-25832a4be0d6?w=800&q=80',
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80',
    ]
  },
  [Industry.SOLAR]: {
    hero: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1920&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=800&q=80',
      'https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?w=800&q=80',
      'https://images.unsplash.com/photo-1558449028-b53a39d100fc?w=800&q=80',
      'https://images.unsplash.com/photo-1548337138-e87d889cc369?w=800&q=80',
      'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80',
      'https://images.unsplash.com/photo-1616628188859-7a11abb6fcc9?w=800&q=80',
    ]
  },
  [Industry.HVAC]: {
    hero: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=1920&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1631545806609-65a46f6e3de0?w=800&q=80',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
      'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80',
    ]
  },
  [Industry.CONSTRUCTION]: {
    hero: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80',
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
    ]
  },
  [Industry.LANDSCAPING]: {
    hero: 'https://images.unsplash.com/photo-1558904541-efa843a96f01?w=1920&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1584738766473-61c083514bf4?w=800&q=80',
      'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
    ]
  },
  [Industry.REMODELING]: {
    hero: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=800&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    ]
  },
};

// Project types by niche for testimonials
const PROJECT_TYPES: Record<Industry, string[]> = {
  [Industry.ROOFING]: ['Roof Replacement', 'Shingle Repair', 'Storm Damage Repair', 'Gutter Installation', 'Roof Inspection', 'Metal Roofing'],
  [Industry.POOLS]: ['Inground Pool', 'Pool Renovation', 'Hot Tub Installation', 'Pool Resurfacing', 'Pool Cleaning', 'Pool Equipment'],
  [Industry.SOLAR]: ['Solar Panel Installation', 'Battery Storage', 'Solar Roof', 'System Upgrade', 'Maintenance', 'Commercial Solar'],
  [Industry.HVAC]: ['AC Installation', 'Heating Repair', 'Duct Cleaning', 'HVAC Maintenance', 'Heat Pump', 'Mini Split System'],
  [Industry.CONSTRUCTION]: ['Home Addition', 'Room Build', 'Garage Construction', 'Foundation Work', 'Framing', 'Custom Build'],
  [Industry.LANDSCAPING]: ['Lawn Installation', 'Garden Design', 'Patio & Hardscape', 'Tree Service', 'Irrigation System', 'Outdoor Lighting'],
  [Industry.REMODELING]: ['Kitchen Remodel', 'Bathroom Remodel', 'Basement Finishing', 'Home Office', 'Whole Home Renovation', 'Flooring'],
};

// Review templates for variety
const REVIEW_TEMPLATES = [
  "Absolutely fantastic experience with {company}! {specific}. Would highly recommend to anyone.",
  "{specific}. The team at {company} went above and beyond. Five stars all the way!",
  "We couldn't be happier with our {project}. {company} delivered exactly what they promised.",
  "Professional, punctual, and the quality is outstanding. {specific}. Thank you {company}!",
  "From start to finish, {company} exceeded our expectations. {specific}.",
  "Best decision we made was choosing {company}. {specific}. Already recommended to neighbors!",
  "Incredible work on our {project}! {specific}. The team was respectful and cleaned up everything.",
  "{company} transformed our home. {specific}. Worth every penny!",
];

const SPECIFIC_COMPLIMENTS: Record<Industry, string[]> = {
  [Industry.ROOFING]: [
    'The crew finished in just 2 days and the roof looks amazing',
    'They handled our insurance claim seamlessly',
    'The attention to detail on the flashing and ventilation was impressive',
    'No mess left behind, very professional cleanup',
    'Great communication throughout the entire project',
  ],
  [Industry.POOLS]: [
    'Our backyard is now a tropical paradise',
    'The pool design exceeded our wildest dreams',
    'Crystal clear water from day one',
    'They finished right before summer, perfect timing',
    'The whole family is in the pool every day now',
  ],
  [Industry.SOLAR]: [
    'Our electric bill dropped by 80% the first month',
    'The installation was quick and professional',
    'They handled all the permits and paperwork',
    'Already seeing great savings on our energy bills',
    'The system monitoring app is incredibly easy to use',
  ],
  [Industry.HVAC]: [
    'The house cools down in minutes now',
    'So quiet we barely know it\'s running',
    'They came same-day for our emergency',
    'Energy efficient and our bills went down',
    'Great maintenance plan included',
  ],
  [Industry.CONSTRUCTION]: [
    'The craftsmanship is exceptional',
    'They stayed on budget and on schedule',
    'Our new addition looks like it was always part of the house',
    'Clean worksite every day',
    'Great communication and project updates',
  ],
  [Industry.LANDSCAPING]: [
    'Our yard is the envy of the neighborhood',
    'The design perfectly matched our vision',
    'Low maintenance and beautiful year-round',
    'They even helped us choose the right plants for our climate',
    'The irrigation system works flawlessly',
  ],
  [Industry.REMODELING]: [
    'Our kitchen looks like it belongs in a magazine',
    'They maximized every inch of space',
    'The tile work is absolutely perfect',
    'They finished ahead of schedule',
    'Love the modern updates while keeping the home\'s character',
  ],
};

export interface GeneratedTestimonial {
  id: string;
  customerName: string;
  rating: number;
  review: string;
  projectType: string;
  date: string;
  location?: string;
  avatarUrl?: string;
}

export interface GeneratedContent {
  tagline: string;
  description: string;
  faqs: { question: string; answer: string }[];
  testimonials: GeneratedTestimonial[];
  galleryImages: string[];
  heroImage: string;
  urgencyText: string;
  financingText: string;
}

// Generate a realistic customer name
const generateCustomerName = (): string => {
  const firstName = faker.person.firstName();
  const lastInitial = faker.person.lastName().charAt(0);
  return `${firstName} ${lastInitial}.`;
};

// Generate a realistic testimonial
const generateTestimonial = (
  niche: Industry,
  businessName: string,
  index: number
): GeneratedTestimonial => {
  const projectTypes = PROJECT_TYPES[niche];
  const projectType = projectTypes[index % projectTypes.length];
  const specifics = SPECIFIC_COMPLIMENTS[niche];
  const specific = specifics[Math.floor(Math.random() * specifics.length)];
  
  const template = REVIEW_TEMPLATES[index % REVIEW_TEMPLATES.length];
  const review = template
    .replace(/{company}/g, businessName)
    .replace(/{project}/g, projectType.toLowerCase())
    .replace(/{specific}/g, specific);

  // Generate a date within the last 6 months
  const date = faker.date.recent({ days: 180 });
  
  return {
    id: `testimonial-${index}`,
    customerName: generateCustomerName(),
    rating: Math.random() > 0.2 ? 5 : 4, // 80% 5-star, 20% 4-star
    review,
    projectType,
    date: date.toISOString(),
    location: `${faker.location.city()}, ${faker.location.state({ abbreviated: true })}`,
    avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${faker.string.uuid()}`,
  };
};

// Generate complete content for a landing page
export const generateLandingContent = (
  businessName: string,
  niche: Industry,
  city: string,
  state: string,
  yearsInBusiness: number = 10,
  services: string[] = []
): GeneratedContent => {
  faker.seed(businessName.length + city.length); // Consistent results for same business

  const nicheImages = NICHE_IMAGES[niche];
  const serviceList = services.length > 0 ? services : PROJECT_TYPES[niche].slice(0, 4);

  return {
    tagline: `${city}'s Most Trusted ${niche} Experts`,
    
    description: `Welcome to ${businessName}, ${city}'s premier ${niche.toLowerCase()} company serving ${state} and surrounding areas. With over ${yearsInBusiness} years of experience, we've built our reputation on quality workmanship, honest pricing, and exceptional customer service.

Our team of licensed and insured professionals specializes in ${serviceList.slice(0, 3).join(', ').toLowerCase()}, and more. We use only the highest quality materials and stand behind our work with comprehensive warranties that give you peace of mind.

Contact us today for a free estimate and discover why thousands of homeowners throughout ${city} choose ${businessName} for all their ${niche.toLowerCase()} needs. We look forward to earning your trust!`,

    faqs: [
      {
        question: `How long has ${businessName} been in business?`,
        answer: `We've been proudly serving ${city} and ${state} for over ${yearsInBusiness} years. Our experience allows us to handle any project with confidence and expertise.`
      },
      {
        question: `Are you licensed and insured?`,
        answer: `Absolutely! We are fully licensed, bonded, and insured. We carry comprehensive liability insurance and workers' compensation to protect both you and our team.`
      },
      {
        question: `Do you offer free estimates?`,
        answer: `Yes! We provide free, no-obligation estimates for all projects. Contact us today to schedule your consultation with one of our experts.`
      },
      {
        question: `What sets ${businessName} apart from other ${niche.toLowerCase()} companies?`,
        answer: `Our commitment to quality, transparent pricing, and customer satisfaction sets us apart. We treat every home like it's our own and back all our work with industry-leading warranties.`
      }
    ],

    testimonials: [
      generateTestimonial(niche, businessName, 0),
      generateTestimonial(niche, businessName, 1),
      generateTestimonial(niche, businessName, 2),
      generateTestimonial(niche, businessName, 3),
      generateTestimonial(niche, businessName, 4),
    ],

    galleryImages: nicheImages.gallery,
    heroImage: nicheImages.hero,

    urgencyText: `⚡ Limited spots available for ${faker.date.month({ context: true })}! Book your free estimate today and lock in our current pricing before rates increase.`,

    financingText: `💰 Flexible financing available! $0 down, low monthly payments, and quick approval. Make your dream project affordable today!`
  };
};

// Get images for a specific niche
export const getNicheImages = (niche: Industry) => {
  return NICHE_IMAGES[niche] || NICHE_IMAGES[Industry.CONSTRUCTION];
};

// Generate a random avatar URL
export const generateAvatarUrl = (seed?: string): string => {
  const id = seed || faker.string.uuid();
  return `https://api.dicebear.com/7.x/avataaars/svg?seed=${id}`;
};

// Generate before/after project images (placeholder for now)
export const generateProjectImages = (niche: Industry, count: number = 4): string[] => {
  const nicheImages = NICHE_IMAGES[niche];
  return nicheImages.gallery.slice(0, count);
};
