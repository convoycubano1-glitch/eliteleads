// Live Activity Feed - Simulated Data for Social Proof

// Nombres realistas (mezcla USA/Hispanic)
export const firstNames = [
  'Carlos', 'Maria', 'James', 'Jennifer', 'Miguel', 'Sarah', 'David', 'Jessica',
  'Jose', 'Ashley', 'Robert', 'Amanda', 'Michael', 'Emily', 'Antonio', 'Stephanie',
  'Juan', 'Nicole', 'Christopher', 'Elizabeth', 'Luis', 'Megan', 'Daniel', 'Lauren',
  'Ricardo', 'Rachel', 'Kevin', 'Samantha', 'Jorge', 'Brittany', 'William', 'Kayla',
  'Fernando', 'Heather', 'Alex', 'Amber', 'Pedro', 'Christina', 'Brandon', 'Melissa',
  'Roberto', 'Michelle', 'Steven', 'Rebecca', 'Marco', 'Tiffany', 'Brian', 'Angela'
];

// Apellidos (solo inicial)
export const lastInitials = ['M', 'R', 'G', 'L', 'S', 'P', 'C', 'T', 'B', 'H', 'W', 'J', 'K', 'D', 'F', 'V', 'N', 'A', 'E', 'O'];

// Ciudades por estado
export const locations = [
  { city: 'Miami', state: 'FL' },
  { city: 'Orlando', state: 'FL' },
  { city: 'Tampa', state: 'FL' },
  { city: 'Jacksonville', state: 'FL' },
  { city: 'Houston', state: 'TX' },
  { city: 'Dallas', state: 'TX' },
  { city: 'Austin', state: 'TX' },
  { city: 'San Antonio', state: 'TX' },
  { city: 'Phoenix', state: 'AZ' },
  { city: 'Scottsdale', state: 'AZ' },
  { city: 'Los Angeles', state: 'CA' },
  { city: 'San Diego', state: 'CA' },
  { city: 'Sacramento', state: 'CA' },
  { city: 'Denver', state: 'CO' },
  { city: 'Colorado Springs', state: 'CO' },
  { city: 'Atlanta', state: 'GA' },
  { city: 'Charlotte', state: 'NC' },
  { city: 'Raleigh', state: 'NC' },
  { city: 'Nashville', state: 'TN' },
  { city: 'Las Vegas', state: 'NV' },
  { city: 'Seattle', state: 'WA' },
  { city: 'Portland', state: 'OR' },
  { city: 'Chicago', state: 'IL' },
  { city: 'Detroit', state: 'MI' },
  { city: 'Boston', state: 'MA' },
  { city: 'Philadelphia', state: 'PA' },
  { city: 'New York', state: 'NY' },
  { city: 'San Jose', state: 'CA' },
  { city: 'Fort Worth', state: 'TX' },
  { city: 'Memphis', state: 'TN' },
];

// Tipos de actividad con plantillas
export interface ActivityTemplate {
  type: 'lead' | 'tool' | 'project' | 'contractor';
  niche: 'roofing' | 'pool' | 'construction' | 'solar' | 'hvac' | 'landscaping' | 'general';
  icon: string;
  template: string;
  accentColor: string;
}

export const activityTemplates: ActivityTemplate[] = [
  // Roofing Activities (5)
  {
    type: 'lead',
    niche: 'roofing',
    icon: '🏠',
    template: '{name} from {location} just requested a roofing quote',
    accentColor: '#f59e0b'
  },
  {
    type: 'tool',
    niche: 'roofing',
    icon: '🧮',
    template: 'Someone in {city} used the Roof Cost Estimator',
    accentColor: '#f59e0b'
  },
  {
    type: 'project',
    niche: 'roofing',
    icon: '✅',
    template: '${amount} roof replacement completed in {city}',
    accentColor: '#22c55e'
  },
  {
    type: 'lead',
    niche: 'roofing',
    icon: '⛈️',
    template: '{name} from {location} checked for storm damage',
    accentColor: '#ef4444'
  },
  {
    type: 'tool',
    niche: 'roofing',
    icon: '📋',
    template: 'Roof health scan completed in {city}, {state}',
    accentColor: '#8b5cf6'
  },

  // Pool & Spa Activities (4)
  {
    type: 'lead',
    niche: 'pool',
    icon: '🏊',
    template: '{name} from {location} requested a pool quote',
    accentColor: '#06b6d4'
  },
  {
    type: 'tool',
    niche: 'pool',
    icon: '💧',
    template: 'Pool cost calculator used in {city}',
    accentColor: '#0ea5e9'
  },
  {
    type: 'project',
    niche: 'pool',
    icon: '🎉',
    template: '${amount} pool installation completed in {city}',
    accentColor: '#22c55e'
  },
  {
    type: 'lead',
    niche: 'pool',
    icon: '🌴',
    template: '{name} from {location} wants a backyard pool',
    accentColor: '#14b8a6'
  },

  // Construction Activities (4)
  {
    type: 'lead',
    niche: 'construction',
    icon: '🏗️',
    template: '{name} from {location} requested construction estimate',
    accentColor: '#f97316'
  },
  {
    type: 'tool',
    niche: 'construction',
    icon: '📊',
    template: 'Renovation ROI calculated in {city}',
    accentColor: '#10b981'
  },
  {
    type: 'project',
    niche: 'construction',
    icon: '🔨',
    template: '${amount} home addition completed in {city}',
    accentColor: '#22c55e'
  },
  {
    type: 'lead',
    niche: 'construction',
    icon: '🏡',
    template: '{name} from {location} planning a renovation',
    accentColor: '#ea580c'
  },

  // Solar Activities (4)
  {
    type: 'lead',
    niche: 'solar',
    icon: '☀️',
    template: '{name} from {location} requested solar quote',
    accentColor: '#f59e0b'
  },
  {
    type: 'tool',
    niche: 'solar',
    icon: '⚡',
    template: 'Solar savings calculated in {city}',
    accentColor: '#fbbf24'
  },
  {
    type: 'project',
    niche: 'solar',
    icon: '🔋',
    template: '${amount} solar system installed in {city}',
    accentColor: '#22c55e'
  },
  {
    type: 'lead',
    niche: 'solar',
    icon: '🌞',
    template: '{name} from {location} wants to go solar',
    accentColor: '#f97316'
  },

  // HVAC Activities (4)
  {
    type: 'lead',
    niche: 'hvac',
    icon: '❄️',
    template: '{name} from {location} needs HVAC service',
    accentColor: '#3b82f6'
  },
  {
    type: 'tool',
    niche: 'hvac',
    icon: '🌡️',
    template: 'HVAC cost calculator used in {city}',
    accentColor: '#0ea5e9'
  },
  {
    type: 'project',
    niche: 'hvac',
    icon: '🔧',
    template: '${amount} AC installation completed in {city}',
    accentColor: '#22c55e'
  },
  {
    type: 'lead',
    niche: 'hvac',
    icon: '🏠',
    template: '{name} from {location} requested heating quote',
    accentColor: '#06b6d4'
  },

  // Landscaping Activities (4)
  {
    type: 'lead',
    niche: 'landscaping',
    icon: '🌳',
    template: '{name} from {location} wants landscape design',
    accentColor: '#10b981'
  },
  {
    type: 'tool',
    niche: 'landscaping',
    icon: '🌿',
    template: 'Landscaping estimator used in {city}',
    accentColor: '#059669'
  },
  {
    type: 'project',
    niche: 'landscaping',
    icon: '🏡',
    template: '${amount} patio project completed in {city}',
    accentColor: '#22c55e'
  },
  {
    type: 'lead',
    niche: 'landscaping',
    icon: '🔥',
    template: '{name} from {location} planning outdoor kitchen',
    accentColor: '#34d399'
  },

  // General/Contractor Activities (3)
  {
    type: 'contractor',
    niche: 'general',
    icon: '👷',
    template: 'New contractor joined from {city}, {state}',
    accentColor: '#a855f7'
  },
  {
    type: 'contractor',
    niche: 'general',
    icon: '🎯',
    template: 'Contractor in {city} activated their leads',
    accentColor: '#ec4899'
  },
  {
    type: 'project',
    niche: 'general',
    icon: '⭐',
    template: '5-star review received in {city}',
    accentColor: '#eab308'
  },
];

// Montos de proyecto realistas por nicho
export const projectAmounts: Record<string, { min: number; max: number }> = {
  roofing: { min: 8000, max: 35000 },
  pool: { min: 25000, max: 75000 },
  construction: { min: 15000, max: 150000 },
  solar: { min: 12000, max: 45000 },
  hvac: { min: 5000, max: 18000 },
  landscaping: { min: 8000, max: 50000 },
  general: { min: 10000, max: 50000 },
};

// Función para generar actividad aleatoria
export function generateRandomActivity(): {
  id: string;
  icon: string;
  message: string;
  accentColor: string;
  timestamp: Date;
} {
  // Seleccionar template aleatorio
  const template = activityTemplates[Math.floor(Math.random() * activityTemplates.length)];
  
  // Generar nombre aleatorio
  const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
  const lastInitial = lastInitials[Math.floor(Math.random() * lastInitials.length)];
  const name = `${firstName} ${lastInitial}.`;
  
  // Generar ubicación aleatoria
  const loc = locations[Math.floor(Math.random() * locations.length)];
  const location = `${loc.city}, ${loc.state}`;
  
  // Generar monto si es proyecto
  const amounts = projectAmounts[template.niche];
  const amount = Math.floor(Math.random() * (amounts.max - amounts.min) + amounts.min);
  const formattedAmount = amount.toLocaleString();
  
  // Construir mensaje
  let message = template.template
    .replace('{name}', name)
    .replace('{location}', location)
    .replace('{city}', loc.city)
    .replace('{state}', loc.state)
    .replace('{amount}', formattedAmount);
  
  return {
    id: `activity-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    icon: template.icon,
    message,
    accentColor: template.accentColor,
    timestamp: new Date(),
  };
}

// Función para obtener tiempo relativo
export function getRelativeTime(date: Date): string {
  const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
  
  if (seconds < 5) return 'just now';
  if (seconds < 60) return `${seconds} seconds ago`;
  if (seconds < 120) return '1 minute ago';
  if (seconds < 3600) return `${Math.floor(seconds / 60)} minutes ago`;
  
  return 'recently';
}
